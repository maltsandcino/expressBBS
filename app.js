const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const path = require("node:path")

// Get env variables:
// const dotenv = require("dotenv")
// dotenv.config()

// Views Middleware, assets middleware
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

// Routers
const indexRouter = require("./indexRouter");
const messageRouter = require("./messageRouter")

app.use("/", indexRouter)
app.use("/new", messageRouter)
app.use((req, res) => {
  res.redirect('/');
});

// Other Requests
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
});


module.exports = app;

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });