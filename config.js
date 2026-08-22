module.exports = {
  BOT_NAME: "bot build multi",
  BOT_VERSION: "8.0",
  BOT_TOKEN: process.env.BOT_TOKEN || "8840076174:AAH6JFc24rEfO0210n-kfpUh9qhefFeO-U0",
  ADMIN_IDS: (process.env.ADMIN_IDS || "8072341018").split(",").map(Number).filter(Boolean),

  
  CHANNEL_USERNAME: process.env.CHANNEL_USERNAME || "@xone_satu",
CHANNEL_USERNAME2: process.env.CHANNEL_USERNAME2 || "@xone_satu",
CHANNEL_USERNAME3: process.env.CHANNEL_USERNAME3 || "@xone_satu",
  
  OWNER_ID: parseInt(process.env.OWNER_ID || "8072341018"),

  WELCOME_PHOTO: process.env.WELCOME_PHOTO || "https://files.catbox.moe/92y60o.mp4",
  NEW_USER: process.env.NEW_USER || "https://files.catbox.moe/92y60o.mp4",
  TMP_DIR: "./tmp",
  
  CREDIT_MAX: 3,
  CREDIT_RESTORE_INTERVAL_MIN: 30,
  BUILD_COST: 1,
  
  OWNER_NAME: "ALL",
  PAYMENT_ACCOUNT: "1234567890",
  DANA_NUMBER: "083177046807", // Nomor DANA

  BUILD_TIMEOUT_MS: 30 * 60 * 1000,
  POLL_INTERVAL_MS: 7000,       
  WEB2APK_MAINTENANCE: false,
};
