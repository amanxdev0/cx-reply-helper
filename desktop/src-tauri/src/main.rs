// CX Reply Helper — Tauri v2 desktop shell.
// The UI is plain HTML/JS in desktop/src/ (index.html + app.js + policies.js
// + memory.js). No server, no account, no data leaves this computer except
// the single AI API call you trigger with your own key.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running CX Reply Helper");
}
