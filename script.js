// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle")
const navMenu = document.getElementById("navMenu")

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close menu when a link is clicked
const navLinks = document.querySelectorAll(".nav-link")
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active")
    navMenu.classList.remove("active")
  })
})

// Contact Form Submission
const contactForm = document.getElementById("contactForm")
contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form values
  const name = contactForm.querySelector('input[placeholder="Your Name"]').value
  const email = contactForm.querySelector('input[placeholder="Your Email"]').value
  const phone = contactForm.querySelector('input[placeholder="Your Phone"]').value
  const message = contactForm.querySelector("textarea").value

  console.log("[v0] Form Data:", { name, email, phone, message })

  // Show success message
  alert("Thank you for your message! We will get back to you soon.")
  contactForm.reset()
})

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  })
})

// Intersection Observer for animations on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe service cards and other elements
document.querySelectorAll(".service-card, .portfolio-item, .pricing-card").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  observer.observe(el)
})

// CTA Button functionality
const ctaButtons = document.querySelectorAll(".cta-button")
ctaButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const contact = document.getElementById("contact")
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth" })
    }
  })
})

// Packaging Animation Section

// Package Box Controls
const packageBox = document.querySelector(".package-box")
const rotateLeftBtn = document.getElementById("rotateLeft")
const rotateRightBtn = document.getElementById("rotateRight")
const autoRotateBtn = document.getElementById("autoRotate")
const variantBtns = document.querySelectorAll(".variant-btn")

const currentRotation = { x: 0, y: 0 }
let isAutoRotating = true
const rotationSpeed = 1

// Auto-rotate functionality
function updateBoxRotation() {
  if (isAutoRotating) {
    currentRotation.x += 0.5 * rotationSpeed
    currentRotation.y += 0.5 * rotationSpeed
    packageBox.style.transform = `rotateX(${currentRotation.x}deg) rotateY(${currentRotation.y}deg)`
  }
}

const rotationInterval = setInterval(updateBoxRotation, 30)

// Manual rotation controls
rotateLeftBtn.addEventListener("click", () => {
  isAutoRotating = false
  autoRotateBtn.textContent = "▶ Auto Rotate"
  currentRotation.y -= 45
  packageBox.style.transform = `rotateX(${currentRotation.x}deg) rotateY(${currentRotation.y}deg)`
})

rotateRightBtn.addEventListener("click", () => {
  isAutoRotating = false
  autoRotateBtn.textContent = "▶ Auto Rotate"
  currentRotation.y += 45
  packageBox.style.transform = `rotateX(${currentRotation.x}deg) rotateY(${currentRotation.y}deg)`
})

// Auto rotate toggle
autoRotateBtn.addEventListener("click", () => {
  isAutoRotating = !isAutoRotating
  autoRotateBtn.textContent = isAutoRotating ? "⏸ Auto Rotate" : "▶ Auto Rotate"
  packageBox.classList.toggle("paused", !isAutoRotating)
})

// Design variant selection
variantBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    variantBtns.forEach((b) => b.classList.remove("active"))
    btn.classList.add("active")

    // Get variant name and apply to box
    const variant = btn.dataset.variant
    packageBox.className = "package-box"
    if (variant !== "elegant") {
      packageBox.classList.add(variant)
    }

    // Update design element text based on variant
    const designElement = document.querySelector(".design-element")
    const variantNames = {
      elegant: "PREMIUM",
      modern: "MODERN",
      eco: "ECO",
      luxury: "LUXURY",
    }
    designElement.textContent = variantNames[variant]
  })
})

// Ensure smooth animation transition
packageBox.style.transition = "transform 0.6s ease-out"
