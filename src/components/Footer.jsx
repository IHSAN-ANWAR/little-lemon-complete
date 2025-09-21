import logo from '../assets/Logo.svg'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <img src={logo} alt="Little Lemon Logo" className="footer-logo-img" />
          </div>
          <div className="footer-links">
            <div className="footer-section">
              <h4>Navigation</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#reservations">Reservations</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <ul>
                <li>Address: 123 Main St, Chicago, IL</li>
                <li>Phone: (555) 123-4567</li>
                <li>Email: info@littlelemon.com</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Social Media</h4>
              <ul>
                <li><a href="#facebook">Facebook</a></li>
                <li><a href="#instagram">Instagram</a></li>
                <li><a href="#twitter">Twitter</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Little Lemon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
