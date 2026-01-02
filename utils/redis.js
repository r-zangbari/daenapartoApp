const redis = require("redis");

const client = redis.createClient({
  url: "redis://127.0.0.1:6379"
});

client.on("connect", () => {
  console.log("✅ Redis connected");
});

client.on("error", err => {
  console.error("❌ Redis error:", err.message);
});

(async () => {
  if (!client.isOpen) {
    await client.connect();
  }
})();

module.exports = client;
