const space = document.getElementById('space');

const dadMessages = [
    "Best Dad Ever 👑",
    "My Hero ❤️",
    "Thank you for everything!",
    "Super Dad 🦸‍♂️",
    "Happy Father's Day!",
    "Number 1 Dad 🥇",
    "Love you, Dad!",
    "Always there for me 🤗"
];

function createFloatingText() {
    const bubble = document.createElement('div');
    bubble.classList.add('floating-text');
    
    const randomPhrase = dadMessages[Math.floor(Math.random() * dadMessages.length)];
    bubble.innerText = randomPhrase;
    
    const randomX = Math.random() * 85;
    bubble.style.left = `${randomX}%`;

    const randomDuration = Math.random() * 4 + 5;
    bubble.style.animationDuration = `${randomDuration}s`;
    

    space.appendChild(bubble);
    
    setTimeout(() => {
        bubble.remove();
    }, randomDuration * 1000);
}


setInterval(createFloatingText, 800);


for(let i = 0; i < 5; i++) {
    setTimeout(createFloatingText, i * 300);
}
