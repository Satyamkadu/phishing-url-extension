# Phishing URL Detector - Chrome Extension

This is the frontend client for the Phishing URL Detector project. It's a simple, lightweight Chrome Extension that allows a user to check the URL of their current browser tab against a custom-built machine learning model.

This extension works by sending the current URL to a backend API server, which hosts the AI model and returns the prediction.

**➡️ This extension requires the [Phishing URL Detector API](https://github.com/Satyamkadu/Phishing-URL-Detector.git) to be running.** (<- *Link to your server repo here!*)



---

## Features

* **One-Click Analysis:** Check any website's URL with a single click on the extension icon.
* **Real-Time Results:** Sends the URL to the backend API and displays the "Phishing" or "Legitimate" result instantly.
* **Clear Visual Feedback:** The popup result is color-coded (Red for Phishing, Green for Legitimate) for immediate understanding.
* **Lightweight:** Built with plain HTML, CSS, and JavaScript for minimal performance impact.

---

## Technologies Used

* **Frontend:** HTML5, CSS3, JavaScript (ES6)
* **Browser API:** Chrome Extension API (`manifest_version: 3`)
* **Communication:** `fetch` API (to send requests to the backend)

---

## How to Install and Use

Since this extension is not on the Chrome Web Store, you must load it manually in Developer Mode.

### 1. Run the Backend Server

This extension is a "client" and cannot work without the "server." First, you must [start the backend API server](https://github.com/Satyamkadu/Phishing-URL-Detector.git) (either locally or with Docker).

### 2. Load the Extension in Chrome

1.  Open your Chrome browser.
2.  Navigate to `chrome://extensions` in the address bar.
3.  In the top-right corner, turn **ON** the **"Developer mode"** toggle.
4.  Click the **"Load unpacked"** button that appears.
5.  In the file selection window, navigate to and select this entire `phishing-extension` folder.
6.  The extension icon will now appear in your Chrome toolbar.

### 3. Using the Extension

1.  Navigate to any website you want to test.
2.  Click the "Phishing URL Detector" icon in your toolbar.
3.  Click the **"Check Current Page"** button.
4.  The extension will show the prediction from your AI model.