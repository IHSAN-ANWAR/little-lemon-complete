import { useState, useEffect } from 'react'

function OrderConfirmationModal({ isOpen, onClose, orderDetails }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
    }
  }, [isOpen])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => {
      onClose()
    }, 300)
  }

  if (!isOpen) return null

  return (
    <div className={`modal-overlay ${isVisible ? 'modal-show' : ''}`}>
      <div className={`modal-content confirmation-modal ${isVisible ? 'modal-content-show' : ''}`}>
        <div className="confirmation-header">
          <div className="success-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" fill="#4CAF50"/>
              <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h3>Order Confirmed!</h3>
          <p className="confirmation-subtitle">Thank you for your order</p>
        </div>
        
        <div className="confirmation-body">
          <div className="order-summary">
            <h4>Order Summary</h4>
            <div className="order-details">
              <div className="detail-row">
                <span className="detail-label">Item:</span>
                <span className="detail-value">{orderDetails?.name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Quantity:</span>
                <span className="detail-value">{orderDetails?.quantity}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Price per item:</span>
                <span className="detail-value">${orderDetails?.price?.toFixed(2)}</span>
              </div>
              <div className="detail-row total-row">
                <span className="detail-label">Total:</span>
                <span className="detail-value">${orderDetails?.total?.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="delivery-info">
            <h4>Delivery Information</h4>
            <div className="delivery-details">
              <div className="detail-row">
                <span className="detail-label">Name:</span>
                <span className="detail-value">{orderDetails?.customerName}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{orderDetails?.email}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{orderDetails?.phone}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Address:</span>
                <span className="detail-value">{orderDetails?.address}</span>
              </div>
            </div>
          </div>

          <div className="confirmation-message">
            <p>Your order has been successfully placed! You will receive a confirmation email shortly.</p>
            <p className="delivery-time">Estimated delivery time: 30-45 minutes</p>
          </div>
        </div>

        <div className="confirmation-actions">
          <button className="btn btn-primary" onClick={handleClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmationModal
