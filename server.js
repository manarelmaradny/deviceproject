const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/collect", async (req, res) => {
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0] ||
    req.socket.remoteAddress;

  let location = {};

  try {
    const response = await axios.get(`https://ipapi.co/${ip}/json/`);
    location = {
      city: response.data.city,
      country: response.data.country_name
    };
  } catch {
    location = { city: "Unknown" };
  }

  console.log("===== New Visitor =====");
  console.log("IP:", ip);
  console.log("Device:", req.body);
  console.log("Location:", location);
  console.log("Time:", new Date().toISOString());
  console.log("=======================");

  res.sendStatus(200);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
