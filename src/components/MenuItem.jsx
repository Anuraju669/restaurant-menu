import React from 'react'

export default function MenuItem({ name, category, price, description, isVegetarian }) {
  return (
    <article className="menu-card">
      <div className="menu-card-header">
        <h3 className="dish-name">{name}</h3>
        <div className="price">₹{price}</div>
      </div>

      <p className="category">{category}</p>

      <p className="desc">{description}</p>

      <div className="card-footer">
        {isVegetarian ? (
          <span className="veg-badge" aria-label="Vegetarian">🌱 Vegetarian</span>
        ) : (
          <span className="non-veg-badge">🍖 Non-vegetarian</span>
        )}
      </div>
    </article>
  )
}
