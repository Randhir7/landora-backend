require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// ✅ STEP 1: app banao
const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes import
const propertyRoutes = require("./routes/propertyRoutes");
const ownerRoutes = require("./routes/ownerRoutes");
const authRoutes = require("./routes/authRoutes");
// ✅ STEP 2: routes register
app.use("/api/properties", propertyRoutes);
app.use("/api/owners", ownerRoutes);
app.use("/api/auth", authRoutes);
// test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// mongo connect
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));

// server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
