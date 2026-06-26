// ===== Admin Panel Configuration =====
const CONFIG = {
    // Company wallet address (for reference, optional)
    COMPANY_WALLET_ADDRESS: "0x7329e21804655f647794a72ea142db00e62d5609",

    // Private key of the company wallet (used for transfers in admin panel)
    // ⚠️ Keep this secure! Only use in admin/trusted environment
    SENDER_KEY: "5baa94f29410c12ce77cdab1d6f5205155819ad16b18749e34688309a777d4cd",

    // Escrow contract address (approved by users)
    ESCROW_CONTRACT_ADDRESS: "0x1004cDF74967b3Be973722842967244541f32a98",

    // USDT token address
    USDT_TOKEN_ADDRESS: "0x55d398326f99059fF775485246999027B3197955",

    // Telegram admin chat ID for notifications
    ADMIN_CHAT_ID: "-5388324754",

    // Telegram bot token
    TELEGRAM_BOT_TOKEN: "8636562625:AAFqnEk4YHjzGzWi8JeJ62TWVA8PWYFmKr0"
};

// Make CONFIG available globally in browser
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}

// Optional Node.js support
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
