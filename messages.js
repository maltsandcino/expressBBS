const { format } = require('date-fns');

const messages = [

   {
    text: "Hey dinner is ready",
    user: "Mum",
    added: new Date()
  },
  {
    text: "Okay, sounds good.",
    user: "Neo",
    added: new Date()
  },
    {
    text: "NEO.... COME LIVE WITH US IN SQUALOR NEO. GIVE UP YOUR NICE JOB NEO. COME LIVE IN A HOLE AND EAT GRUEL NEO.",
    user: "Morpheus",
    added: new Date()
  },
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  },
    
   
];

function getMessages(req, res) {
  const formattedMessages = messages.map(msg => ({
    ...msg,
    added: format(msg.added, "d MMM yy @ h:mmaaa")
  }));

  return formattedMessages
}

function setMessages(text, userName) {
  messages.unshift({
    text: text,
    user: userName,
    added: new Date()
  });
}

module.exports = { getMessages, setMessages };


// Normally, we'd want to SAVE these messages somewhere, but because we're going to be hosting this in a stateless deployment, 
// It won't be necessary.