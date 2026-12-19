// Theme Switcher
const themeButtons = document.querySelectorAll(".theme-btn")
const body = document.body

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "classic"
body.setAttribute("data-theme", savedTheme)
updateActiveTheme(savedTheme)

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const theme = button.getAttribute("data-theme")
    body.setAttribute("data-theme", theme)
    localStorage.setItem("theme", theme)
    updateActiveTheme(theme)
  })
})

function updateActiveTheme(theme) {
  themeButtons.forEach((btn) => {
    if (btn.getAttribute("data-theme") === theme) {
      btn.classList.add("active")
    } else {
      btn.classList.remove("active")
    }
  })
}

// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle")
const navMenu = document.querySelector(".nav-menu")

if (menuToggle && navMenu) menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")

  // Animate hamburger menu
  const spans = menuToggle.querySelectorAll("span")
  if (navMenu.classList.contains("active")) {
    spans[0].style.transform = "rotate(45deg) translateY(8px)"
    spans[1].style.opacity = "0"
    spans[2].style.transform = "rotate(-45deg) translateY(-8px)"
  } else {
    spans[0].style.transform = "none"
    spans[1].style.opacity = "1"
    spans[2].style.transform = "none"
  }
})

// Close menu when clicking on a link
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    if (!navMenu || !menuToggle) return
    navMenu.classList.remove("active")
    const spans = menuToggle.querySelectorAll("span")
    spans[0].style.transform = "none"
    spans[1].style.opacity = "1"
    spans[2].style.transform = "none"
  })
})

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Form Submission
const contactForm = document.querySelector(".contact-form")
const newsletterForm = document.querySelector(".newsletter-form")

// script.js também é carregado na página de produto, que não tem estes formulários.
if (contactForm) contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form data
  const formData = new FormData(contactForm)
  const data = Object.fromEntries(formData)

  // Show success message
  alert("Obrigado pelo contato! Responderemos em breve.")
  contactForm.reset()
})

if (newsletterForm) newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const email = newsletterForm.querySelector('input[type="email"]').value

  alert("Obrigado por se inscrever em nossa newsletter!")
  newsletterForm.reset()
})

// Header scroll effect
let lastScroll = 0
const header = document.querySelector(".header")

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)"
  } else {
    header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.05)"
  }

  lastScroll = currentScroll
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe elements for animation
document.querySelectorAll(".product-card, .service-item").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})
