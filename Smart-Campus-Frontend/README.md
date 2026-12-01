# Smart Campus Management – Frontend

A responsive Black + Emerald frontend prototype for the six campus modules.

## Folder structure

```text
Smart-Campus-Frontend/
├── login.html
├── dashboard.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── modules/
    ├── latecomer.html
    ├── classroom.html
    ├── hall-booking.html
    ├── gate-pass.html
    ├── events.html
    └── complaints.html
```

## Run it

1. Extract the ZIP.
2. Open the extracted `Smart-Campus-Frontend` folder in VS Code.
3. Install/use the **Live Server** extension if needed.
4. Right-click `login.html` → **Open with Live Server**.
5. Sign in using any name, valid email format and password (demo only).

## Important

- This is a frontend demonstration. Records are stored in the browser's `localStorage`.
- Login is not real authentication. Do not use real passwords.
- The backend teammate can replace localStorage reads/writes with Flask API requests and connect MySQL.
- All six module links use paths relative to the `modules` folder, so they do not point to missing files.
