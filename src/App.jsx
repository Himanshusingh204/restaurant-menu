/**
 * App.jsx — Root application component
 *
 * Responsibilities:
 *  - Hash-based client-side routing (no react-router needed)
 *  - Renders Navbar + the active page + Footer
 *
 * Pages live in /src/pages/
 * Shared components live in /src/components/
 * Shared constants (categories, phone, etc.) live in /src/constants.js
 */
import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar.jsx";
import { Footer } from "./components/Footer.jsx";
import Home    from "./pages/Home.jsx";
import MenuPage from "./pages/Menu.jsx";
import Contact  from "./pages/Contact.jsx";

export default function App() {
  // Derive the current view from the URL hash on first load
  const [view, setView] = useState(() => window.location.hash.replace("#", "") || "home");

  // Keep state in sync when the browser back/forward buttons are used
  useEffect(() => {
    const onHash = () => setView(window.location.hash.replace("#", "") || "home");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Update the URL hash and scroll to top whenever the view changes
  useEffect(() => {
    document.title = "Food Menu | Fresh & Fast Food";
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.location.hash = view === "home" ? "" : view;
  }, [view]);

  return (
    <>
      <Navbar view={view} setView={setView} />

      {view === "home"    && <Home    setView={setView} />}
      {view === "menu"    && <MenuPage />}
      {view === "contact" && <Contact />}

      <Footer setView={setView} />
    </>
  );
}
