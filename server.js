const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.static("public"));

const quotes = [
  "Believe in yourself!",
  "Small steps every day.",
  "Code. Sleep. Repeat.",
  "You are stronger than you think."
];

app.get("/api/quote", (req, res) => {
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  res.json({ quote: random });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});