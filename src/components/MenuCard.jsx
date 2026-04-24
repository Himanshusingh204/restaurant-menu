import { memo } from "react";

/**
 * MenuCard - Displays a single food item with image, badge, name and description.
 * Uses memo() to prevent unnecessary re-renders when other menu items change.
 */
export const MenuCard = memo(({ item }) => {
  return (
    <article className="menu-card">
      <div className="menu-image">
        <img src={item.image} alt={item.name} loading="lazy" />
        {item.popular && <span className="popular-badge">Popular</span>}
        <span className="price-badge">₹{item.price}</span>
      </div>
      <div className="menu-content">
        <span className="menu-cat">{item.category}</span>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>
    </article>
  );
});
