## My Clinic Chatbot

Premium concierge-style chatbot demo for Dr. Smith's Clinic. The experience showcases a configurable admin dashboard, realistic clinic data, and a polished patient-facing chat UI backed by Google's Gemini models.

### Prerequisites

- Node.js 18+
- npm

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

1. Copy the sample env file:
   ```bash
   cp .env.example .env
   ```
2. Edit `.env` and set your Gemini key:
   ```
   VITE_GEMINI_API_KEY=your-real-key
   ```

> **Security tip:** `.env` files are git-ignored. Never commit real API keys.

### 3. Run the dev server

```bash
npm run dev
```

The app will be available at the Vite URL shown in the terminal (typically http://localhost:5173).

### 4. Optional: reset local data

In the admin dashboard you can reset clinic context, services, and prompts. Doing so triggers a refresh of the Gemini model with your latest data.

### Tech stack

- Vite + React
- Tailwind CSS (with custom premium theme tokens)
- lucide-react icon set
- Google Generative AI SDK (Gemini)

### Project structure highlights

- `src/components/Admin/*` – Admin management views.
- `src/components/ChatWindow.jsx` – Core patient-facing chat shell.
- `src/utils/geminiApi.js` – Gemini client helper using the environment key.

### Deployment notes

Ensure the deployment environment exposes `VITE_GEMINI_API_KEY` for the build process. Vite injects variables prefixed with `VITE_` at build time.
