const button = document.getElementById("changeTextBtn");
const greeting = document.getElementById("greeting");

const messages = [
  "Hello, World!",
  "Hi there!",
  "Welcome to my website!",
  "Greetings, traveler!",
  "Bonjour, le monde!",
  "Hola, mundo!"
];

button.addEventListener("click", () => {
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  greeting.textContent = randomMessage;
});