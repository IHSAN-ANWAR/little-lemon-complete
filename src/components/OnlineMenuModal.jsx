import { useState } from 'react'
import greekSalad from '../assets/greek salad.jpg'
import bruschetta from '../assets/bruchetta.svg'
import lemonDessert from '../assets/lemon dessert.jpg'

function OnlineMenuModal({ isOpen, onClose }) {
  const [selectedCategory, setSelectedCategory] = useState('appetizers')

  const menuItems = {
    appetizers: [
      { id: 1, name: 'Greek Salad', price: 12.99, description: 'Fresh tomatoes, cucumbers, olives, and feta cheese', image: greekSalad },
      { id: 2, name: 'Bruschetta', price: 8.99, description: 'Grilled bread with tomatoes, garlic, and basil', image: bruschetta },
      { id: 3, name: 'Hummus Plate', price: 9.99, description: 'Creamy hummus with pita bread and vegetables' }
    ],
    mains: [
      { id: 4, name: 'Grilled Salmon', price: 24.99, description: 'Fresh Atlantic salmon with herbs and lemon' },
      { id: 5, name: 'Mediterranean Pasta', price: 18.99, description: 'Pasta with olives, tomatoes, and feta cheese' },
      { id: 6, name: 'Lamb Kebabs', price: 22.99, description: 'Tender lamb with vegetables and rice' }
    ],
    desserts: [
      { id: 7, name: 'Lemon Dessert', price: 6.99, description: 'Traditional lemon cake with cream', image: lemonDessert },
      { id: 8, name: 'Baklava', price: 7.99, description: 'Layered pastry with nuts and honey' },
      { id: 9, name: 'Tiramisu', price: 8.99, description: 'Classic Italian dessert with coffee' }
    ],
    beverages: [
      { id: 10, name: 'Fresh Lemonade', price: 4.99, description: 'House-made lemonade with mint' },
      { id: 11, name: 'Mediterranean Tea', price: 3.99, description: 'Traditional herbal tea blend' },
      { id: 12, name: 'Turkish Coffee', price: 5.99, description: 'Authentic Turkish coffee preparation' }
    ]
  }

  const categories = [
    { id: 'appetizers', name: 'Appetizers' },
    { id: 'mains', name: 'Main Courses' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'beverages', name: 'Beverages' }
  ]

  if (!isOpen) return null

  return (
    <div className="modal-overlay">
      <div className="modal-content menu-modal">
        <div className="modal-header">
          <h3>Our Menu</h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body">
          <div className="menu-categories">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="menu-items">
            {menuItems[selectedCategory].map(item => (
              <div key={item.id} className="menu-item">
                {item.image && (
                  <img src={item.image} alt={item.name} className="menu-item-image" />
                )}
                <div className="menu-item-info">
                  <div className="menu-item-header">
                    <h4 className="menu-item-name">{item.name}</h4>
                    <span className="menu-item-price">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="menu-item-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OnlineMenuModal
