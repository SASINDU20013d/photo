# 🚨 CORS Issue Fix - Local Server Required

The download feature requires running the website on a local server to avoid CORS (Cross-Origin Resource Sharing) restrictions.

## 🔧 Quick Fix Options:

### Option 1: Use the Batch File (Windows)
Double-click `start-server.bat` to automatically start a local server.

### Option 2: Python Server
If you have Python installed:
```bash
# Navigate to your project folder in PowerShell/Command Prompt
cd "C:\Users\Sasindu Mudawagedara\Documents\Code\36.BIRTHDAY WEB"

# Start server
python -m http.server 8000
```
Then open: http://localhost:8000

### Option 3: Node.js Server
If you have Node.js installed:
```bash
# Install http-server globally (one time only)
npm install -g http-server

# Start server in project folder
http-server -p 8000
```
Then open: http://localhost:8000

### Option 4: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 🎯 Why This Happens:
- Browsers block canvas export when images are loaded from different origins
- Your template image creates a "tainted" canvas
- Local server treats all files as same origin

## ✅ After Starting Local Server:
1. Upload your image ✅
2. Position it perfectly ✅ 
3. Download will work! ✅

The download will create high-quality PNG files with your image and template merged perfectly.
