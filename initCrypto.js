// 简单的内存加解密封装（基于 Web Crypto API）
const CryptoEngine = {
    async generateKey() {
        return await window.crypto.subtle.generateKey(
            { name: "AES-GCM", length: 256 },
            true,
            ["encrypt", "decrypt"]
        );
    },

    async encryptMessage(text, key) {
        const iv = window.crypto.getRandomValues(new Uint8Array(12));
        const encoder = new TextEncoder();
        const encrypted = await window.crypto.subtle.encrypt(
            { name: "AES-GCM", iv: iv },
            key,
            encoder.encode(text)
        );
        return { encrypted, iv };
    },

    async decryptMessage(encrypted, key, iv) {
        const decoder = new TextDecoder();
        const decrypted = await window.crypto.subtle.decrypt(
            { name: "AES-GCM", iv: iv },
            key,
            encrypted
        );
        return decoder.decode(decrypted);
    }
};
