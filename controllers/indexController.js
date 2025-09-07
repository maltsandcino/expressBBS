const db = require("../messages.js");

const getMessages = async (req, res) => {
  try {
    const messages = await db.getMessages(); // ✅ Await the Promise
    res.render("index", { title: "Mini Messageboard", messages });
  } catch (err) {
    console.error("Error fetching messages:", err);
    res.status(500).send("Failed to load messages");
  }
};

module.exports = { getMessages };