import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// --- Setup Lenis Smooth Scrolling ---
const lenis = new Lenis()

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// --- Custom Cursor Logic ---
const cursorDot = document.querySelector('.cursor-dot')
const cursorOutline = document.querySelector('.cursor-dot-outline')

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX
    const posY = e.clientY

    // Cursor Dot follows instantly
    cursorDot.style.left = `${posX}px`
    cursorDot.style.top = `${posY}px`

    // Cursor Outline follows with delay (using GSAP for laggy feel)
    gsap.to(cursorOutline, {
        x: posX,
        y: posY,
        duration: 0.15,
        ease: "power2.out",
        top: 0,
        left: 0
    })
})

// Hover effects
const interactiveElements = document.querySelectorAll('a, .logo-box, button, .work-item')

interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        document.body.classList.add('hovering')
    })
    el.addEventListener('mouseleave', () => {
        document.body.classList.remove('hovering')
    })
})

// --- Intro Animations ---
const tl = gsap.timeline()

// Set initial states to "hidden" positions
gsap.set('.nav-link', { y: -20, opacity: 0 });
gsap.set('.logo-box', { scale: 0, rotation: -45, opacity: 0 });
gsap.set('.hero-title', { y: 200, opacity: 0 }); // Target both parts
gsap.set('.reveal-text', { y: 30, opacity: 0 });

// 1. Reveal Nav
tl.to('.nav-link', {
    y: 0,
    opacity: 1,
    stagger: 0.1,
    duration: 0.8,
    ease: "power3.out"
})

    // 2. Reveal Logo
    .to('.logo-box', {
        scale: 1,
        rotation: -3,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.7)"
    }, "-=0.6")

    // 3. Reveal Hero Title (Big Impact)
    .to('.hero-title', {
        y: 0,
        skewY: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out"
    }, "-=0.2")

    // 4. Reveal Details
    .to('.reveal-text', {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out"
    }, "-=0.8")

const heroSection = document.querySelector('.hero-section')
const heroTitleContainer = document.querySelector('.hero-title-container')
const heroTitleLeft = document.querySelector('.left-part')
const heroTitleRight = document.querySelector('.right-part')

// --- Interactive Letter Reveal ---
// --- Interactive Letter Reveal (Global Sibling Shift & Visibility) ---
// --- Interactive Letter Reveal (Global Sibling Shift & Visibility & State Reset) ---
const allLetters = document.querySelectorAll('.hero-title .interactive-letter')

// Helper to reset everything to base state
const resetAllLetters = (instant = false) => {
    const duration = instant ? 0 : 0.4
    const suffixDuration = instant ? 0 : 0.2

    allLetters.forEach(l => {
        // Reset styles controlled by GSAP
        gsap.to(l, {
            color: '#000000', // Default black
            scale: 1,
            y: 0,
            textShadow: "none",
            webkitTextStroke: "2px #FFD700", // Match CSS Default (Yellow)
            zIndex: 1,
            duration: instant ? 0 : 0.3,
            ease: "power2.out",
            overwrite: 'auto'
        })

        // Reset Suffix
        const s = l.querySelector('.suffix')
        if (s) {
            gsap.to(s, {
                opacity: 0,
                duration: suffixDuration,
                ease: "power2.in",
                overwrite: 'auto'
            })
        }

        // Reset Sibling Shift
        gsap.to(l, {
            x: 0,
            duration: duration,
            ease: "power2.out",
            overwrite: 'auto'
        })
    })
}

allLetters.forEach((letter, index) => {
    const suffix = letter.querySelector('.suffix')
    if (!suffix) return

    letter.addEventListener('mouseenter', () => {
        // 1. Aggressive Reset First (Prevents "stuck" states)
        // INSTANT = true. Kills all other active animations immediately.
        resetAllLetters(true)

        // 2. Animate ACTIVE Letter (Override reset)
        gsap.to(letter, {
            color: '#FFD700', // Yellow
            scale: 1.1,
            y: -10,
            textShadow: "10px 10px 0px #000",
            webkitTextStroke: "3px #000",
            zIndex: 100, // Top most
            duration: 0.3,
            ease: "power2.out",
            overwrite: 'auto' // Important: Overwrite reset tween for this element
        })

        // 3. Show Suffix
        const suffixWidth = suffix.offsetWidth - 5
        gsap.to(suffix, {
            opacity: 1,
            x: 0,
            duration: 0.3,
            ease: "power2.out",
            overwrite: 'auto'
        })

        // 4. Global Sibling Shift
        allLetters.forEach((sibling, siblingIndex) => {
            if (siblingIndex > index) {
                gsap.to(sibling, {
                    x: suffixWidth,
                    duration: 0.4,
                    ease: "power2.out",
                    overwrite: 'auto'
                })
            }
        })
    })

    letter.addEventListener('mouseleave', () => {
        // Just reset everything cleanly (Gentle fade out)
        resetAllLetters(false)
    })
})


// 3D Tilt - Apply to container now
heroSection.addEventListener('mousemove', (e) => {
    const xDecimal = e.clientX / window.innerWidth - 0.5
    const yDecimal = e.clientY / window.innerHeight - 0.5

    const maxX = 15
    const maxY = 15

    gsap.to(heroTitleContainer, {
        rotationY: xDecimal * maxX,
        rotationX: -yDecimal * maxY,
        skewX: -5 + (xDecimal * 5), // Keep base skew -5
        ease: "power1.out",
        duration: 0.5,
        transformPerspective: 500
    })
})

heroSection.addEventListener('mouseleave', () => {
    gsap.to(heroTitleContainer, {
        rotationY: 0,
        rotationX: 0,
        skewX: -5,
        ease: "power3.out",
        duration: 1
    })
})

// --- Scroll Animations (Work Sections) ---
const workItems = document.querySelectorAll('.work-item')

workItems.forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.1,
        ease: "power3.out"
    })
})

gsap.from('.big-statement', {
    scrollTrigger: {
        trigger: '.about-section',
        start: "top 70%"
    },
    y: 100,
    skewY: 5,
    opacity: 0,
    duration: 1,
    ease: "power4.out"
})

gsap.from('.marquee-container', {
    scrollTrigger: {
        trigger: '.marquee-container',
        start: "top 90%"
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
})

// Tech Title Reveal
gsap.from('.tech-title', {
    scrollTrigger: {
        trigger: '.tech-title',
        start: "top 85%",
        toggleActions: "play none none reverse"
    },
    y: 80,
    skewY: 5,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
})

// Work Section Title Reveal
gsap.from('.section-label', {
    scrollTrigger: {
        trigger: '.section-label',
        start: "top 85%",
        toggleActions: "play none none reverse"
    },
    y: 80,
    skewY: 5,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
})

// About Section Title Reveal
gsap.from('.about-title', {
    scrollTrigger: {
        trigger: '.about-title',
        start: "top 85%",
        toggleActions: "play none none reverse"
    },
    y: 80,
    skewY: 5,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
})

console.log('Hemnath Portfolio Enhanced initialized.')


// --- Global Color Transition (Body Background) ---

// Hero is default #2E004F

// Tech Section: Stay Deep Dark Purple (Seamless)
gsap.to("body", {
    backgroundColor: "#2E004F",
    immediateRender: false,
    scrollTrigger: {
        trigger: ".tech-section",
        start: "top bottom", // Start transition when top of section hits bottom of viewport
        end: "center center", // Finish transition when center of section hits center of viewport
        scrub: true
    }
});

// Work Section: Turn Dark Indigo (Contrast)
gsap.to("body", {
    backgroundColor: "#240046",
    immediateRender: false,
    scrollTrigger: {
        trigger: ".work-section",
        start: "top bottom",
        end: "center center",
        scrub: true
    }
});

// About/Contact: Turn Dark Indigo/Black
gsap.to("body", {
    backgroundColor: "#100020",
    immediateRender: false,
    scrollTrigger: {
        trigger: ".about-section",
        start: "top bottom",
        end: "center center",
        scrub: true
    }
});

