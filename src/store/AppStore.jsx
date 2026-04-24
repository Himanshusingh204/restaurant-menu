/**
 * AppStore.jsx — Global state management
*/
import { createContext, useContext, useEffect, useState } from "react";

// Backend API base URL
const API_URL = "https://restaurant-menu-1-gwmb.onrender.com/api";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch menu from backend on app start
  useEffect(() => {
    fetch(`${API_URL}/menu`)
      .then(res => {
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        return res.json();
      })
      .then(data => {
        setMenu(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("⚠️ Backend unavailable:", err.message);
        setError("Backend is offline. Start the server with: npm run start:backend");
        setLoading(false);
      });
  }, []);

  /**
   * upsertMenuItem — Add or update a menu item via the backend
   */
  async function upsertMenuItem(item) {
    const normalized = {
      ...item,
      price: Number(item.price),
      id: item.id || item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    };
    await fetch(`${API_URL}/menu`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(normalized),
    });
    setMenu(cur =>
      cur.some(m => m.id === normalized.id)
        ? cur.map(m => (m.id === normalized.id ? normalized : m))
        : [normalized, ...cur]
    );
  }

  /**
   * deleteMenuItem — Remove a menu item via the backend
   */
  async function deleteMenuItem(id) {
    await fetch(`${API_URL}/menu/${id}`, { method: "DELETE" });
    setMenu(cur => cur.filter(m => m.id !== id));
  }

  return (
    <AppContext.Provider value={{ menu, loading, error, upsertMenuItem, deleteMenuItem }}>
      {children}
    </AppContext.Provider>
  );
}

/** useApp — Hook to consume the global context in any component */
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
