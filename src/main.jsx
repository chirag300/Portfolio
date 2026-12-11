import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "@fontsource-variable/mona-sans/standard.css";
import "./styles/site.css";

const root = document.getElementById("root");
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
