# Run the backend on Windows (VS Code)

1. Download and extract `osumare-task-api.zip`.
2. In VS Code, choose **File → Open Folder** and select the extracted `osumare-task-api` folder.
3. Open **Terminal → New Terminal**. If PowerShell blocks `npm.ps1`, use the terminal dropdown and choose **Command Prompt (cmd)**. Your earlier Node.js version (`v22.20.0`) is suitable.
4. Confirm that the terminal is inside the folder containing `package.json`.
5. Run these commands one at a time:

   ```cmd
   npm install
   npm start
   ```

6. Keep that terminal running. Open `http://localhost:3000/health` in Chrome. It should return `{"success":true,"status":"ok"}`.
7. To stop the server, click the terminal and press `Ctrl + C`.

## Run automated tests

Open a second terminal in the same project folder and run:

```cmd
npm test
```

## If npm cannot be found or PowerShell blocks it

Use a **Command Prompt** terminal in VS Code, not PowerShell. You can also call the Windows command shim explicitly in PowerShell with `npm.cmd install` and `npm.cmd start`.

## Postman

Start the server first, then import `postman/Osumare-Task-API.postman_collection.json` in Postman. The collection uses `http://localhost:3000` as its base URL and saves the task ID after the create request.
