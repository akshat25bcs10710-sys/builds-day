const buttons = document.querySelectorAll('.sound-btn');
const volumeSlider = document.getElementById('volume');
const muteBtn = document.getElementById('mute-btn');

let isMuted = false;


buttons.forEach(function (button) {
    button.addEventListener('click', function () {
        
        const soundFile = button.getAttribute('data-sound');
        const audio = new Audio(soundFile);

        if (isMuted) {
            audio.volume = 0;
        } else {
            audio.volume = volumeSlider.value;
        }

        audio.play();
        setTimeout(() => {
            audio.pause();
            audio.currentTime = 0;
        }, 5000);
    });
});

muteBtn.addEventListener('click', function () {
    if (isMuted) {
        isMuted = false;
        muteBtn.textContent = "Mute";
    } else {
        isMuted = true;
        muteBtn.textContent = "Unmute";
    }
});
