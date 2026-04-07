const express = require("express");
const app = express();

app.use(express.json());

const TOKEN = process.env.BOT_TOKEN;

app.post("/", async (req, res) => {
  const message = req.body.message;

  if (message && message.text) {
    const chatId = message.chat.id;
    const text = message.text.toLowerCase();

    let respuesta = "No entiendo la pregunta.";

    if (text === "/start") {
      respuesta = "Bienvenido al bot del supermercado 🛒";
    } else if (text === "carne") {
      respuesta = "Pasillo 1";
    } else if (text === "leche") {
      respuesta = "Pasillo 2";
    }

    await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: respuesta
      })
    });
  }

  res.send("ok");
});

app.listen(3000, () => console.log("Bot activo"));
