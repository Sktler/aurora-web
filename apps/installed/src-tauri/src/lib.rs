mod reminder;

use aurora_core::{Host, PreviewInfo};

#[tauri::command]
fn preview_info() -> PreviewInfo {
    PreviewInfo::new(Host::Desktop)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|_| {
            aurora_storage::PreviewStore::open()?.check()?;
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            preview_info,
            reminder::trial_reminder
        ])
        .run(tauri::generate_context!())
        .expect("could not start the Aurora development app");
}
