import { useState } from 'react'
import restaurantFood from '../assets/restauranfood.jpg'
import ReserveTableModal from './ReserveTableModal'

function Hero() {
  const [isReserveModalOpen, setIsReserveModalOpen] = useState(false)

  const handleReserveClick = () => {
    setIsReserveModalOpen(true)
  }

  const handleCloseReserveModal = () => {
    setIsReserveModalOpen(false)
  }

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">Little Lemon</h1>
            <h2 className="hero-subtitle">Chicago</h2>
            <p className="hero-description">
              We are a family owned Mediterranean restaurant,<br />
              focused on traditional recipes served with a modern twist.<br />
              Come and experience the authentic flavors of the Mediterranean<br />
              in the heart of Chicago.
            </p>
            <button className="btn btn-primary" onClick={handleReserveClick}>
              Reserve a Table
            </button>
          </div>
          <div className="hero-image">
            <img src={restaurantFood} alt="Restaurant food" />
          </div>
        </div>
      </div>
      
      <ReserveTableModal 
        isOpen={isReserveModalOpen}
        onClose={handleCloseReserveModal}
      />
    </section>
  )
}

export default Hero
