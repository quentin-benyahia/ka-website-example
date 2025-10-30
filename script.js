// Kaus-Australis Interactive Features

document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", function () {
      mobileMenu.classList.toggle("hidden");

      // Animate menu icon
      const icon = mobileMenuBtn.querySelector("i");
      if (mobileMenu.classList.contains("hidden")) {
        icon.className = "fas fa-bars";
      } else {
        icon.className = "fas fa-times";
      }
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Navbar background on scroll
  const navbar = document.querySelector("nav");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("bg-black/90");
      navbar.classList.remove("bg-black/80");
    } else {
      navbar.classList.add("bg-black/80");
      navbar.classList.remove("bg-black/90");
    }
  });

  // Add scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("text-reveal");
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document
    .querySelectorAll(".activity-card, .btn-primary, .btn-secondary")
    .forEach((el) => {
      observer.observe(el);
    });

  // Parallax effect for hero section
  window.addEventListener("scroll", function () {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector(".stars-bg");
    if (parallax) {
      const speed = scrolled * 0.5;
      parallax.style.transform = `translateY(${speed}px)`;
    }
  });

  // Add hover effects to activity cards
  document.querySelectorAll(".activity-card").forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.classList.add("glow");
    });

    card.addEventListener("mouseleave", function () {
      this.classList.remove("glow");
    });
  });

  // Typing effect for hero title (optional enhancement)
  function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = "";

    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }

    type();
  }

  // Random star twinkling effect
  function createTwinkleStars() {
    const starsContainer = document.querySelector(".stars-bg");
    if (!starsContainer) return;

    for (let i = 0; i < 20; i++) {
      const star = document.createElement("div");
      star.className = "absolute w-1 h-1 bg-white rounded-full opacity-70";
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";
      star.style.animationDelay = Math.random() * 3 + "s";
      star.style.animation = "twinkle 3s linear infinite";
      starsContainer.appendChild(star);
    }
  }

  // Add twinkle animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes twinkle {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.2); }
        }
    `;
  document.head.appendChild(style);

  createTwinkleStars();

  // Loading animation when changing pages
  function addPageTransition() {
    document.querySelectorAll('a[href$=".html"]').forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        document.body.style.opacity = "0.8";
        document.body.style.transition = "opacity 0.3s ease";

        setTimeout(() => {
          window.location.href = this.href;
        }, 300);
      });
    });
  }

  addPageTransition();

  // Enhanced constellation drawing with beautiful connections
  function drawConstellation() {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "1";
    canvas.style.opacity = "0.8";

    const stars = [];
    const connections = [];

    // Create stars with different sizes and brightness
    for (let i = 0; i < 80; i++) {
      const star = {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2.5 + 0.5,
        alpha: Math.random() * 0.6 + 0.2,
        originalAlpha: Math.random() * 0.6 + 0.2,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        color:
          Math.random() > 0.8
            ? "blue"
            : Math.random() > 0.6
            ? "purple"
            : "white",
      };
      star.originalAlpha = star.alpha;
      stars.push(star);
    }

    // Pre-calculate connections to avoid recalculating every frame
    function calculateConnections() {
      connections.length = 0;
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 180 && Math.random() > 0.7) {
            // More selective connections
            connections.push({
              star1: stars[i],
              star2: stars[j],
              distance: distance,
              alpha: Math.max(0, 1 - distance / 180) * 0.4,
              originalAlpha: Math.max(0, 1 - distance / 180) * 0.4,
              shimmer: Math.random() * Math.PI * 2,
            });
          }
        }
      }
    }

    calculateConnections();

    let time = 0;
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.02;

      // Draw constellation connections with gradients and shimmer
      connections.forEach((connection) => {
        const gradient = ctx.createLinearGradient(
          connection.star1.x,
          connection.star1.y,
          connection.star2.x,
          connection.star2.y
        );

        // Dynamic shimmer effect
        const shimmerIntensity =
          (Math.sin(time * 2 + connection.shimmer) + 1) * 0.5;
        const baseAlpha =
          connection.originalAlpha * (0.3 + shimmerIntensity * 0.7);

        // Color based on nearby stars
        const color1 = getStarColor(connection.star1);
        const color2 = getStarColor(connection.star2);

        gradient.addColorStop(0, `rgba(${color1}, ${baseAlpha})`);
        gradient.addColorStop(0.5, `rgba(139, 92, 246, ${baseAlpha * 1.2})`); // Purple middle
        gradient.addColorStop(1, `rgba(${color2}, ${baseAlpha})`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1 + shimmerIntensity * 0.5;
        ctx.lineCap = "round";

        ctx.beginPath();
        ctx.moveTo(connection.star1.x, connection.star1.y);
        ctx.lineTo(connection.star2.x, connection.star2.y);
        ctx.stroke();
      });

      // Draw enhanced stars
      stars.forEach((star) => {
        // Organic twinkling
        star.alpha =
          star.originalAlpha + Math.sin(time * star.twinkleSpeed * 10) * 0.3;
        star.alpha = Math.max(0.1, Math.min(1, star.alpha));

        // Outer glow
        const glowRadius = star.radius * 3;
        const gradient = ctx.createRadialGradient(
          star.x,
          star.y,
          0,
          star.x,
          star.y,
          glowRadius
        );

        const starColor = getStarColor(star);
        gradient.addColorStop(0, `rgba(${starColor}, ${star.alpha})`);
        gradient.addColorStop(0.4, `rgba(${starColor}, ${star.alpha * 0.3})`);
        gradient.addColorStop(1, `rgba(${starColor}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(star.x, star.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Core star
        ctx.fillStyle = `rgba(${starColor}, ${star.alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    function getStarColor(star) {
      switch (star.color) {
        case "blue":
          return "173, 216, 230"; // Light blue
        case "purple":
          return "147, 112, 219"; // Medium purple
        default:
          return "255, 255, 255"; // White
      }
    }

    document.body.appendChild(canvas);
    animate();

    // Resize handler with connection recalculation
    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // Reposition stars proportionally
      stars.forEach((star) => {
        star.x = (star.x / (canvas.width || 1)) * window.innerWidth;
        star.y = (star.y / (canvas.height || 1)) * window.innerHeight;
      });

      calculateConnections();
    });
  }

  // Only add constellation on larger screens
  if (window.innerWidth > 768) {
    drawConstellation();
  }

  // Add keyboard navigation
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !mobileMenu.classList.contains("hidden")) {
      mobileMenu.classList.add("hidden");
      mobileMenuBtn.querySelector("i").className = "fas fa-bars";
    }
  });

  // Performance optimization: lazy load images when they exist
  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove("lazy");
          imageObserver.unobserve(img);
        }
      });
    });

    document.querySelectorAll("img[data-src]").forEach((img) => {
      imageObserver.observe(img);
    });
  }

  console.log("🌟 Kaus-Australis interactive features loaded!");
});
