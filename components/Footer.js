function Footer() {
  const footer = document.getElementById("Footer");
  if (!footer) return;

  footer.innerHTML = `
    <div class="container">
      <div class="row">
        <!-- Company Info -->
        <div class="col-lg-4 col-md-6 mb-4">
          <div class="footer-logo mb-3">
            <img src="Images/Logo-BgDark.svg" alt="Transaction Masters" />
          </div>
          <p class="text-white-50 mb-4">
            Quality Real Estate Administrative Services. Transaction coordination and support for realtors who want to be successful and still have a life!
          </p>
          <div class="social-links">
            <a href="https://facebook.com" target="_blank" aria-label="Facebook">
              <i class="bi bi-facebook"></i>
            </a>
            <a href="https://youtube.com" target="_blank" aria-label="YouTube">
              <i class="bi bi-youtube"></i>
            </a>
            <a href="https://instagram.com" target="_blank" aria-label="Instagram">
              <i class="bi bi-instagram"></i>
            </a>
            <a href="https://tiktok.com" target="_blank" aria-label="TikTok">
              <i class="bi bi-tiktok"></i>
            </a>
          </div>
        </div>

        <!-- Useful Links -->
        <div class="col-lg-2 col-md-6 mb-4">
          <h5 class="footer-section-title">Useful Links</h5>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="events.html">Events</a></li>
            <li><a href="blog.html">Blog</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>

        <!-- Services -->
        <div class="col-lg-3 col-md-6 mb-4">
          <h5 class="footer-section-title">Our Services</h5>
          <ul class="footer-links">
            <li><a href="listing-coordinator.html">Listing Coordination</a></li>
            <li><a href="contract-to-closing.html">Transaction Management</a></li>
            <li><a href="listing-to-closing.html">Full Service Support</a></li>
            <li><a href="crm-setup.html">CRM Setup</a></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="col-lg-3 col-md-6 mb-4">
          <h5 class="footer-section-title">Contact Info</h5>
          
          <div class="contact-info-item">
            <i class="bi bi-telephone-fill"></i>
            <div class="contact-info-text">
              <h5>(555) 123-4567</h5>
              <p>Mon - Fri 8am - 8pm</p>
            </div>
          </div>

          <div class="contact-info-item">
            <i class="bi bi-envelope-fill"></i>
            <div class="contact-info-text">
              <h5>info@transactionmasters.com</h5>
              <p>Information & support</p>
            </div>
          </div>

          <div class="contact-info-item">
            <i class="bi bi-geo-alt-fill"></i>
            <div class="contact-info-text">
              <h5>Your City, State</h5>
              <p>Main office location</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <p class="mb-2">Copyright © 2024 Transaction Masters</p>
        <div class="footer-bottom-links">
          <a href="terms.html">Terms & Conditions</a>
          <a href="privacy.html">Privacy Policy</a>
          <a href="contact.html">Contact Us</a>
        </div>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", Footer);
