// Display current Epoch time and update every millisecond
const timeElement = document.querySelector('[data-testid="test-user-time"]');

function updateEpochTime() {
  const epochTime = Math.floor(Date.now() / 1000);
  timeElement.textContent = `Epoch: ${epochTime}`;
}

updateEpochTime();
setInterval(updateEpochTime, 1);
