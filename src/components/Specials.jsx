import { useState } from 'react'
import greekSalad from '../assets/greek salad.jpg'
import bruschetta from '../assets/bruchetta.svg'
import lemonDessert from '../assets/lemon dessert.jpg'
import OrderModal from './OrderModal'
import OnlineMenuModal from './OnlineMenuModal'

function Specials() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false)

  const menuItems = [
    {
      id: 1,
      name: "Greek salad",
      price: 12.99,
      image: greekSalad,
      description: "The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons."
    },
    {
      id: 2,
      name: "Bruchetta",
      price: 5.99,
      image: bruschetta,
      description: "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil."
    },
    {
      id: 3,
      name: "Lemon Dessert",
      price: 5.00,
      image: lemonDessert,
      description: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined."
    }
  ]

  const handleOrderClick = (item) => {
    setSelectedItem(item)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedItem(null)
  }

  const handleMenuClick = () => {
    setIsMenuModalOpen(true)
  }

  const handleCloseMenuModal = () => {
    setIsMenuModalOpen(false)
  }

  return (
    <section className="specials">
      <div className="container">
        <div className="specials-header">
          <div className="specials-title-container">
            <h2 className="specials-title">This weeks specials!</h2>
            <svg className="specials-delivery-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 7C19 5.9 18.1 5 17 5H15V3H9V5H7C5.9 5 5 5.9 5 7V8H3V10H5V16C5 17.1 5.9 18 7 18H9C10.1 18 11 17.1 11 16V14H13V16C13 17.1 13.9 18 15 18H17C18.1 18 19 17.1 19 16V10H21V8H19V7ZM7 16V10H9V16H7ZM15 16V10H17V16H15Z" fill="#F4CE14"/>
            </svg>
          </div>
              <button className="btn btn-secondary" onClick={handleMenuClick}>
                Online Menu
              </button>
        </div>
        
        <div className="specials-grid">
          {menuItems.map((item) => (
            <div key={item.id} className="special-card">
              <img src={item.image} alt={item.name} className="card-image" />
              <div className="card-content">
                <div className="card-header">
                  <h3 className="card-title">{item.name}</h3>
                  <span className="card-price">${item.price}</span>
                </div>
                <p className="card-description">
                  {item.description}
                </p>
                <div className="card-footer" onClick={() => handleOrderClick(item)}>
                  <span className="delivery-text">Order a delivery</span>
                  <svg className="delivery-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 7C19 5.9 18.1 5 17 5H15V3H9V5H7C5.9 5 5 5.9 5 7V8H3V10H5V16C5 17.1 5.9 18 7 18H9C10.1 18 11 17.1 11 16V14H13V16C13 17.1 13.9 18 15 18H17C18.1 18 19 17.1 19 16V10H21V8H19V7ZM7 16V10H9V16H7ZM15 16V10H17V16H15Z" fill="#333"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
        <OrderModal 
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          item={selectedItem}
        />
        
        <OnlineMenuModal 
          isOpen={isMenuModalOpen}
          onClose={handleCloseMenuModal}
        />
      </section>
    )
  }

export default Specials
