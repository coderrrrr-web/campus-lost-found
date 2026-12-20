import express from "express";

const app = express();
app.use(express.json());

// Item reports and claim requests live in MongoDB.
app.get("/api/items", (_req, res) => {
  res.json({ items: [] });
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "campus-lost-found" });
});

const port = process.env.PORT || 4100;
app.listen(port, () => console.log("campus-lost-found api on " + port));
