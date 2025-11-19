const express = require("express");
const app = express();

app.use(express.json());

app.post("/api/transform", (req, res) => {
  const { sentence } = req.body;

  if (!sentence) {
    return res.status(400).json({ error: "Sentence is required." });
  }

  // Split into words
  const words = sentence.split(/\s+/);

  // Word count
  const word_count = words.length;

  // Unique words (case-insensitive, lowercase output)
  const unique_words = [...new Set(words.map(w => w.toLowerCase()))];

  // Reverse the sentence
  const reversed_sentence = words.reverse().join(" ");

  res.json({
    word_count,
    unique_words,
    reversed_sentence
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
