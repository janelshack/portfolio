import { useContext } from "react";
import { ThemeContext } from "../theme/ThemeProvider";

export default function ThemeToggle() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <button className="btn btn-secondary" onClick={toggleTheme}>
      Toggle Theme
    </button>
  );
}