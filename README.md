# Personal Portfolio - Jocelline Aurora

A professional personal portfolio website showcasing experience, skills, and projects, with a mountain-themed design.

## Tech Stack
- **React 19**
- **Vite**
- **Tailwind CSS 4**
- **Motion (Framer Motion)**
- **Lucide React Icons**
- **TypeScript**

## Getting Started Locally

To run this project in VS Code:

1. **Export the Project:**
   - In Google AI Studio, go to the **Settings** menu (gear icon).
   - Select **Export to ZIP** or **Export to GitHub**.

2. **Open in VS Code:**
   - Extract the ZIP file.
   - Open the folder in VS Code.

3. **Install Dependencies:**
   - Open the VS Code terminal (`Ctrl + ` `).
   - Run:
     ```bash
     npm install
     ```

4. **Environment Variables:**
   - Create a `.env` file in the root directory.
   - Add your Gemini API key:
     ```env
     GEMINI_API_KEY=your_api_key_here
     ```

5. **Run Development Server:**
   - In the terminal, run:
     ```bash
     npm run dev
     ```
   - Open `http://localhost:3000` in your browser.

## Project Structure
- `src/components/`: UI components (Hero, About, Experience, etc.)
- `src/constants.ts`: Data for the portfolio (experiences, skills, projects, mountains)
- `src/index.css`: Global styles and Tailwind configuration
- `src/App.tsx`: Main application entry point

## Deployment
To build for production:
```bash
npm run build
```
The production-ready files will be in the `dist/` folder.
