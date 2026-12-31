use aurora_storage::trial::{Action, Reminder, TestProfile, TrialStore};
use std::time::{SystemTime, UNIX_EPOCH};
use tauri::Manager;

// Only the installed main window has this capability. The caller has no path,
// text, SQL, or system notification parameters. These are fixed test profiles.
#[tauri::command]
pub async fn trial_reminder(
    app: tauri::AppHandle,
    profile: TestProfile,
    action: Action,
) -> Result<Option<Reminder>, &'static str> {
    tauri::async_runtime::spawn_blocking(move || {
        const STORAGE: &str = "Cannot open the local test reminder store.";
        let directory = app.path().app_local_data_dir().map_err(|_| STORAGE)?;
        std::fs::create_dir_all(&directory).map_err(|_| STORAGE)?;
        let mut store =
            TrialStore::open(&directory.join("stretch-trial-v1.sqlite3")).map_err(|_| STORAGE)?;
        let now = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map_err(|_| "Check the device clock.")?
            .as_millis() as i64;
        store.apply(profile, action, now)
    })
    .await
    .map_err(|_| "The reminder task was interrupted.")?
}
