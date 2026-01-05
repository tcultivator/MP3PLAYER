const song = document.getElementById('audio');
const durationSlider = document.getElementById('duration');
const musicNameLabel = document.getElementById('musicName');
const playBtnElement = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const diskIcon = document.getElementById('icon');
const songListPanel = document.getElementById('songlist');

let isLooping = false;

// 1. Play/Pause Logic
function playBtn() {
    const playIcon = document.getElementById('playIcon');

    if (song.paused) {
        song.play();
        // Updated for Bootstrap Icons
        playIcon.classList.replace('bi-play-fill', 'bi-pause-fill');
        diskIcon.style.animationPlayState = 'running';
    } else {
        song.pause();
        // Updated for Bootstrap Icons
        playIcon.classList.replace('bi-pause-fill', 'bi-play-fill');
        diskIcon.style.animationPlayState = 'paused';
    }
}

// 2. Update Progress Bar as song plays
song.addEventListener('timeupdate', () => {
    if (!isNaN(song.duration)) {
        const progress = (song.currentTime / song.duration) * 100;
        durationSlider.value = progress;
    }
});

// 3. Seek: Drag the slider to change song position
durationSlider.addEventListener('input', () => {
    const seekTime = (durationSlider.value / 100) * song.duration;
    song.currentTime = seekTime;
});

// 4. Repeat / Loop Logic
function repeat() {
    isLooping = !isLooping;
    song.loop = isLooping;

    const repeatBtn = document.getElementById('repeat');
    if (isLooping) {
        repeatBtn.style.color = '#6c5ce7'; // Highlight color
        showPopup('Repeat On');
    } else {
        repeatBtn.style.color = 'white';
        showPopup('Repeat Off');
    }
}

// 5. Select Song Logic
function selectSong(filePath) {
    // Extract name from path (e.g., "src/multo.mp3" -> "Multo")
    let name = filePath.split('/').pop().replace('.mp3', '');
    musicNameLabel.textContent = name.charAt(0).toUpperCase() + name.slice(1);

    song.src = filePath;
    playBtnElement.disabled = false;

    // Reset slider
    durationSlider.value = 0;

    // Play the song
    song.play();
    playIcon.classList.replace('glyphicon-play', 'glyphicon-pause');
    diskIcon.style.animationPlayState = 'running';

    // Close the list after selection
    toggleSongList();
}

// 6. Toggle Song List Panel
function toggleSongList() {
    songListPanel.classList.toggle('active');
}

// 7. Popup Notification
function showPopup(text) {
    const popup = document.getElementById('popup');
    const content = document.getElementById('popupContent');

    content.textContent = text;
    popup.style.right = '20px'; // Slide in

    setTimeout(() => {
        popup.style.right = '-300px'; // Slide out
    }, 2000);
}

// 8. Spacebar shortcut
document.onkeydown = function (e) {
    if (e.keyCode == 32) {
        e.preventDefault(); // Prevent page scrolling
        playBtn();
    }
};