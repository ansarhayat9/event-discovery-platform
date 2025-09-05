// EventSphere Animation Controller
class AnimationController {
  constructor() {
    this.prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    this.init()
  }

  init() {
    if (this.prefersReducedMotion) {
      this.disableAnimations()
      return
    }

    this.setupScrollAnimations()
    this.setupModalAnimations()
    this.setupCardHovers()
  }

  setupScrollAnimations() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view")
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
      observer.observe(el)
    })
  }

  setupModalAnimations() {
    const modals = document.querySelectorAll(".modal")
    modals.forEach((modal) => {
      modal.addEventListener("show", () => {
        modal.classList.add("modal-entering")
        setTimeout(() => {
          modal.classList.remove("modal-entering")
        }, 600)
      })
    })
  }

  setupCardHovers() {
    const cards = document.querySelectorAll(".event-card")
    cards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        card.style.willChange = "transform, box-shadow"
      })

      card.addEventListener("mouseleave", () => {
        card.style.willChange = "auto"
      })
    })
  }

  disableAnimations() {
    document.documentElement.style.setProperty("--duration-aurora", "0s")
    document.documentElement.style.setProperty("--duration-float", "0s")
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new AnimationController()
})
