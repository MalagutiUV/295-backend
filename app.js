import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Health Route
app.get("/song", (req, res) => {
  res
    .status(200)
    .send({ song: { id: 1, title: "Imagine", artist: "John Lennon" } });
});

app.post("/song/:id", (req, res) => {
  const { id } = req.params;
  const { title, artist } = req.body;

  console.log(id);
  if (!title || !artist) {
    return res.status(400).send({ message: "Title and artist are required" });
  }

  res.send({ id, title, artist });
});

export default app;
