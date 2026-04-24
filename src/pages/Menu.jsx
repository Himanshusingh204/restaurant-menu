/**
 * Menu.jsx — Full menu browsing page
 * Features: live text search + category filter tabs with results count
 */
import { useState, useMemo } from "react";
import { MenuCard } from "../components/MenuCard.jsx";
import { useApp } from "../store/AppStore.jsx";
import { categories, catEmoji } from "../constants.js";

export default function MenuPage() {
  const { menu } = useApp();
  const [category, setCategory] = useState("all");
  const [search, setSearch]     = useState("");

  // Filter by category AND search query simultaneously
  const filtered = useMemo(() => {
    let result = category === "all" ? menu : menu.filter(i => i.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [category, menu, search]);

  return (
    <main className="page section">
      <div className="container">

        {/* Page heading */}
        <div className="section-header">
          <div>
            <span className="eyebrow">🍽️ Full Menu</span>
            <h2>Everything We Serve</h2>
            <p>Browse {menu.length} dishes across all categories.</p>
          </div>
        </div>

        {/* Live search input */}
        <div className="search-bar-wrap">
          <input
            className="search-bar"
            type="text"
            placeholder="🔍  Search dishes, e.g. 'paneer', 'biryani', 'burger'…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        {/* Category filter tabs */}
        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={category === cat ? "selected" : ""}
              onClick={() => setCategory(cat)}
            >
              {catEmoji[cat]} {cat}
            </button>
          ))}
        </div>

        {/* Results counter */}
        <p style={{ marginBottom: "24px", fontSize: "0.875rem", color: "var(--muted)" }}>
          Showing <strong style={{ color: "var(--text)" }}>{filtered.length}</strong> dishes
          {search && ` for "${search}"`}
        </p>

        {/* Dishes grid or empty state */}
        {filtered.length > 0
          ? <div className="card-grid">{filtered.map(item => <MenuCard key={item.id} item={item} />)}</div>
          : (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--muted)" }}>
              <p style={{ fontSize: "3rem" }}>🍽️</p>
              <h3 style={{ color: "var(--text)", marginTop: "16px" }}>No dishes found</h3>
              <p>Try a different search term or category.</p>
              <button
                className="btn-ghost"
                style={{ marginTop: "20px" }}
                onClick={() => { setSearch(""); setCategory("all"); }}
              >
                Clear Filters
              </button>
            </div>
          )
        }

      </div>
    </main>
  );
}
