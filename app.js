/* const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api/books", require("./routes/bookRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
*/
const express = require("express");
const app = express();

console.log("App file loaded");

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});
