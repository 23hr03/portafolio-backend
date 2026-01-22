
---

# 📘 README – Backend (Formulario de Contacto)

👉 Repo sugerido: `portfolio-backend-contact`

```md
# 📩 Backend – Formulario de Contacto (Portfolio)

Backend desarrollado en **Node.js + Express** para manejar el envío de mensajes desde el formulario de contacto del portfolio personal.

Los mensajes se envían directamente por correo electrónico usando **Nodemailer + Gmail (App Password)**.

---

## 🚀 Tecnologías utilizadas

- Node.js
- Express
- Nodemailer
- dotenv
- CORS

---

## ✨ Funcionalidad principal

- Endpoint `/api/contact`
- Recibe:
  - Nombre
  - Email
  - Mensaje
- Envía un correo automático al email configurado
- Incluye `replyTo` para responder directamente al visitante

---

## 📡 Endpoint disponible

### POST `/api/contact`

**Body (JSON):**
```json
{
  "name": "Nombre del usuario",
  "email": "email@ejemplo.com",
  "message": "Mensaje de contacto"
}
