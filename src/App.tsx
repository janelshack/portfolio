import "./styles/globals.css";
import "./styles/components.css";

import { ThemeProvider } from "./theme/ThemeProvider";
import Navbar from "./layout/Navbar";
import Home from "./pages/Home";

export default function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <Home />
    </ThemeProvider>
  );
}