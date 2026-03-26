import os

BASE_DIR = "my-frontend-app"

folders = [
    "public",
    "src/app",
    "src/assets/images",
    "src/assets/icons",
    "src/components/ui",
    "src/components/layout",
    "src/features/auth/components",
    "src/features/dashboard",
    "src/features/users",
    "src/hooks",
    "src/lib",
    "src/store",
    "src/styles",
    "src/types",
]

files = {
    "src/app/main.tsx": """import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import '../styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
""",

    "src/app/App.tsx": """export default function App() {
  return <div>Vite + React 2026 Setup</div>
}
""",

    "src/styles/globals.css": """@tailwind base;
@tailwind components;
@tailwind utilities;
""",

    "src/lib/utils.ts": """export const cn = (...classes: string[]) =>
  classes.filter(Boolean).join(" ")
""",
}

def create_structure():
    os.makedirs(BASE_DIR, exist_ok=True)

    for folder in folders:
        os.makedirs(os.path.join(BASE_DIR, folder), exist_ok=True)

    for file, content in files.items():
        full_path = os.path.join(BASE_DIR, file)
        with open(full_path, "w", encoding="utf-8") as f:
            f.write(content)

    print("Frontend structure created successfully.")

if __name__ == "__main__":
    create_structure()