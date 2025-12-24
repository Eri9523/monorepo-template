import { createRoot } from "react-dom/client";
import { AppRouterProvider } from "./routes/provider";
import "./style.css";

const root = createRoot(document.getElementById("app")!);

root.render(<AppRouterProvider />);
