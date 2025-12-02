# Node.js Checkpoint

This repository contains five small Node.js exercises that cover basic runtime usage, HTTP servers, filesystem operations, password generation, and sending emails via `nodemailer`.

## Prerequisites

- Node.js 18+ (download from [nodejs.org](https://nodejs.org/))
- npm (bundled with Node.js)

Install the project dependencies once:

```bash
npm install
```

## Available Scripts

Each exercise has a dedicated script for easy execution:

| Task | Command | Description |
| --- | --- | --- |
| 1 | `npm run hello` | Prints `HELLO WORLD` to the console. |
| 2 | `npm run server` | Starts an HTTP server on port `3000` that responds with `<h1>Hello Node!!!!</h1>`. |
| 3 | `npm run files` | Creates `welcome.txt` and prints the contents of `hello.txt`. |
| 4 | `npm run password` | Generates a random password (default length 12, optional numeric CLI argument). |
| 5 | `npm run email` | Sends an email using `nodemailer` (requires environment variables). |

## Files

- `hello-world.js` — console output exercise.
- `server.js` — basic HTTP server.
- `file-operations.js` — writes/reads files using the `fs` module. The script expects `hello.txt` to exist (already provided).
- `password-generator.js` — uses `generate-password` to log a secure password.
- `email-sender.js` — uses `nodemailer` with credentials from environment variables.
- `hello.txt` — sample data file read by task 3.

## Email Sender Configuration

Create a `.env` file (do **not** commit it) with the following variables. Never store real credentials in version control.

```ini
EMAIL_SERVICE=gmail            # Optional: service name understood by nodemailer
EMAIL_HOST=smtp.gmail.com      # Optional when EMAIL_SERVICE is set
EMAIL_PORT=587                 # Optional when EMAIL_SERVICE is set
EMAIL_SECURE=false             # Set true when using port 465
EMAIL_USER=example@gmail.com   # Required
EMAIL_PASS=your_app_password   # Required (use an app password or test SMTP)
EMAIL_TO=recipient@example.com # Optional (defaults to EMAIL_USER)
EMAIL_SUBJECT=Checkpoint hello  # Optional
EMAIL_TEXT=This email was sent from Node.js Checkpoint # Optional
EMAIL_HTML=<p>Same message as HTML</p> # Optional
```

Send the email:

```bash
npm run email
```

> **Security Reminder:** Remove or avoid using personal information (real passwords, tokens, etc.) before sharing this repository.

## Notes

- The HTTP server listens on `process.env.PORT` if provided, else `3000`.
- `password-generator.js` accepts an optional numeric argument for length: `node password-generator.js 16`.
- `file-operations.js` overwrites `welcome.txt` on each run.

Happy coding!
