fn main() {
    let manifest = tauri_build::AppManifest::new().commands(&["preview_info", "trial_reminder"]);
    tauri_build::try_build(tauri_build::Attributes::new().app_manifest(manifest))
        .expect("could not register preview commands");
}
