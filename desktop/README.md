# Desktop app — CX Reply Helper (.exe)

A minimal Tauri v2 shell around the same helper UI as `../web/`. It runs
offline on Windows, except for the single AI API call you trigger with your
own Gemini/OpenAI key.

## Build locally (Windows)

```powershell
cd desktop
npm install
npm run tauri build
```

The installer is in `src-tauri/target/release/bundle/nsis/` (`.exe`) and
`src-tauri/target/release/bundle/msi/` (`.msi`).

## Build on GitHub

Push a tag `v*` (for example `v1.1.0`). The workflow
`.github/workflows/release.yml` builds the .exe on `windows-latest` and
attaches it to the GitHub Release, together with the Chrome extension zip.

## Memory

The desktop app bundles `/memory/*.md` at build time (`src/memory.js`).
Edit a memory file on GitHub, and the next release includes the change.
There is no live GitHub sync — a rebuild picks memory changes up.
