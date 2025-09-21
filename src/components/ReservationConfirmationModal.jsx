import { useState, useEffect } from 'react'

function ReservationConfirmationModal({ isOpen, onClose, reservationDetails }) {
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
          <h3>Reservation Confirmed!</h3>
          <p className="confirmation-subtitle">Your table has been reserved</p>
        </div>
        
        <div className="confirmation-body">
          <div className="reservation-summary">
            <h4>Reservation Details</h4>
            <div className="reservation-details">
              <div className="detail-row">
                <span className="detail-label">Name:</span>
                <span className="detail-value">{reservationDetails?.name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Date:</span>
                <span className="detail-value">{reservationDetails?.date}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Time:</span>
                <span className="detail-value">{reservationDetails?.time}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Guests:</span>
                <span className="detail-value">{reservationDetails?.guests} {reservationDetails?.guests === 1 ? 'Guest' : 'Guests'}</span>
              </div>
              {reservationDetails?.occasion && (
                <div className="detail-row">
                  <span className="detail-label">Occasion:</span>
                  <span className="detail-value">{reservationDetails?.occasion}</span>
                </div>
              )}
            </div>
          </div>

          <div className="contact-info">
            <h4>Contact Information</h4>
            <div className="contact-details">
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{reservationDetails?.email}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{reservationDetails?.phone}</span>
              </div>
            </div>
          </div>

          {reservationDetails?.specialRequests && (
            <div className="special-requests">
              <h4>Special Requests</h4>
              <div className="requests-details">
                <p>{reservationDetails?.specialRequests}</p>
              </div>
            </div>
          )}

          <div className="confirmation-message">
            <p>Your reservation has been successfully confirmed! You will receive a confirmation email shortly.</p>
            <p className="arrival-time">Please arrive 10 minutes before your reservation time.</p>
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

export default ReservationConfirmationModal
