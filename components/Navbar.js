function Navbar() {
  const navbar = document.getElementById("Navbar");
  if (!navbar) return;

  navbar.innerHTML = `
    <!-- Top Bar -->
    <div class="top-bar d-none d-md-block">
      <div class="container">
        <div class="d-flex justify-content-between align-items-center">
          <div>
            <a href="tel:+15551234567" class="phone">
              <i class="bi bi-telephone-fill"></i> Phone: (555) 123-4567
            </a>
            <a href="mailto:info@transactionmasters.com" class="email">
              <i class="bi bi-envelope-fill"></i> Email: info@transactionmasters.com
            </a>
          </div>
          <div>
            <input type="text" class="form-control form-control-sm d-inline-block" style="width: 200px;" placeholder="Search...">
          </div>
        </div>
      </div>
    </div>

    <!-- Main Navigation -->
    <nav class="navbar navbar-expand-lg navbar-light">
      <div class="container">
        <a class="navbar-brand" href="index.html">
          <img src="Images/Transparent_Logo_20250216-Photoroom.png" alt="Transaction Masters" />
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <a class="nav-link" href="index.html">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="about.html">About Us</a>
            </li>
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                id="servicesDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Services
              </a>
              <ul class="dropdown-menu" aria-labelledby="servicesDropdown">
                <li>
                  <a class="dropdown-item" href="listing-coordinator.html">
                    <i class="bi bi-house-fill me-2"></i>Listing Coordinator
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="contract-to-closing.html">
                    <i class="bi bi-file-text-fill me-2"></i>Contract to Closing
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="listing-to-closing.html">
                    <i class="bi bi-check-circle-fill me-2"></i>Listing to Closing
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="crm-setup.html">
                    <i class="bi bi-gear-fill me-2"></i>CRM Setup
                  </a>
                </li>
              </ul>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="events.html">Events</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="blog.html">Blog</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="contact.html">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  `;

  // Set active nav item
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = navbar.querySelectorAll(".nav-link");
  
  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

document.addEventListener("DOMContentLoaded", Navbar);
