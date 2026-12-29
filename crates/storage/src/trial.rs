//! One fixed, synthetic reminder per test profile. No personal records or chat text.

use rusqlite::{Connection, OptionalExtension, TransactionBehavior, params};
use serde::{Deserialize, Serialize};
use std::path::Path;

#[derive(Clone, Copy, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum TestProfile {
    River,
    Jules,
}

#[derive(Deserialize)]
#[serde(tag = "kind", rename_all = "lowercase", deny_unknown_fields)]
pub enum Action {
    Read,
    Schedule { at: i64 },
    Claim { at: i64 },
    Clear { at: i64 },
}

#[derive(Debug, PartialEq, Serialize)]
pub struct Reminder {
    at: i64,
    raised: bool,
    // True only for the caller that transitioned this reminder to due.
    announce: bool,
}

pub struct TrialStore(Connection);

impl TrialStore {
    pub fn open(path: &Path) -> rusqlite::Result<Self> {
        let db = Connection::open(path)?;
        db.execute_batch(
            "CREATE TABLE IF NOT EXISTS stretch_break (
                profile INTEGER PRIMARY KEY CHECK (profile IN (1, 2)),
                due_ms INTEGER NOT NULL CHECK (due_ms > 0),
                raised INTEGER NOT NULL DEFAULT 0 CHECK (raised IN (0, 1))
            ) STRICT;",
        )?;
        Ok(Self(db))
    }

    pub fn apply(
        &mut self,
        profile: TestProfile,
        action: Action,
        now: i64,
    ) -> Result<Option<Reminder>, &'static str> {
        let id = match profile {
            TestProfile::River => 1,
            TestProfile::Jules => 2,
        };
        const STORAGE: &str = "The test reminder store is unavailable.";
        const CHANGED: &str = "This reminder changed. Reload it to continue.";
        let tx = self
            .0
            .transaction_with_behavior(TransactionBehavior::Immediate)
            .map_err(|_| STORAGE)?;
        let mut announce = false;
        match action {
            Action::Read => {}
            Action::Schedule { at } => {
                if at <= now || at > now.saturating_add(300_000) {
                    return Err("Choose a future time within five minutes.");
                }
                let count = tx
                    .execute(
                        "INSERT INTO stretch_break(profile, due_ms) VALUES (?1, ?2)
                     ON CONFLICT(profile) DO NOTHING",
                        params![id, at],
                    )
                    .map_err(|_| STORAGE)?;
                if count != 1 {
                    return Err(CHANGED);
                }
            }
            Action::Claim { at } => {
                announce = tx
                    .execute(
                        "UPDATE stretch_break SET raised = 1
                     WHERE profile = ?1 AND due_ms = ?2 AND raised = 0 AND due_ms <= ?3",
                        params![id, at, now],
                    )
                    .map_err(|_| STORAGE)?
                    == 1;
            }
            Action::Clear { at } => {
                if tx
                    .execute(
                        "DELETE FROM stretch_break WHERE profile = ?1 AND due_ms = ?2",
                        params![id, at],
                    )
                    .map_err(|_| STORAGE)?
                    != 1
                {
                    return Err(CHANGED);
                }
            }
        }
        let record = tx
            .query_row(
                "SELECT due_ms, raised FROM stretch_break WHERE profile = ?1",
                [id],
                |row| {
                    Ok(Reminder {
                        at: row.get(0)?,
                        raised: row.get(1)?,
                        announce,
                    })
                },
            )
            .optional()
            .map_err(|_| STORAGE)?;
        tx.commit().map_err(|_| STORAGE)?;
        Ok(record)
    }
}

#[cfg(test)]
mod tests {
    use super::{Action::*, TestProfile::*, *};

    #[test]
    fn reopening_and_competing_windows_announce_only_once() {
        let file = tempfile::NamedTempFile::new().unwrap();
        {
            let mut initial = TrialStore::open(file.path()).unwrap();
            initial.apply(River, Schedule { at: 2000 }, 1000).unwrap();
            assert!(
                !initial
                    .apply(River, Claim { at: 2000 }, 1999)
                    .unwrap()
                    .unwrap()
                    .raised
            );
        }
        let mut one = TrialStore::open(file.path()).unwrap();
        let mut two = TrialStore::open(file.path()).unwrap();
        assert!(
            one.apply(River, Claim { at: 2000 }, 3000)
                .unwrap()
                .unwrap()
                .announce
        );
        let pending = two.apply(River, Claim { at: 2000 }, 3000).unwrap().unwrap();
        assert!(pending.raised && !pending.announce);
        drop(one);
        drop(two);
        let mut reopened = TrialStore::open(file.path()).unwrap();
        assert_eq!(reopened.apply(River, Read, 4000).unwrap(), Some(pending));
        assert_eq!(
            reopened.apply(River, Clear { at: 2000 }, 4000).unwrap(),
            None
        );
        assert_eq!(
            TrialStore::open(file.path())
                .unwrap()
                .apply(River, Read, 4001)
                .unwrap(),
            None
        );
    }

    #[test]
    fn rejects_stale_operations_and_keeps_profile_slots_independent() {
        let mut db = TrialStore::open(std::path::Path::new(":memory:")).unwrap();
        for at in [0, 1000, 301001, i64::MAX] {
            assert!(db.apply(River, Schedule { at }, 1000).is_err());
        }
        let saved = db.apply(River, Schedule { at: 2000 }, 1000).unwrap();
        assert_eq!(db.apply(Jules, Read, 1000).unwrap(), None);
        assert!(db.apply(Jules, Clear { at: 2000 }, 1000).is_err());
        assert!(db.apply(River, Schedule { at: 3000 }, 1000).is_err());
        assert!(db.apply(River, Clear { at: 4000 }, 1000).is_err());
        assert_eq!(db.apply(River, Claim { at: 4000 }, 5000).unwrap(), saved);
        assert_eq!(db.apply(River, Read, 5000).unwrap(), saved);
    }
}
