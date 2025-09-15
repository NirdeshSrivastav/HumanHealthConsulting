const chatbox = document.getElementById("chatbox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

function appendMessage(sender, message) {
  let msgDiv = document.createElement("div");
  msgDiv.classList.add(sender);
  msgDiv.textContent = `${sender === "user" ? "You" : "Bot"}: ${message}`;
  chatbox.appendChild(msgDiv);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function handleSendMessage() {
  let message = userInput.value.trim();
  if (message === "") return;

  appendMessage("user", message);
  userInput.value = "";

  // Get bot response from backend.js
  let botReply = getBotResponse(message);
  appendMessage("bot", botReply);
}

sendBtn.addEventListener("click", handleSendMessage);

// Enter key functionality
userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    handleSendMessage();
  }
});
