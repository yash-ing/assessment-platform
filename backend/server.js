const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://Cluster15366:Yasha123@myatlas.jdcwg.mongodb.net/?appName=myAtlas")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/student", require("./routes/student"));

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
