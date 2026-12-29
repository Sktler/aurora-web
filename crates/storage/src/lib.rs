//! Synthetic development data only. Keep the hub separate from installed trials.

pub mod trial;

use rusqlite::{Connection, Result};

pub struct PreviewStore(Connection);

impl PreviewStore {
    pub fn open() -> Result<Self> {
        let db = Connection::open_in_memory()?;
        db.execute_batch("PRAGMA foreign_keys = ON;")?;
        Ok(Self(db))
    }

    pub fn check(&self) -> Result<()> {
        self.0.query_row("SELECT 1", [], |_| Ok(()))
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn previews_do_not_share_tables() -> Result<()> {
        let first = PreviewStore::open()?;
        first
            .0
            .execute("CREATE TABLE isolated (id INTEGER PRIMARY KEY)", [])?;
        let second = PreviewStore::open()?;
        assert!(!second.0.table_exists(None, "isolated")?);
        second.check()
    }
}
