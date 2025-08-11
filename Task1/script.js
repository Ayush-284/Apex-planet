function ShowMessage(Goal) {
    const message ={
         'build something new today': "Yes let's build a website together!",
        'learn something new today': "Absolutely! Learning is the key to growth.",
        'just relax today': "Taking a break is important. Enjoy your day!"
    };

    const messageDiv = document.getElementById("vibe-message");
    messageDiv.textContent = message[Goal] || "Have a great day!";
    messageDiv.style.display = "block";
}