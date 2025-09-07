const { Router } = require("express");
const { setMessage, createMessage } = require('./controllers/messageController');

const messageRouter = Router()

messageRouter.get("/", createMessage);
messageRouter.post("/", setMessage);

module.exports = messageRouter