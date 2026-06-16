const msgBox = document.getElementById('msg-box');
const textInput = document.getElementById('text-input');
const sendBtn = document.getElementById('send-btn');
const burnTimerSelect = document.getElementById('burn-timer');

sendBtn.addEventListener('click', handleSend);
textInput.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') handleSend();
});

async function handleSend() {
    const rawText = textInput.value.trim();
    if (!rawText) return;

    textInput.value = ''; // 立即清空输入框
    const duration = parseInt(burnTimerSelect.value);

    // 1. 本地生成一次性密钥并加密 (模拟端到端流程)
    const key = await CryptoEngine.generateKey();
    const { encrypted, iv } = await CryptoEngine.encryptMessage(rawText, key);

    // 2. 模拟接收端：直接在内存中解密渲染（不写磁盘，不留日志）
    const decryptedText = await CryptoEngine.decryptMessage(encrypted, key, iv);
    renderMessage(decryptedText, duration);
}

function renderMessage(text, duration) {
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    
    bubble.innerHTML = `
        <div class="msg-text">${escapeHtml(text)}</div>
        <div class="msg-meta">
            <span>🔒 已加密通道</span>
            <span class="countdown-ui">⏳ <span class="time-left">${duration}</span>s</span>
        </div>
    `;
    
    msgBox.appendChild(bubble);
    msgBox.scrollTop = msgBox.scrollHeight;

    // 3. 开启自焚倒计时
    let timeLeft = duration;
    const countdownEl = bubble.querySelector('.time-left');

    const interval = setInterval(() => {
        timeLeft--;
        if (countdownEl) countdownEl.innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(interval);
            // 触发模糊消散样式
            bubble.classList.add('burning-out');
            
            // 动画结束后彻底从 DOM 中移除，擦除内存残留
            setTimeout(() => {
                bubble.remove();
            }, 400);
        }
    }, 1000);
}

function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
