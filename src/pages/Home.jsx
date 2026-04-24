/**
 * Home.jsx — Landing page
 * Sections: Hero, Why Us, Featured Dishes (with category filter), About Strip, Testimonials
 */
import { useEffect, useState, useMemo } from "react";
import { MenuCard } from "../components/MenuCard.jsx";
import { useApp } from "../store/AppStore.jsx";
import { categories, catEmoji } from "../constants.js";

// Testimonials data — update these with real customer quotes
const TESTIMONIALS = [
  { quote: "The Dal Makhani here is absolutely outstanding. Best I've had in Jodhpur!", name: "Priya S.", stars: "★★★★★" },
  { quote: "Veg momos and cold coffee combo is unbeatable. The service is super fast.", name: "Rahul M.", stars: "★★★★★" },
  { quote: "Great value for money. The paneer dishes are authentic and delicious.", name: "Anjali R.", stars: "★★★★☆" },
];

// Why-us feature items
const WHY_ITEMS = [
  { icon: "🍳", title: "Made Fresh Daily",     desc: "Every dish prepared fresh, no shortcuts." },
  { icon: "⚡", title: "Quick Service",         desc: "From kitchen to table in under 15 minutes." },
  { icon: "🌿", title: "Local Ingredients",     desc: "Sourced fresh from Jodhpur markets every morning." },
  { icon: "💰", title: "Great Value",           desc: "Premium taste at prices that make sense." },
];

export default function Home({ setView }) {
  const { menu } = useApp();
  const popular     = useMemo(() => menu.filter(i => i.popular), [menu]);
  const [homeCat, setHomeCat] = useState("all");

  // Dishes shown on the home page — popular items filtered by selected category
  const homeFiltered = useMemo(() => {
    if (homeCat === "all") return popular.slice(0, 6);
    return menu.filter(i => i.category === homeCat && i.popular).slice(0, 6);
  }, [homeCat, popular, menu]);

  // Add/remove "scrolled" class on navbar as user scrolls down
  useEffect(() => {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-bg-img" />
        <div className="hero-glow" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-content">
            <span className="eyebrow">🔥 Fresh · Fast · Delicious</span>
            <h1>Taste That<br /><span>Hits Different.</span></h1>
            <p>Explore our complete menu — from sizzling street snacks to rich main courses. Dine in or call us for a table.</p>
            <div className="hero-actions">
              <button className="btn-red"   onClick={() => setView("menu")}>Explore Full Menu</button>
              <button className="btn-ghost" onClick={() => setView("contact")}>Reserve a Table</button>
            </div>
            <div className="hero-stats">
              <div className="stat"><b>30+</b><span>Menu Items</span></div>
              <div className="stat"><b>4.8★</b><span>Avg Rating</span></div>
              <div className="stat"><b>10+</b><span>Years Serving</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY US STRIP ── */}
      <section className="why-strip">
        <div className="container why-grid">
          {WHY_ITEMS.map(({ icon, title, desc }) => (
            <div className="why-item" key={title}>
              <span className="why-icon">{icon}</span>
              <div><h4>{title}</h4><p>{desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED DISHES (with home-page filter) ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">🌟 Customer Picks</span>
              <h2>What's Popular Today</h2>
              <p>Dishes our guests keep coming back for.</p>
            </div>
            <button className="btn-ghost" onClick={() => setView("menu")}>See All →</button>
          </div>

          <div className="category-tabs" style={{ marginBottom: "32px" }}>
            {categories.slice(0, 5).map(cat => (
              <button
                key={cat}
                className={homeCat === cat ? "selected" : ""}
                onClick={() => setHomeCat(cat)}
              >
                {catEmoji[cat]} {cat}
              </button>
            ))}
          </div>

          {homeFiltered.length > 0
            ? <div className="card-grid">{homeFiltered.map(item => <MenuCard key={item.id} item={item} />)}</div>
            : (
              <div style={{ textAlign: "center", padding: "60px", color: "var(--muted)" }}>
                <p>No popular items in this category yet.</p>
                <button className="btn-ghost" style={{ marginTop: "16px" }} onClick={() => setHomeCat("all")}>Show All</button>
              </div>
            )
          }
        </div>
      </section>

      {/* ── ABOUT STRIP ── */}
      <section className="about-strip section">
        <div className="container about-grid">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80"
            alt="Our kitchen and team"
          />
          <div className="about-text">
            <span className="eyebrow">Our Story</span>
            <h2>A Kitchen Built on Passion.</h2>
            <p>For over a decade, we have been serving the Sardarpura neighbourhood with food that feels like home. Every recipe is made from scratch using fresh, locally sourced ingredients.</p>
            <ul>
              <li>Freshly sourced ingredients every morning</li>
              <li>Traditional recipes with a modern twist</li>
              <li>Fast service without compromising quality</li>
            </ul>
            <button className="btn-red" style={{ marginTop: "32px" }} onClick={() => setView("contact")}>Visit Us</button>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section" style={{ background: "var(--surface)" }}>
        <div className="container">
          <div className="section-header" style={{ justifyContent: "center", textAlign: "center" }}>
            <div>
              <span className="eyebrow">💬 Guest Reviews</span>
              <h2>What People Are Saying</h2>
            </div>
          </div>
          <div className="testimonial-grid">
            {TESTIMONIALS.map((t, i) => (
              <div className="testimonial-card" key={i}>
                <p className="t-stars">{t.stars}</p>
                <p className="t-quote">"{t.quote}"</p>
                <p className="t-name">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
