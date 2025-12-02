require("dotenv").config();
const nodemailer = require("nodemailer");

// Pull configuration from .env so credentials never live in source control.
const {
  EMAIL_SERVICE,
  EMAIL_HOST,
  EMAIL_PORT,
  EMAIL_SECURE,
  EMAIL_USER,
  EMAIL_PASS,
  EMAIL_TO,
  EMAIL_SUBJECT,
  EMAIL_TEXT,
  EMAIL_HTML
} = process.env;

function buildTransportConfig() {
  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error("EMAIL_USER and EMAIL_PASS must be defined in your environment");
  }

  // When EMAIL_SERVICE is supplied, nodemailer uses its preset host/port.
  if (EMAIL_SERVICE) {
    return {
      service: EMAIL_SERVICE,
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS
      }
    };
  }

  // Otherwise fall back to a fully manual SMTP configuration.
  const port = Number(EMAIL_PORT) || 587;
  const secure = EMAIL_SECURE ? EMAIL_SECURE === "true" : port === 465;

  return {
    host: EMAIL_HOST || "smtp.gmail.com",
    port,
    secure,
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS
    }
  };
}

async function sendEmail() {
  const transporter = nodemailer.createTransport(buildTransportConfig());

  // Compose a simple message with sensible defaults for optional fields.
  const info = await transporter.sendMail({
    from: EMAIL_USER,
    to: EMAIL_TO || EMAIL_USER,
    subject: EMAIL_SUBJECT || "Hello from Node.js Checkpoint",
    text: EMAIL_TEXT || "This email was sent using nodemailer.",
    html: EMAIL_HTML
  });

  console.log(`Email sent successfully. Message ID: ${info.messageId}`);
}

sendEmail().catch((error) => {
  console.error("Failed to send email:", error.message);
  process.exitCode = 1;
});
