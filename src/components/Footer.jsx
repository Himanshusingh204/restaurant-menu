export function Footer({ setView }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="footer-brand">FOOD MENU</span>
        <div className="footer-links">
          <button onClick={() => setView("home")}>Home</button>
          <button onClick={() => setView("menu")}>Menu</button>
          <button onClick={() => setView("contact")}>Contact</button>
        </div>
        <p className="copy">© {new Date().getFullYear()} Food Menu. All rights reserved.</p>
      </div>
    </footer>
  );
}
