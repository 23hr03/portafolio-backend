import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["POST"],
  })
);

app.use(express.json());

// ✅ Transporter (UNO SOLO)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

// Endpoint contacto
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  try {
    await transporter.sendMail({
      from: `"Portfolio" <${process.env.MAIL_USER}>`,
      to: process.env.MAIL_TO,
      replyTo: email,
      subject: `📩 Nuevo mensaje de ${name}`,
      html: `
        <h3>Nuevo mensaje desde el portfolio</h3>
        <p><b>Nombre:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Mensaje:</b></p>
        <p>${message}</p>
      `,
    });

    res.json({ message: "Mensaje enviado correctamente" });
  } catch (error) {
    console.error("ERROR MAIL:", error);
    res.status(500).json({ message: "Error al enviar el email" });
  }
});

// Server
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`✅ Backend escuchando en ${PORT}`);
});
