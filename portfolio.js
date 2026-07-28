document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Lucide Icons safely
  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. Typing effect for subheadline (preserving main name)
  const typingSpan = document.getElementById("typing-text");
  const text = "Frontend Developer • AI Automation Enthusiast • Software Engineer";
  let charIndex = 0;

  function typeEffect() {
    if (typingSpan && charIndex < text.length) {
      typingSpan.textContent += text.charAt(charIndex);
      charIndex++;
      setTimeout(typeEffect, 50);
    }
  }
  typeEffect();

  // 3. Scroll Reveal Animation using IntersectionObserver
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.15
  });

  // Apply reveal animations to cards and sections
  document.querySelectorAll(".badge, .hero-content p, .hero-buttons, .social-icons, .about-bio-container, .focus-card, .project-card, .skill-category, .stat-card, .timeline-content, .contact-card").forEach(el => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });

  // 4. Stats Counter Animation
  const statsSection = document.querySelector(".stats");
  const statNumbers = document.querySelectorAll(".stat-number");
  
  if (statsSection && statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          statNumbers.forEach(num => {
            const target = parseInt(num.getAttribute("data-target"), 10);
            const suffix = num.getAttribute("data-suffix") || "";
            let current = 0;
            const duration = 1500; // 1.5s duration
            const increment = target / (duration / 16); // ~60fps
            
            const counterInterval = setInterval(() => {
              current += increment;
              if (current >= target) {
                num.textContent = target + suffix;
                clearInterval(counterInterval);
              } else {
                num.textContent = Math.floor(current) + suffix;
              }
            }, 16);
          });
          statsObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3
    });
    
    statsObserver.observe(statsSection);
  }

  // 5. Scroll Progress Bar
  const progressBar = document.querySelector(".progress-bar");
  window.addEventListener("scroll", () => {
    if (progressBar) {
      const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollTotal > 0 ? (window.scrollY / scrollTotal) * 100 : 0;
      progressBar.style.width = `${progress}%`;
    }
  });

  // 6. Back-to-Top Button Handler
  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add("show");
      } else {
        backToTopBtn.classList.remove("show");
      }
    });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // 7. Interactive Cursor Glow following mouse coordinates
  const cursorGlow = document.querySelector(".cursor-glow");
  if (cursorGlow) {
    document.addEventListener("mousemove", (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  }

  // 8. Glassmorphic Console Contact Form
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById("form-name").value;
      const emailInput = document.getElementById("form-email").value;
      const messageInput = document.getElementById("form-message").value;

      formStatus.className = "form-status-msg loading";
      formStatus.textContent = "> INITIALIZING TRANSMISSION CLIENT...";

      // Step-by-step console logs to match AI dashboard vibe
      setTimeout(() => {
        formStatus.textContent = "> RESOLVING SECURE ENDPOINT CONNECTION...";
        
        setTimeout(() => {
          formStatus.textContent = `> TRANSMITTING ENCRYPTED PACKAGE (HOST: ${emailInput})...`;
          
          setTimeout(() => {
            formStatus.className = "form-status-msg success";
            formStatus.textContent = `> PIPELINE ACTIVE // MESSAGE EXECUTION COMPLETED. THANK YOU, ${nameInput.toUpperCase()}!`;
            
            // Clear inputs
            contactForm.reset();
          }, 1200);
        }, 1000);
      }, 800);
    });
  }
});