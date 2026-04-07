// ===== AFAS Hotel - Chat System =====

const Chat = (() => {
    const messagesEl = document.getElementById('chat-messages');
    const inputEl = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send');
    let speechBubbles = [];

    function init() {
        sendBtn.addEventListener('click', sendMessage);
        inputEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    function sendMessage() {
        const text = inputEl.value.trim();
        if (!text) return;
        
        // Sanitize input
        const sanitized = sanitize(text);
        
        addMessage(Game.getPlayerName(), sanitized);
        showSpeechBubble(sanitized);
        inputEl.value = '';
    }

    function sanitize(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function addMessage(sender, text, isSystem = false) {
        const msg = document.createElement('div');
        msg.classList.add('chat-message');
        if (isSystem) {
            msg.classList.add('system');
            msg.textContent = text;
        } else {
            const senderSpan = document.createElement('span');
            senderSpan.classList.add('sender');
            senderSpan.textContent = sender + ':';
            msg.appendChild(senderSpan);
            msg.appendChild(document.createTextNode(' ' + text));
        }
        messagesEl.appendChild(msg);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function systemMessage(text) {
        addMessage('', text, true);
    }

    function showSpeechBubble(text) {
        const player = Game.getPlayer();
        if (!player) return;
        const screen = Engine.toScreen(player.col, player.row);
        
        speechBubbles.push({
            text,
            x: screen.x,
            y: screen.y - 60,
            timer: 240 // frames
        });
    }

    function updateBubbles() {
        speechBubbles = speechBubbles.filter(b => {
            b.timer--;
            return b.timer > 0;
        });
    }

    function drawBubbles(ctx) {
        const player = Game.getPlayer();
        if (!player) return;

        speechBubbles.forEach(b => {
            // Update position to follow player
            const screen = Engine.toScreen(player.col, player.row);
            b.x = screen.x;
            b.y = screen.y - 60;

            const alpha = b.timer < 30 ? b.timer / 30 : 1;
            ctx.globalAlpha = alpha;

            // Bubble background
            ctx.font = '500 12px Inter, sans-serif';
            const tw = ctx.measureText(b.text).width;
            const bw = tw + 20;
            const bh = 28;
            const bx = b.x - bw / 2;
            const by = b.y - bh;

            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.roundRect(bx, by, bw, bh, 10);
            ctx.fill();

            // Triangle
            ctx.beginPath();
            ctx.moveTo(b.x - 5, by + bh);
            ctx.lineTo(b.x + 5, by + bh);
            ctx.lineTo(b.x, by + bh + 6);
            ctx.closePath();
            ctx.fill();

            // Text
            ctx.fillStyle = '#222';
            ctx.textAlign = 'center';
            ctx.fillText(b.text, b.x, by + 18);

            ctx.globalAlpha = 1;
        });
    }

    return { init, addMessage, systemMessage, showSpeechBubble, updateBubbles, drawBubbles };
})();
