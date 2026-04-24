export function Navbar({ view, setView }) {
  const links = [
    ["home", "Home"],
    ["menu", "Menu"],
    ["contact", "Contact"]
  ];

  function go(id) {
    setView(id);
  }

  return (
    <header className="site-header">
      <nav className="container nav">
        {/* Brand Logo */}
        <button className="brand" onClick={() => go("home")}>
          FOOD MENU
        </button>

        {/* Nav Links */}
        <div className="nav-links">
          {links.map(([id, label]) => (
            <button
              key={id}
              className={view === id ? "active" : ""}
              onClick={() => go(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Call to Action */}
        <button className="nav-cta" onClick={() => go("contact")}>
          Book a Table
        </button>
      </nav>
    </header>
  );
}
