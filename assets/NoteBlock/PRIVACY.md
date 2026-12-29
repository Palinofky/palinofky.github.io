# NoteBlock Privacy Policy

**Effective date:** December 29, 2026  
**App:** NoteBlock (version 2.0.0)  
**Developer:** Palinofky

NoteBlock is a simple, fast desktop app for personal notes on Windows. It is a **single, portable `.exe` that runs entirely on your computer**. It never sends your notes anywhere, it does not need an internet connection, and it does not create any user account.

## 1. What data is stored

NoteBlock stores only what **you** write into it:

- **Notes** — title, note content (HTML), the tag the note belongs to, and when the note was created and last edited.
- **Tags** — tag names and tag colors, used to categorize and filter your notes.

This data is saved to a file called **`notes.json`** in the app's data folder. Every time you edit a note, the change is saved automatically (with a short delay). When you close the app, the editor saves one final time before the window closes.

## 2. Where your data is stored

Your data never leaves your device. The app looks for a writable folder in this order:

1. The folder next to `NoteBlock.exe` (portable layout — `notes.json`, `backups/`, `webview/` all live beside the exe).
2. `Documents\NoteBlock`, if the folder next to the exe cannot be written to.
3. The Windows app data directory, as a last resort.

In development builds, the location can be overridden with the `NOTEBLOCK_DATA_DIR` environment variable.

You can see exactly which folder is in use by clicking the **Folder** button in the bottom-left corner of the app, or from the status bar.

The WebView2 runtime that renders the app keeps its own user data in a `webview/` folder next to your notes, so nothing is written to `%LOCALAPPDATA%`.

## 3. What we do NOT collect

The developer of NoteBlock collects **nothing**. Specifically:

- **No telemetry or analytics** — there are no tracking scripts, no analytics services, and no crash reports sent anywhere.
- **No accounts** — there is no registration, login, or user profile.
- **No network requests** — the app makes no internet connections. Its content security policy allows no remote resources, and the webview can only load the app's own files.
- **No cookies, no local storage identifiers, no advertising IDs.**

The only data that exists is the `notes.json` file and its backups, which live on your computer under your control.

## 4. Backups

Each time NoteBlock starts, it creates one backup of `notes.json` in a `backups/` subfolder, named `notes-YYYY-MM-DD_HH-MM-SS.json`. The app keeps the **newest 10 backups** and removes older ones automatically. Backups are stored in the same data folder as your notes.

## 5. Links in notes

You can add web links (`http://` or `https://`) to your notes. When you `Ctrl`+click a link, NoteBlock opens it in your default system browser. Before opening, the app checks that:

- the link uses `http` or `https` only,
- it contains no user name or password,
- it is not longer than 8,192 characters.

Links never open inside the NoteBlock window, and the app window never navigates to an external website.

## 6. Third-party components

NoteBlock uses:

- **Tauri** and **Microsoft Edge WebView2** to render its user interface locally on your computer. WebView2 is part of Windows (or installed separately) and runs locally; NoteBlock itself sends no data through it.
- **tauri-plugin-opener** — used only by the app itself to open your data folder or an external link in the system browser. This runs in the app backend; the frontend cannot use it to access your files.

No other third-party code receives your data.

## 7. Security of your data

- Note HTML is sanitized through a tag/attribute allowlist before it is displayed or saved (scripts, `on*` attributes, and `javascript:` links are removed). Sanitization happens when notes are loaded, pasted, and saved.
- Saving is atomic: the app writes a temporary file, flushes it to disk, and only then replaces `notes.json`, so a crash cannot leave you with a half-written file.
- If `notes.json` exists but cannot be read, the app moves it aside as `notes.corrupt-<timestamp>.json` and never overwrites it.
- All data passing between the app interface and the backend is validated in Rust; the frontend can only call seven specific commands (`load_data`, `save_data`, `open_folder`, `open_link`, `close_window`, `flush_done`, `app_ready`).

## 8. Your rights and control

Because your notes live in a plain `notes.json` file next to the app (or in the fallback folder), you can:

- **Read or export your data** at any time — open `notes.json` in any text editor.
- **Delete your data** — close NoteBlock, then delete `notes.json` and the `backups/` folder. The app will start with fresh default data on the next launch.
- **Move your data** — copy `notes.json` and `backups/` to another computer and run `NoteBlock.exe` there; the app will pick up the file next to the exe.

## 9. Children

NoteBlock is not directed at children under 13, and the developer does not knowingly collect any personal information from anyone.

## 10. Changes to this policy

If this policy changes, the updated version will be published with the app. Since NoteBlock works offline and collects no data, changes to this policy only describe how the app handles your locally stored data.

## 11. Contact

If you have questions about this privacy policy or about your data, contact the developer through the repository where NoteBlock is published.

---

This policy describes NoteBlock version 2.0.0. It covers the app's own behavior only; it does not cover third-party websites you may visit by clicking links inside your notes.
