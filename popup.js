// Wait for the popup's HTML content to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Get references to the button and the message area
    const checkButton = document.getElementById('checkButton');
    const message = document.getElementById('message');

    // Add a click listener to the button
    checkButton.addEventListener('click', function() {
        
        // Disable button and show a loading message
        checkButton.disabled = true;
        message.textContent = "Analyzing...";
        message.className = ''; // Reset the CSS class

        // 1. Get the current active tab
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            let currentTab = tabs[0];
            let urlToCheck = currentTab.url;

            // 2. Send the URL to your Flask API
            // Note: Your Flask server must be running!
            fetch('http://127.0.0.1:5000/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: 'url=' + encodeURIComponent(urlToCheck)
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json(); // Parse the JSON response
            })
            .then(data => {
                // 3. Display the result from the API
                message.textContent = data.prediction_text;
                
                // Apply the correct CSS class (red or green)
                if (data.prediction_text.includes('Phishing')) {
                    message.classList.add('result-phishing');
                } else {
                    message.classList.add('result-legitimate');
                }
                
                checkButton.disabled = false; // Re-enable button
            })
            .catch(error => {
                // 4. Handle errors (like if your Flask server isn't running)
                console.error('Error:', error);
                message.textContent = "Error: Could not connect to the server.";
                message.classList.add('result-phishing');
                checkButton.disabled = false; // Re-enable button
            });
        });
    });
});