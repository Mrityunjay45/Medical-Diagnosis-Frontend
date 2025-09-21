import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// POST endpoint for diagnosis
app.post("/api/diagnose", (req, res) => {
  const { symptoms } = req.body;
  console.log("Received:", symptoms);

  // fake logic: pick random confidence values
  const results = [
    { condition: "Flu", confidence: Math.random().toFixed(2) },
    { condition: "Covid-19", confidence: Math.random().toFixed(2) },
    { condition: "Cold", confidence: Math.random().toFixed(2) },
  ];

  res.json(results);
});

// GET endpoint for results
app.get("/api/results", (req, res) => {
  res.json([
    { condition: "Flu", confidence: 0.87 },
    { condition: "Covid-19", confidence: 0.65 },
    { condition: "Cold", confidence: 0.45 },
  ]);
});

app.listen(3000, () => {
  console.log("API server running at http://localhost:3000");
});
