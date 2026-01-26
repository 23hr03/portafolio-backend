import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);

/* =======================
   CORS
======================= */
const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
];

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error("CORS bloqueado: " + origin));
    },
    methods: ["GET", "POST"],
  })
);

app.use(express.json());

/* =======================
   RUTAS
======================= */
app.get("/", (req, res) => res.send("OK"));
app.get("/health", (req, res) => res.json({ ok: true }));

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  // ⏱️ timeout manual (20s)
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Timeout email")), 20000)
  );

  try {
    await Promise.race([
      resend.emails.send({
        from: "Portfolio  <onboarding@resend.dev>",
        to: process.env.MAIL_TO,
        reply_to: email,
        subject: `📩 Nuevo mensaje de ${name}`,
        html: `
          <h3>Nuevo mensaje desde el portfolio</h3>
          <p><b>Nombre:</b> ${name}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Mensaje:</b></p>
          <p>${message}</p>
        `,
      }),
      timeout,
    ]);

    return res.json({ message: "Mensaje enviado correctamente" });
  } catch (err) {
    console.error("EMAIL ERROR:", err.message);
    return res
      .status(500)
      .json({ message: "No se pudo enviar el mensaje. Intentá más tarde." });
  }
});

/* =======================
   SERVER
======================= */
const PORT = process.env.PORT || 3001;
app.listen(PORT, () =>
  console.log("✅ Backend escuchando en puerto", PORT)
);
