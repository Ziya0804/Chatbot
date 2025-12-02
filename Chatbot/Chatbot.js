const chatbutton = document.querySelector("#chatbot");
const chatWindow = document.querySelector("#window");
const closebutton = document.querySelector("#Close");
const sendbutton = document.querySelector("#sendBtn");
const msgInput = document.querySelector("#messageInput");
const msgArea = document.querySelector("#messages");

chatbutton.addEventListener("click", () => {
    chatWindow.classList.remove("hide");
});

closebutton.addEventListener("click", () => {
    chatWindow.classList.add("hide");
});

function sendMessage() {
    const text = msgInput.value.trim();
    if (text === "") return;


    const msg = document.createElement("div");
    msg.className = "message";
    msg.textContent = text;

    msgArea.appendChild(msg);


    saveMessage(text);

    msgInput.value = "";
}


sendbutton.addEventListener("click", sendMessage);


msgInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});


function saveMessage(text) {
    let msgs = JSON.parse(localStorage.getItem("chatMessages")) || [];
    msgs.push(text);
    localStorage.setItem("chatMessages", JSON.stringify(msgs));
}

function loadMessages() {
    let msgs = JSON.parse(localStorage.getItem("chatMessages")) || [];
    msgs.forEach((mesaj) => {
        const msg = document.createElement("div");
        msg.className = "message";
        msg.textContent = mesaj;
        msgArea.appendChild(msg);
    });
}

loadMessages();
