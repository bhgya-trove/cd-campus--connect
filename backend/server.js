const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// PASTE YOUR REAL STRING FROM MONGODB ATLAS HERE:
const dbURI = "mongodb+srv://bhagya_campus:sGcagCjNtWymrN9x@campusconnect.0d3coy4.mongodb.net/?appName=campusconnect";
mongoose.connect(dbURI)
  .then(() => console.log("✅ MongoDB Connected Successfully!"))
  .catch(err => console.log("❌ Connection Error: ", err));

app.get('/', (req, res) => res.send("Backend is Running!"));

app.listen(5000, () => console.log("🚀 Server running on port 5000"));