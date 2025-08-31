const roomList = document.getElementById("room-list");
const roomName = document.getElementById("room-name");
const chatMessages = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const messageInput = document.getElementById("message");
const usernameInput = document.getElementById("username");
const newRoomInput = document.getElementById("new-room");
const addRoomBtn = document.getElementById("add-room");
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");

let currentRoom = "general";
let username = "Guest";

// Store messages by room
const messages = {
  general: [],
  tech: [],
  random: [],
};

// Toggle sidebar on mobile
menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

// Handle room switching
roomList.addEventListener("click", (e) => {
  if (e.target.classList.contains("room")) {
    document.querySelectorAll(".room").forEach((el) => el.classList.remove("active"));
    e.target.classList.add("active");

    currentRoom = e.target.dataset.room;
    roomName.textContent = `# ${currentRoom}`;
    renderMessages();

    // Close sidebar after selecting room (on mobile)
    sidebar.classList.remove("open");
  }
});

// Handle sending messages
chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = messageInput.value.trim();
  username = usernameInput.value.trim() || "Guest";

  if (msg === "") return;

  const newMessage = {
    user: username,
    text: msg,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };

  messages[currentRoom].push(newMessage);
  messageInput.value = "";
  renderMessages();
});

// Render messages
function renderMessages() {
  chatMessages.innerHTML = "";
  messages[currentRoom].forEach((m) => {
    const div = document.createElement("div");
    div.classList.add("message");
    div.innerHTML = `<strong>${m.user}</strong> <span class="timestamp">${m.time}</span>: ${formatText(m.text)}`;
    chatMessages.appendChild(div);
  });
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Simple text formatting (bold, italic, link)
function formatText(text) {
  return text
    .replace(/\*(.*?)\*/g, "<b>$1</b>")
    .replace(/_(.*?)_/g, "<i>$1</i>")
    .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank">$1</a>');
}

// Add new room
addRoomBtn.addEventListener("click", () => {
  const newRoom = newRoomInput.value.trim().toLowerCase();
  if (newRoom && !messages[newRoom]) {
    messages[newRoom] = [];
    const li = document.createElement("li");
    li.classList.add("room");
    li.dataset.room = newRoom;
    li.textContent = `# ${newRoom}`;
    roomList.appendChild(li);
    newRoomInput.value = "";
  }
});
