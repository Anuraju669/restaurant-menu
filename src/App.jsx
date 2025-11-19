import React from 'react'
import MenuItem from './components/MenuItem'
import { mainCourses, desserts } from './data/menuData'

export default function App() {
  const totalItems = mainCourses.length + desserts.length
  const currentYear = new Date().getFullYear()

  return (
    <div className="app">
      <header className="header">
        <h1>Delicious Bites</h1>
        <p className="tagline">Delicious Food, Made Fresh Daily</p>
      </header>

      <main className="container">
        <section className="info">
          <div>Total items on menu: <strong>{totalItems}</strong></div>
          <div>Open Daily: 11 AM - 10 PM</div>
          <div>Contact: +1 (555) 123-4567 • 123 Food St, Flavor Town</div>
        </section>

        <section className="category">
          <h2>Main Courses</h2>
          <div className="list">
            {mainCourses.map((item, idx) => (
              <MenuItem key={`${item.name}-${idx}`} {...item} />
            ))}
          </div>
        </section>

        <section className="category">
          <h2>Desserts</h2>
          <div className="list">
            {desserts.map((item, idx) => (
              <MenuItem key={`${item.name}-${idx}`} {...item} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>Delicious Bites</div>
        <div><a href="mailto:hello@deliciousbites.example">hello@deliciousbites.example</a> | <a href="https://example.com">Website</a></div>
        <div>© {currentYear} Delicious Bites</div>
      </footer>
    </div>
  )
}
