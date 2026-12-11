import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./styles/site.css";

const root = document.getElementById("root");
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
