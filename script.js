const videoAd = document.getElementById('videoAd');
const closeAdBtn = document.getElementById('closeAdBtn');
const adCountdown = document.getElementById('adCountdown');

let seconds = 7;

const timer = setInterval(() => {
  seconds -= 1;
  adCountdown.textContent = seconds;

  if (seconds <= 0) {
    clearInterval(timer);
    closeAdBtn.disabled = false;
    closeAdBtn.textContent = 'បិទពាណិជ្ជកម្ម';
    closeAdBtn.addEventListener('click', () => {
      videoAd.style.display = 'none';
    }, { once: true });
  }
}, 1000);
