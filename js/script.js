// ===== Smooth Scroll & Active Link Highlighting =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  })
})

// Active link on scroll
window.addEventListener("scroll", () => {
  let current = ""
  const sections = document.querySelectorAll("section")

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active")
    }
  })
})

// ===== Intersection Observer for Animations =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = entry.target.dataset.animation || "fadeInUp 0.8s ease-out forwards"
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// ===== Parallax Effect =====
window.addEventListener("scroll", () => {
  const scrolled = window.scrollY
  const parallaxElements = document.querySelectorAll(".hero::before")

  parallaxElements.forEach((el) => {
    el.style.transform = `translateY(${scrolled * 0.5}px)`
  })
})

// ===== Project Card Hover Effect =====
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.zIndex = "10"
  })

  card.addEventListener("mouseleave", function () {
    this.style.zIndex = "1"
  })
})

// ===== Skill Progress Animation =====
const animateSkills = () => {
  const skillBars = document.querySelectorAll(".skill-progress")
  const skillsSection = document.getElementById("skills")

  if (!skillsSection) return

  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          skillBars.forEach((bar, index) => {
            const width = bar.style.width
            bar.style.width = "0"
            setTimeout(() => {
              bar.style.animation = `progressBar ${0.5 + index * 0.1}s ease-out forwards`
            }, 100)
          })
          skillsObserver.unobserve(skillsSection)
        }
      })
    },
    { threshold: 0.3 },
  )

  skillsObserver.observe(skillsSection)
}

animateSkills()

// ===== Add Active Navigation Style =====
const style = document.createElement("style")
style.textContent = `
    .nav-link.active {
        color: var(--primary);
        font-weight: 700;
    }

    .nav-link.active::after {
        width: 100%;
    }
`
document.head.appendChild(style)

// ===== Navbar Background on Scroll =====
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (scrollY > 50) {
    navbar.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)"
  } else {
    navbar.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.05)"
  }
})

// ===== Counter Animation (Optional) =====
const countUp = (element, target, duration = 2000) => {
  let start = 0
  const increment = target / (duration / 16)

  const timer = setInterval(() => {
    start += increment
    if (start >= target) {
      element.textContent = target
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(start)
    }
  }, 16)
}

// ===== Initialize =====
console.log("[v0] CV Page loaded successfully!")
