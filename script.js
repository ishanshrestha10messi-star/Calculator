document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById('surpriseButton');
    const message = document.getElementById('surpriseMessage');

    button.addEventListener('click', () => {
        const surprises = [
            "I'm awesome! 😎",
            "Keep coding and smiling! 💻",
            "Fun fact: I loves websites! 🌐",
            "Have a great day! 🌟"
        ];
        const randomIndex = Math.floor(Math.random() * surprises.length);
        message.textContent = surprises[randomIndex];
    });
});
