import { useState } from 'react'
import OrderConfirmationModal from './OrderConfirmationModal'

function OrderModal({ isOpen, onClose, item }) {
  const [quantity, setQuantity] = useState(1)
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [orderDetails, setOrderDetails] = useState(null)

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Prepare order details for confirmation modal
    const orderData = {
      name: item.name,
      quantity: quantity,
      price: item.price,
      total: item.price * quantity,
      customerName: customerInfo.name,
      email: customerInfo.email,
      phone: customerInfo.phone,
      address: customerInfo.address
    }
    
    setOrderDetails(orderData)
    setShowConfirmation(true)
  }

  const handleCloseConfirmation = () => {
    setShowConfirmation(false)
    setOrderDetails(null)
    onClose()
  }

  const totalPrice = (item.price * quantity).toFixed(2)

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Order {item.name}</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="item-details">
            <img src={item.image} alt={item.name} className="modal-item-image" />
            <div className="item-info">
              <h4>{item.name}</h4>
              <p className="item-price">${item.price}</p>
              <p className="item-description">{item.description}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="order-form">
            <div className="quantity-section">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button type="button" onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            <div className="form-group">
              <label>Full Name:</label>
              <input 
                type="text" 
                required 
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input 
                type="email" 
                required 
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Phone:</label>
              <input 
                type="tel" 
                required 
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Delivery Address:</label>
              <textarea 
                required 
                value={customerInfo.address}
                onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                rows="3"
              />
            </div>

            <div className="order-summary">
              <div className="total">
                <strong>Total: ${totalPrice}</strong>
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Place Order
              </button>
            </div>
          </form>
        </div>
      </div>
      
      <OrderConfirmationModal 
        isOpen={showConfirmation}
        onClose={handleCloseConfirmation}
        orderDetails={orderDetails}
      />
    </div>
  )
}

export default OrderModal
