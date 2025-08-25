document.addEventListener("DOMContentLoaded", () => {
  // Navegación
  initNavigation()

  // Animaciones básicas
  initAnimations()

  // Barras de habilidades
  initSkillBars()

  // Contadores
  initCounters()

  // Formulario
  initForm()
})

// Navegación
function initNavigation() {
  const hamburger = document.getElementById("hamburger")
  const navMenu = document.getElementById("nav-menu")
  const navLinks = document.querySelectorAll(".nav-link")

  // Menu hamburguesa
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active")
    })
  }

  // Navegación suave
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })
      }

      // Cerrar menu en móvil
      navMenu.classList.remove("active")
    })
  })

  // Actualizar enlace activo
  window.addEventListener("scroll", updateActiveLink)
}

function updateActiveLink() {
  const sections = document.querySelectorAll("section[id]")
  const navLinks = document.querySelectorAll(".nav-link")
  let current = ""

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active")
    }
  })
}

// Animaciones básicas
function initAnimations() {
  // Importar GSAP y ScrollTrigger
  const gsap = window.gsap
  const ScrollTrigger = window.ScrollTrigger

  // Usar GSAP si está disponible, sino usar CSS
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    // Animación del hero
    gsap.from(".hero-title", { duration: 1, y: 50, opacity: 0 })
    gsap.from(".hero-subtitle", { duration: 1, y: 30, opacity: 0, delay: 0.3 })
    gsap.from(".hero-description", { duration: 1, y: 30, opacity: 0, delay: 0.5 })
    gsap.from(".btn", { duration: 0.8, y: 30, opacity: 0, delay: 0.7, stagger: 0.2 })

    // Animaciones al hacer scroll
    gsap.registerPlugin(ScrollTrigger)

    gsap.utils.toArray(".section-title").forEach((title) => {
      gsap.from(title, {
        scrollTrigger: title,
        duration: 1,
        y: 50,
        opacity: 0,
      })
    })

    gsap.utils.toArray(".project-card").forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: card,
        duration: 0.8,
        y: 50,
        opacity: 0,
        delay: i * 0.1,
      })
    })
  } else {
    // Fallback sin GSAP
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }
      })
    })

    document.querySelectorAll(".section-title, .project-card").forEach((el) => {
      el.style.opacity = "0"
      el.style.transform = "translateY(30px)"
      el.style.transition = "all 0.6s ease"
      observer.observe(el)
    })
  }
}

// Barras de habilidades
function initSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress")

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target
        const width = bar.getAttribute("data-width")

        if (typeof window.gsap !== "undefined") {
          window.gsap.to(bar, { duration: 1.5, width: width })
        } else {
          setTimeout(() => {
            bar.style.width = width
            bar.style.transition = "width 1.5s ease"
          }, 100)
        }
      }
    })
  })

  skillBars.forEach((bar) => observer.observe(bar))
}

// Contadores animados
function initCounters() {
  const counters = document.querySelectorAll(".stat-number[data-target]")

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target
        const target = Number.parseInt(counter.getAttribute("data-target"))

        if (typeof window.gsap !== "undefined") {
          window.gsap.to(counter, {
            duration: 2,
            innerHTML: target,
            snap: { innerHTML: 1 },
          })
        } else {
          animateCounter(counter, target)
        }
      }
    })
  })

  counters.forEach((counter) => observer.observe(counter))
}

function animateCounter(element, target) {
  let current = 0
  const increment = target / 50
  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      current = target
      clearInterval(timer)
    }
    element.textContent = Math.floor(current)
  }, 40)
}

// Formulario de contacto
function initForm() {
  const form = document.getElementById("contactForm")

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault()

      const submitBtn = form.querySelector('button[type="submit"]')
      const originalText = submitBtn.innerHTML

      submitBtn.innerHTML = "Enviando..."
      submitBtn.disabled = true

      // Simular envío
      setTimeout(() => {
        submitBtn.innerHTML = "¡Enviado!"
        submitBtn.style.background = "#10b981"

        setTimeout(() => {
          form.reset()
          submitBtn.innerHTML = originalText
          submitBtn.disabled = false
          submitBtn.style.background = ""
        }, 2000)
      }, 2000)
    })
  }
}
