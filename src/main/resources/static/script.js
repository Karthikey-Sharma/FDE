
// Same address if Spring Boot serves this page, full address otherwise
const API_URL = location.port === "8080" ? "/api/chat" : "http://localhost:8080/api/chat";

const form = document.getElementById("form");
const input = document.getElementById("input");
const sendBtn = document.getElementById("send");
const messages = document.getElementById("messages");
const chips = document.querySelectorAll(".chips button");

let busy = false;

function addMessage(text, type) {
    const div = document.createElement("div");
    div.className = "msg " + type;
    div.textContent = text; // textContent (not innerHTML) prevents script injection
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
}

function setBusy(value) {
    busy = value;
    sendBtn.disabled = value;
    chips.forEach(chip => chip.disabled = value);
}

async function sendMessage(text) {
    text = text.trim();
    if (!text || busy) return;

    addMessage(text, "user");
    input.value = "";
    setBusy(true);
    const reply = addMessage("Tomato is typing...", "bot typing");

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=UTF-8" }, // backend expects a plain String
            body: text
        });
        if (!response.ok) throw new Error("Server returned " + response.status);
        reply.textContent = await response.text(); // backend returns plain text, not JSON
        reply.className = "msg bot";
    } catch (err) {
        console.error(err);
        reply.textContent = "Sorry, we couldn't get a reply. Please check that the server is running and try again.";
        reply.className = "msg bot error";
    } finally {
        setBusy(false);
        messages.scrollTop = messages.scrollHeight;
        input.focus();
    }
}

form.addEventListener("submit", e => {
    e.preventDefault();
    sendMessage(input.value);
});

input.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage(input.value);
    }
});

chips.forEach(chip => chip.addEventListener("click", () => sendMessage(chip.textContent)));
