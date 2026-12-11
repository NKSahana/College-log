# BUNKER//LOG — Student Tracker

A soft, playful, local-first college dashboard built with HTML, CSS and vanilla JavaScript. No build step, backend, account, or framework required.

## Features

- **Home dashboard:** attendance, remaining budget and task overview.
- **Attendance:** add/edit subjects, choose class days and times, semester start/end, attendance target, holidays, mark present/absent/cancelled, monthly calendar, and projected class counts.
- **Timetable import:** CSV/TXT or pasted rows in `weekday,start,end,subject` format. Scanned PDFs and images can be OCR-scanned in the browser using Tesseract.js and PDF.js loaded from public CDNs when needed. The document is processed in the browser; OCR requires an internet connection for the libraries to load.
- **Money:** monthly budget in INR, daily/weekly safe-spend guide, categorized expenses, monthly/all-time history and category breakdown.
- **Reminders & notes:** task due dates, priority, completion filters, sorting and an auto-saving scratchpad.
- **Data portability:** versioned JSON export/import and clear-data control.
- **Local-first:** data is stored in this browser's `localStorage`. Nothing is sent to a server.

## Run locally

Open `index.html` in a modern browser, or serve this folder with any static web server. All paths are relative.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder (keep the `js/` directory).
2. In **Settings → Pages**, select **Deploy from a branch**.
3. Select your branch and `/ (root)`, then save.
4. Open the published URL. Export a JSON backup before changing devices or clearing browser storage.

## Timetable import format

One class per line, comma-separated:

```text
Monday,09:00,10:00,Mathematics
Wednesday,11:00,12:00,Physics
Friday,14:00,15:00,English
```

## Attendance projection logic

`countClasses(timetable, calendar, startDate, fromDate, untilDate)` counts each subject's scheduled weekdays inclusively between `fromDate` and `untilDate`, bounded by the semester start/end and excluding configured holidays. It returns `{ subject, count }` entries. The projection assumes the student attends every future scheduled class; it does not predict cancellations or institution-specific calendar changes.

## Browser compatibility

Uses standard HTML dialogs, `localStorage`, `Blob`, and modern JavaScript. Designed responsively for desktop, tablet and mobile Safari. Use a current browser and allow local storage. Private browsing or browser cleanup can remove saved data.

## QA

Run `check.html` for basic asset and storage checks. `tests.js` includes a lightweight test suite for the pure attendance projection function; load it after the application scripts in a browser console or from `check.html`.
