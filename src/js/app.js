const button = document.getElementById('actionButton');
const message = document.getElementById('message');

function initializeApp() {
  console.log('App initialized successfully.');
  button.addEventListener('click', handleButtonClick);
}

function handleButtonClick() {
  const now = new Date().toLocaleTimeString();
  message.textContent = `Button clicked at ${now}.`;
}

initializeApp();
