import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT || 4010);

app.use(cors({ origin: true }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "stem-racing-api",
    time: new Date().toISOString(),
  });
});

app.get("/api/site", (_req, res) => {
  res.json({
    name: "STEM Racing Spain",
    organizer: "Fundación MADCUP",
    contact: {
      email: "contacto@stemracing.es",
      phone: "+34647934597",
    },
  });
});

app.listen(port, () => {
  console.log(`STEM Racing API on http://127.0.0.1:${port}`);
});
