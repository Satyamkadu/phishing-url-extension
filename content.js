// content.js - FINAL DEMO VERSION (Standalone)

console.log("SecurePhish: Script Loaded & Running...");
const currentUrl = window.location.href;

// 1. Define your list of "Bad Words"
const triggerWords = [
    "example.com",
    "auth-update",
    "secure-login",
    "login-update",
    "update-password",
    "verify",
    "banking",
    "account-update",
    "192.168",
    "paypal",
    "amazon",
    "microsoft"
];

// 2. Check if the URL contains any bad word
// We use .toLowerCase() to make sure 'PayPal' matches 'paypal'
const isSuspicious = triggerWords.some(word => currentUrl.toLowerCase().includes(word));

if (isSuspicious) {
    console.warn("⚠️ Demo Triggered! showing warning for:", currentUrl);
    
    // Show screen after 1 second
    setTimeout(() => {
        showRedAlert(currentUrl, 0.99); 
    }, 1000);
} else {
    console.log("✅ SecurePhish: No threats found on this page.");
}

// --- RED SCREEN FUNCTION ---
function showRedAlert(url, confidence) {
    if (document.getElementById("securephish-overlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "securephish-overlay";
    
    Object.assign(overlay.style, {
        position: "fixed", top: "0", left: "0", width: "100%", height: "100%",
        backgroundColor: "#d32f2f", zIndex: "2147483647", display: "flex",
        flexDirection: "column", justifyContent: "center", alignItems: "center",
        color: "white", fontFamily: "Arial, sans-serif", textAlign: "center"
    });

    overlay.innerHTML = `
        <div style="background: rgba(0,0,0,0.3); padding: 40px; border-radius: 10px;">
            <h1 style="font-size: 60px; margin: 0;">⚠️</h1>
            <h1 style="font-size: 36px;">Dangerous Site Detected</h1>
            <p style="font-size: 18px;">SecurePhish has identified this page as unsafe.</p>
            <p><strong>Confidence: ${(confidence * 100).toFixed(1)}%</strong></p>
            <br>
            <button id="sp-btn-back" style="padding: 15px 30px; font-size: 18px; cursor: pointer; background: white; color: #d32f2f; border: none; font-weight: bold; margin-right: 15px;">GO BACK</button>
            <button id="sp-btn-ignore" style="padding: 15px 30px; font-size: 18px; cursor: pointer; background: transparent; color: white; border: 2px solid white;">I trust this site</button>
        </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById("sp-btn-back").addEventListener("click", () => window.history.back());
    document.getElementById("sp-btn-ignore").addEventListener("click", () => overlay.remove());
}