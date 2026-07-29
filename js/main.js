/* 
=========================================
CAREPLUS HOSPITAL - CORE JAVASCRIPT
=========================================
*/

document.addEventListener("DOMContentLoaded", function() {
  
  // 1. PAGE LOADER
  const loader = document.getElementById("page-loader");
  if (loader) {
    window.addEventListener("load", function() {
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.style.display = "none";
      }, 500);
    });
    // Fallback in case load event takes too long
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.style.display = "none";
      }, 500);
    }, 1500);
  }

  // 2. STICKY NAVIGATION
  const navbar = document.querySelector(".navbar-custom");
  if (navbar) {
    window.addEventListener("scroll", function() {
      if (window.scrollY > 50) {
        navbar.classList.add("navbar-scrolled");
      } else {
        navbar.classList.remove("navbar-scrolled");
      }
    });
  }

  // 3. DARK MODE TOGGLE
  const themeToggleBtns = document.querySelectorAll(".theme-toggle-btn");
  const currentTheme = localStorage.getItem("cp_theme") || "light";

  if (currentTheme === "dark") {
    document.body.classList.add("dark-theme");
    updateThemeToggleIcons("dark");
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener("click", function() {
      document.body.classList.toggle("dark-theme");
      let theme = "light";
      if (document.body.classList.contains("dark-theme")) {
        theme = "dark";
      }
      localStorage.setItem("cp_theme", theme);
      updateThemeToggleIcons(theme);
    });
  });

  function updateThemeToggleIcons(theme) {
    themeToggleBtns.forEach(btn => {
      const icon = btn.querySelector("i");
      if (icon) {
        if (theme === "dark") {
          icon.className = "fas fa-sun";
        } else {
          icon.className = "fas fa-moon";
        }
      }
    });
  }

  // 4. ANIMATED COUNTERS
  const counterSection = document.querySelector(".stats-section");
  const counters = document.querySelectorAll(".stat-number");
  
  if (counterSection && counters.length > 0) {
    let countTriggered = false;

    const startCounters = () => {
      counters.forEach(counter => {
        const updateCount = () => {
          const target = +counter.getAttribute("data-target");
          const count = +counter.innerText.replace("+", "").replace(",", "");
          
          // Determine increment rate based on target size
          const speed = target > 1000 ? 50 : 200;
          const inc = target / speed;

          if (count < target) {
            const nextVal = Math.ceil(count + inc);
            counter.innerText = (nextVal >= target ? target : nextVal) + (counter.getAttribute("data-suffix") || "+");
            setTimeout(updateCount, 15);
          } else {
            counter.innerText = target + (counter.getAttribute("data-suffix") || "+");
          }
        };
        updateCount();
      });
    };

    // Use Intersection Observer for triggers
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countTriggered) {
          countTriggered = true;
          startCounters();
        }
      });
    }, { threshold: 0.5 });

    observer.observe(counterSection);
  }

  // 5. TESTIMONIAL CAROUSEL
  const slides = document.querySelectorAll(".testimonial-slide");
  const dotsContainer = document.querySelector(".carousel-dots");
  
  if (slides.length > 0 && dotsContainer) {
    let currentSlide = 0;
    let carouselInterval;

    // Create dots dynamically
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.classList.add("carousel-dot");
      if (idx === 0) dot.classList.add("active");
      dot.addEventListener("click", () => {
        goToSlide(idx);
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".carousel-dot");

    function goToSlide(n) {
      slides[currentSlide].classList.remove("active");
      dots[currentSlide].classList.remove("active");
      currentSlide = (n + slides.length) % slides.length;
      slides[currentSlide].classList.add("active");
      dots[currentSlide].classList.add("active");
    }

    function startAutoplay() {
      carouselInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, 5000);
    }

    function resetAutoplay() {
      clearInterval(carouselInterval);
      startAutoplay();
    }

    // Initialize slide and autoplay
    slides[0].classList.add("active");
    startAutoplay();
  }

  // 6. FAQ ACCORDION
  const faqHeaders = document.querySelectorAll(".faq-header");
  faqHeaders.forEach(header => {
    header.addEventListener("click", function() {
      const parent = this.parentElement;
      const isOpen = parent.classList.contains("active");
      
      // Close other FAQs
      document.querySelectorAll(".faq-item").forEach(item => {
        item.classList.remove("active");
      });

      if (!isOpen) {
        parent.classList.add("active");
      }
    });
  });

  // 7. BACK TO TOP BUTTON
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    window.addEventListener("scroll", function() {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add("active");
      } else {
        backToTopBtn.classList.remove("active");
      }
    });

    backToTopBtn.addEventListener("click", function() {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // 8. LIVE CHAT WIDGET
  const chatBtn = document.getElementById("chat-btn");
  const chatWindow = document.getElementById("chat-window");
  const chatClose = document.getElementById("chat-close");
  const chatInput = document.getElementById("chat-input");
  const chatSendBtn = document.getElementById("chat-send-btn");
  const chatMessages = document.getElementById("chat-messages");

  if (chatBtn && chatWindow) {
    chatBtn.addEventListener("click", function() {
      chatWindow.classList.toggle("active");
      // Scroll to bottom of chat if opening
      if (chatWindow.classList.contains("active")) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
        chatInput.focus();
      }
    });

    if (chatClose) {
      chatClose.addEventListener("click", function() {
        chatWindow.classList.remove("active");
      });
    }

    const sendChatMessage = () => {
      const text = chatInput.value.trim();
      if (!text) return;

      // Add user message
      const userMsgDiv = document.createElement("div");
      userMsgDiv.className = "chat-msg chat-msg-sent";
      userMsgDiv.innerText = text;
      chatMessages.appendChild(userMsgDiv);

      chatInput.value = "";
      chatMessages.scrollTop = chatMessages.scrollHeight;

      // Simulate doctor agent responses
      setTimeout(() => {
        const botMsgDiv = document.createElement("div");
        botMsgDiv.className = "chat-msg chat-msg-received";
        botMsgDiv.innerText = getBotResponse(text);
        chatMessages.appendChild(botMsgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 1000);
    };

    if (chatSendBtn) {
      chatSendBtn.addEventListener("click", sendChatMessage);
    }
    
    if (chatInput) {
      chatInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") sendChatMessage();
      });
    }

    function getBotResponse(input) {
      const query = input.toLowerCase();
      if (query.includes("book") || query.includes("appointment") || query.includes("schedule")) {
        return "You can book an appointment easily by going to our Booking page! Or select a doctor on the Doctors page.";
      }
      if (query.includes("hour") || query.includes("time") || query.includes("open")) {
        return "Our general hours are Mon-Fri 8:00 AM - 8:00 PM, and Saturday 9:00 AM - 6:00 PM. Emergency services are available 24/7.";
      }
      if (query.includes("doctor") || query.includes("specialist")) {
        return "We have experts in Cardiology, Neurology, Orthopedics, Pediatrics, Dermatology, Dentistry, and more. Visit our Doctors page to search them!";
      }
      if (query.includes("emergency") || query.includes("accident") || query.includes("critical")) {
        return "For immediate assistance, please call our 24/7 Emergency Line directly: +1 (800) 555-0199.";
      }
      if (query.includes("hello") || query.includes("hi") || query.includes("hey")) {
        return "Hello! How can I assist you with your health services today?";
      }
      return "Thank you for contacting CarePlus Support. A receptionist will connect with you shortly. For immediate help, call +1 (800) 555-0199.";
    }
  }

  // 9. DYNAMIC RIPPLE ANIMATION ON BUTTONS
  const rippleButtons = document.querySelectorAll(".btn-ripple");
  rippleButtons.forEach(btn => {
    btn.addEventListener("click", function(e) {
      let x = e.clientX - e.target.getBoundingClientRect().left;
      let y = e.clientY - e.target.getBoundingClientRect().top;
      
      let ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = x + "px";
      ripple.style.top = y + "px";
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // 10. AUTH SESSION RENDER IN HEADER
  const navSessionArea = document.getElementById("nav-session-area");
  if (navSessionArea && window.CarePlusDB) {
    const session = window.CarePlusDB.getCurrentSession();
    if (session) {
      let dashboardLink = "login.html";
      if (session.role === "admin") {
        dashboardLink = "admin_dashboard.html";
      }
      navSessionArea.innerHTML = `
        <span class="text-muted me-3 d-none d-lg-inline-block">Hello, <strong>${session.name}</strong></span>
        <a href="${dashboardLink}" class="nav-item-login px-3 py-1 me-2"><i class="fas fa-user-circle"></i> Dashboard</a>
        <a href="#" id="nav-logout-btn" class="text-danger small"><i class="fas fa-sign-out-alt"></i></a>
      `;
      
      const logoutBtn = document.getElementById("nav-logout-btn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", function(e) {
          e.preventDefault();
          window.CarePlusDB.logout();
          window.location.reload();
        });
      }
    }
  }

});
