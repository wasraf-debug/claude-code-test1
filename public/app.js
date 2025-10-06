// Matrix Terminal Chatbot Interface
class MatrixChatbot {
    constructor() {
        this.chatWindow = document.getElementById('chatWindow');
        this.userInput = document.getElementById('userInput');
        this.sendButton = document.getElementById('sendButton');
        this.bootSequence = document.getElementById('bootSequence');

        this.init();
    }

    init() {
        // Hide boot sequence after animation
        setTimeout(() => {
            this.bootSequence.style.display = 'none';
        }, 3000);

        // Event listeners
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Focus input on load
        this.userInput.focus();
    }

    async sendMessage() {
        const message = this.userInput.value.trim();

        if (!message) return;

        // Display user message
        this.displayMessage(message, 'user');

        // Clear input
        this.userInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Send to n8n webhook
        const botResponse = await this.sendToN8N(message);

        this.hideTypingIndicator();
        this.displayMessage(botResponse, 'bot');
    }

    displayMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;

        if (sender === 'bot') {
            const prompt = document.createElement('span');
            prompt.className = 'prompt';
            prompt.textContent = '>';
            messageDiv.appendChild(prompt);
        }

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;

        const timestamp = document.createElement('span');
        timestamp.className = 'timestamp';
        timestamp.textContent = this.getTimestamp();
        contentDiv.appendChild(timestamp);

        messageDiv.appendChild(contentDiv);
        this.chatWindow.appendChild(messageDiv);

        // Auto-scroll to bottom
        this.scrollToBottom();
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.id = 'typingIndicator';

        const prompt = document.createElement('span');
        prompt.className = 'prompt';
        prompt.textContent = '>';

        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'typing-dots';

        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('span');
            dot.className = 'typing-dot';
            dotsContainer.appendChild(dot);
        }

        typingDiv.appendChild(prompt);
        typingDiv.appendChild(dotsContainer);
        this.chatWindow.appendChild(typingDiv);

        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.remove();
        }
    }

    async sendToN8N(message) {
        const webhookURL = config.n8nWebhookUrl;

        try {
            const response = await fetch(`${webhookURL}?message=${encodeURIComponent(message)}`, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return data.response || data.message || JSON.stringify(data) || "No response received";
        } catch (error) {
            console.error('Error connecting to n8n:', error);
            return "System error: Unable to connect to chatbot service.";
        }
    }

    getTimestamp() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    }

    scrollToBottom() {
        this.chatWindow.scrollTop = this.chatWindow.scrollHeight;
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MatrixChatbot();
});
