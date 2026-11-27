#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    tauri_runner::run(tauri::generate_context!());
}
