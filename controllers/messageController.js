const db = require("../messages.js");

const setMessage = async (req, res) => {
    const userName = req.body.userName;
    const message = req.body.message;
    await db.setMessages(message, userName);
    res.redirect('/');
}

const createMessage = async (req, res) => {
    res.render("new");
}

    module.exports = { setMessage, createMessage };