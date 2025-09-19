// Navigation functionality
document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  // Mobile menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
      navToggle.classList.toggle("active");
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        navToggle.classList.remove("active");
      });
    });
  }

  // Smooth scrolling for internal links
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  internalLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Navbar scroll effect
  window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 100) {
      navbar.style.background = "rgba(255, 255, 255, 0.98)";
      navbar.style.boxShadow = "0 2px 30px rgba(0, 0, 0, 0.15)";
    } else {
      navbar.style.background = "rgba(255, 255, 255, 0.95)";
      navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
    }
  });

  // Initialize contact form if it exists
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    initializeContactForm();
  }

  // Initialize country selector if it exists
  const countryButtons = document.querySelectorAll(".country-btn");
  if (countryButtons.length > 0) {
    initializeCountrySelector();
  }

  // Initialize scroll animations
  initializeScrollAnimations();

  // Initialize enhanced features
  initializeLazyLoading();
  initializeCardInteractions();

  // Set current date in email template if elements exist
  const currentDateElement = document.getElementById("templateCurrentDate");
  if (currentDateElement) {
    currentDateElement.textContent = new Date().toLocaleString();
  }
});
function scrollToRecommendations() {
  const recommendationsSection = document.getElementById("recommendations");
  if (recommendationsSection) {
    recommendationsSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// Country selector functionality
function showCountry(countryId) {
  // Hide all country content
  const countryContents = document.querySelectorAll(".country-content");
  countryContents.forEach((content) => {
    content.style.display = "none";
  });

  // Show selected country content
  const selectedCountry = document.getElementById(countryId);
  if (selectedCountry) {
    selectedCountry.style.display = "block";
  }

  // Update button states
  const countryButtons = document.querySelectorAll(".country-btn");
  countryButtons.forEach((btn) => {
    btn.classList.remove("active");
  });

  // Add active class to clicked button
  event.target.classList.add("active");
}

function initializeCountrySelector() {
  const countryButtons = document.querySelectorAll(".country-btn");
  countryButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const country = this.textContent.toLowerCase();
      showCountry(country);
    });
  });
}

// Contact form functionality
function initializeContactForm() {
  const form = document.getElementById("contactForm");
  const modal = document.getElementById("successModal");
  const closeBtn = document.querySelector(".close");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (validateForm()) {
      // Simulate form submission
      submitForm();
    }
  });

  // Close modal functionality
  if (closeBtn && modal) {
    closeBtn.addEventListener("click", function () {
      modal.style.display = "none";
    });

    window.addEventListener("click", function (e) {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });
  }
}

function validateForm() {
  const form = document.getElementById("contactForm");
  const requiredFields = form.querySelectorAll("[required]");
  let isValid = true;

  // Clear previous error messages
  const errorMessages = form.querySelectorAll(".error-message");
  errorMessages.forEach((msg) => msg.remove());

  const errorFields = form.querySelectorAll(".error");
  errorFields.forEach((field) => field.classList.remove("error"));

  requiredFields.forEach((field) => {
    if (!field.value.trim()) {
      showFieldError(field, "This field is required");
      isValid = false;
    } else if (field.type === "email" && !isValidEmail(field.value)) {
      showFieldError(field, "Please enter a valid email address");
      isValid = false;
    }
  });

  return isValid;
}

function showFieldError(field, message) {
  field.classList.add("error");
  const errorElement = document.createElement("span");
  errorElement.className = "error-message";
  errorElement.textContent = message;
  field.parentNode.appendChild(errorElement);
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function submitForm() {
  const form = document.getElementById("contactForm");
  const submitBtn = form.querySelector(".submit-btn");
  const modal = document.getElementById("successModal");

  // Add loading state
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitBtn.disabled = true;
  form.classList.add("loading");

  // Simulate API call delay
  setTimeout(() => {
    // Create email template
    const formData = new FormData(form);
    const emailTemplate = createEmailTemplate(formData);

    // In a real application, you would send this to your server
    console.log("Email Template:", emailTemplate);

    // Reset form and show success message
    form.reset();
    form.classList.remove("loading");
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    submitBtn.disabled = false;

    // Show success modal
    if (modal) {
      modal.style.display = "block";
    }
  }, 2000);
}

function createEmailTemplate(formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const destination = formData.get("destination");
  const budget = formData.get("budget");
  const message = formData.get("message");
  const newsletter = formData.get("newsletter");

  return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Travel Inquiry - Travel Blom</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #2c5aa0; color: white; padding: 20px; text-align: center; }
        .content { background: #f8f9fa; padding: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #2c5aa0; }
        .value { margin-top: 5px; }
        .footer { background: #333; color: white; padding: 15px; text-align: center; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>New Travel Inquiry</h1>
            <p>Travel Blom Customer Contact Form</p>
        </div>
        
        <div class="content">
            <h2>Customer Information</h2>
            
            <div class="field">
                <div class="label">Full Name:</div>
                <div class="value">${name}</div>
            </div>
            
            <div class="field">
                <div class="label">Email Address:</div>
                <div class="value">${email}</div>
            </div>
            
            ${
              phone
                ? `<div class="field">
                <div class="label">Phone Number:</div>
                <div class="value">${phone}</div>
            </div>`
                : ""
            }
            
            ${
              destination
                ? `<div class="field">
                <div class="label">Interested Destination:</div>
                <div class="value">${destination}</div>
            </div>`
                : ""
            }
            
            ${
              budget
                ? `<div class="field">
                <div class="label">Budget Range:</div>
                <div class="value">${budget}</div>
            </div>`
                : ""
            }
            
            <div class="field">
                <div class="label">Message:</div>
                <div class="value">${message}</div>
            </div>
            
            <div class="field">
                <div class="label">Newsletter Subscription:</div>
                <div class="value">${newsletter ? "Yes" : "No"}</div>
            </div>
            
            <div class="field">
                <div class="label">Inquiry Date:</div>
                <div class="value">${new Date().toLocaleString()}</div>
            </div>
        </div>
        
        <div class="footer">
            <p>&copy; 2025 Travel Blom. All rights reserved.</p>
            <p>Please respond to this inquiry within 24 hours.</p>
        </div>
    </div>
</body>
</html>`;
}

// Scroll animations
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeInUp 0.8s ease forwards";
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animateElements = document.querySelectorAll(
    ".value-card, .team-member, .faq-item, .contact-item"
  );

  animateElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    observer.observe(el);
  });
}

// Image lazy loading enhancement
function initializeLazyLoading() {
  const images = document.querySelectorAll('img[loading="lazy"]');

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          // Ensure image is visible immediately when in view
          img.style.opacity = "1";
          observer.unobserve(img);
        }
      });
    });

    images.forEach((img) => {
      // Don't hide images initially, let them load naturally
      img.style.opacity = "1";
      imageObserver.observe(img);
    });
  }
}

// Destination card interactions
function initializeCardInteractions() {
  const cards = document.querySelectorAll(".destination-card");

  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });
}

// Error handling
window.addEventListener("error", function (e) {
  console.error("JavaScript Error:", e.error);
});
