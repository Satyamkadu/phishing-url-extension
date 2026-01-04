// popup.js

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Get current tab URL
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        let currentUrl = tabs[0].url;

        // Button: Report as Safe (Green)
        document.getElementById('btn-report-safe').addEventListener('click', function() {
            sendFeedback(currentUrl, 0); // 0 = Safe
        });

        // Button: Report as Phishing (Red)
        document.getElementById('btn-report-phish').addEventListener('click', function() {
            sendFeedback(currentUrl, 1); // 1 = Phishing
        });
    });
});

function sendFeedback(url, label) {
    const msgDiv = document.getElementById('message');
    msgDiv.style.display = 'block';
    msgDiv.innerText = "Sending feedback...";

    fetch("http://127.0.0.1:5000/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url, label: label })
    })
    .then(response => response.json())
    .then(data => {
        msgDiv.style.color = "green";
        msgDiv.innerText = "Success! Model will be retrained.";
    })
    .catch(error => {
        msgDiv.style.color = "red";
        msgDiv.innerText = "Error: Backend not running.";
    });
}