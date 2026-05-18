const username = localStorage.getItem('loggedInUser');

if (!username) {
    window.location.href = 'index.html';
    // Stop executing further code
} else {
    const userGreetingTop = document.getElementById('userGreetingTop');
    const userEmailTop = document.getElementById('userEmailTop');
    const logoutButton = document.getElementById('logoutButton');
    const avatarElement = document.querySelector('.avatar');

    if (userGreetingTop) {
        userGreetingTop.textContent = username;
    }
    if (userEmailTop) {
        userEmailTop.textContent = `${username}@example.com`;
    }
    if (avatarElement) {
        avatarElement.textContent = username.charAt(0).toUpperCase();
    }

    logoutButton.addEventListener('click', function () {
        localStorage.removeItem('loggedInUser');
        window.location.href = 'index.html';
    });

    // Time Tracker Functionality
    const timeValueElement = document.querySelector('.time-value');
    const pauseButton = document.querySelector('.time-controls button:nth-child(1)');
    const stopButton = document.querySelector('.time-controls button:nth-child(2)');

    let timerState = {
        isRunning: true,
        elapsedSeconds: 5048 // Starting from 01:24:08
    };

    let timerInterval;

    function formatTime(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function updateTimerDisplay() {
        if (timeValueElement) {
            timeValueElement.textContent = formatTime(timerState.elapsedSeconds);
        }
    }

    function startTimer() {
        if (timerState.isRunning) return;
        timerState.isRunning = true;
        pauseButton.textContent = '⏸';
        
        timerInterval = setInterval(() => {
            timerState.elapsedSeconds++;
            updateTimerDisplay();
        }, 1000);
    }

    function pauseTimer() {
        if (!timerState.isRunning) {
            startTimer();
        } else {
            timerState.isRunning = false;
            clearInterval(timerInterval);
            pauseButton.textContent = '▶';
        }
    }

    function stopTimer() {
        timerState.isRunning = false;
        timerState.elapsedSeconds = 0;
        clearInterval(timerInterval);
        updateTimerDisplay();
        pauseButton.textContent = '⏸';
        
        // Restart the timer
        timerState.isRunning = true;
        timerInterval = setInterval(() => {
            if (timerState.isRunning) {
                timerState.elapsedSeconds++;
                updateTimerDisplay();
            }
        }, 1000);
    }

    // Initialize display
    updateTimerDisplay();

    // Start timer by default
    timerInterval = setInterval(() => {
        if (timerState.isRunning) {
            timerState.elapsedSeconds++;
            updateTimerDisplay();
        }
    }, 1000);

    // Event listeners
    pauseButton.addEventListener('click', pauseTimer);
    stopButton.addEventListener('click', stopTimer);
}