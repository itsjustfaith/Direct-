# Direct! 🚀

A responsive, modern web-based directory application designed to empower job seekers. Direct! helps users find, research, and instantly draft cold outreach details for matching companies.

---

## ✨ Features

- **Company Directory:** A curated list of companies, filterable by categories (e.g., Technology, Design, Healthcare) and instant text search.
- **Interactive Workspace Drawer:** Slide out an interactive drafting pane where you can fine-tune your details.
- **Dynamic Email Outreach Builder:** Automatically populates custom templates based on selected company profiles and applicant variables.
- **Modern Dark UI:** Beautifully styled dark-theme workspace with responsive typography ("Inter" / "Space Grotesk" display text), custom hover micro-animations, and styled forms.
- **Production-Ready Structure:** Fully compatible with production packaging, complete with clean TypeScript type safety and optimal build commands.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript
- **Styling:** Tailwind CSS (Modern `@import` layout syntax)
- **Icons:** Lucide React
- **Build Tool:** Vite

---

## ⚙️ Setup & Installation

### 1. Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Clone the Repository

```bash
git clone <your-repository-url>
cd direct-applet
```

### 3. Install Dependencies

Install the required node modules using `npm`:

```bash
npm install
```

### 4. Environment Variables

Create a `.env` file in the root directory based on the provided `.env.example`:

```bash
cp .env.example .env
```

Configure the following values in your `.env` file:
- `GEMINI_API_KEY`: Your Google Gemini API Key (if server-side functions are enabled).
- `APP_URL`: The URL where your application is hosted.

---

## 🚀 Running the Application

### Development Server

Start the local development server (hosted on port `3000` by default):

```bash
npm run dev
```

Your app will be accessible at [http://localhost:3000](http://localhost:3000).

### Build for Production

Compile the production assets:

```bash
npm run build
```

This generates a high-performance, optimized static build inside the `dist/` directory, ready to be served or deployed to platforms like Cloud Run, Vercel, Netlify, or AWS.

### Code Validation

To run type checking and make sure everything compiles without errors:

```bash
npm run lint
```

---

## 📂 Project Structure

- `src/` — Main codebase
  - `src/App.tsx` — Root component managing sidebar layout, drawer animation states, and listing filters.
  - `src/components/` — Shared modular UI components (`Header`, `CompanyCard`, `WorkspacePane`, etc.).
  - `src/mockData.ts` — Mock datasets for companies, categories, and custom outreach email templates.
  - `src/index.css` — Global CSS entry point with custom Tailwind imports and font definitions.
- `package.json` — Dependency management and environment commands.
- `metadata.json` — Applet capability settings and frame permissions.
- `.gitignore` — Specifies patterns to ignore when checking in files to Git.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
