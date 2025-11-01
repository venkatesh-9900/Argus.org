// =========================
// 🔹 Mobile Menu Toggle
// =========================
function toggleMobileMenu() {
  const menu = document.getElementById("mobileMenu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}

// =========================
// 🔹 Ask Argus (Demo Placeholder)
// =========================
function askArgus() {
  alert("Ask Argus clicked — connect this to your AI backend later!");
}

// =========================
// 🔹 Dropdown Navigation Logic
// =========================
document.querySelectorAll(".dropdown-toggle").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const parent = btn.closest(".nav-item");
    const isActive = parent.classList.contains("active");

    document.querySelectorAll(".nav-item.active").forEach((item) =>
      item.classList.remove("active")
    );

    if (!isActive) parent.classList.add("active");
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav-item")) {
    document
      .querySelectorAll(".nav-item.active")
      .forEach((item) => item.classList.remove("active"));
  }
});

// =========================
// 🔹 Tag Dropdown Controls
// =========================
const tags = document.querySelectorAll(".tag");
const dropdowns = document.querySelectorAll(".dropdown-container");
const closeButtons = document.querySelectorAll(".close-btn");

tags.forEach((tag) => {
  tag.addEventListener("click", () => {
    const targetId = tag.dataset.dropdown + "-dropdown";
    const target = document.getElementById(targetId);

    dropdowns.forEach((drop) => drop.classList.remove("active"));
    target.classList.add("active");
  });
});

closeButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.target.closest(".dropdown-container").classList.remove("active");
  });
});

// =========================
// 🔹 Input Placeholder Typing Animation
// =========================
window.addEventListener("DOMContentLoaded", () => {
  const userInput = document.getElementById("userInput");
  if (!userInput) return;

  const examples = [
    "Draft a privacy policy for Argus Intelligence.",
    "Summarize a 40-page research report.",
    "Explain neural networks in simple terms.",
    "Generate a JavaScript function for UPI payments.",
    "Create a marketing strategy for an AI startup.",
    "Write a professional email to a client.",
    "Translate this paragraph into Spanish.",
    "Debug my Python function for better performance.",
    "Design a scalable database schema for analytics.",
    "Help me prepare for an AI interview question."
  ];

  let charIndex = 0;
  let phraseIndex = 0;
  let deleting = false;
  let animationRunning = true;

  function typeLoop() {
    if (!animationRunning) return;

    const current = examples[phraseIndex];

    if (!deleting && charIndex < current.length) {
      userInput.placeholder = current.substring(0, charIndex + 1);
      charIndex++;
      setTimeout(typeLoop, 60);
    } else if (deleting && charIndex > 0) {
      userInput.placeholder = current.substring(0, charIndex - 1);
      charIndex--;
      setTimeout(typeLoop, 35);
    } else {
      if (!deleting) {
        deleting = true;
        setTimeout(typeLoop, 1500);
      } else {
        deleting = false;
        charIndex = 0;
        phraseIndex = (phraseIndex + 1) % examples.length;
        setTimeout(typeLoop, 400);
      }
    }
  }

  // Pause animation when typing manually
  userInput.addEventListener("focus", () => (animationRunning = false));
  userInput.addEventListener("blur", () => {
    if (!animationRunning) {
      animationRunning = true;
      typeLoop();
    }
  });

  typeLoop(); // Start typing effect
});
// =========================
// 🔹 Wire/Dot Canvas Animation
// =========================
window.addEventListener("load", () => {
  const canvas = document.getElementById("dotCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let dots = [];
  const cols = 25;
  const rows = 18;
  const spacing = 20;
  const amplitude = 10;
  const speed = 0.03;

  function initDots() {
    dots = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        dots.push({
          x: x * spacing + 100,
          y: y * spacing + 100,
          baseY: y * spacing + 100,
          offset: Math.random() * 100,
        });
      }
    }
  }

  function drawDots(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();

    dots.forEach((dot) => {
      const wave = Math.sin(time * speed + dot.offset) * amplitude;
      const y = dot.baseY + wave;
      ctx.moveTo(dot.x, y);
      ctx.arc(dot.x, y, 2, 0, Math.PI * 2);
    });

    ctx.fill();

    // connect dots for wire look
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 0.5;
    for (let y = 0; y < rows; y++) {
      ctx.beginPath();
      for (let x = 0; x < cols; x++) {
        const index = y * cols + x;
        const dot = dots[index];
        const wave = Math.sin(time * speed + dot.offset) * amplitude;
        const posY = dot.baseY + wave;
        if (x === 0) ctx.moveTo(dot.x, posY);
        else ctx.lineTo(dot.x, posY);
      }
      ctx.stroke();
    }

    requestAnimationFrame(drawDots);
  }

  canvas.width = 600;
  canvas.height = 400;
  initDots();
  requestAnimationFrame(drawDots);
});

// =========================
// 🔹 Creative Art Animation (Neural Flow)
// =========================
// =========================
// 🔹 Neural Light Grid Canvas Animation
// =========================
window.addEventListener("load", () => {
  const canvas = document.getElementById("neuralCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let w, h, t = 0;
  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  window.addEventListener("resize", resize);
  resize();

  function draw() {
    t += 0.005;
    ctx.clearRect(0, 0, w, h);

    const gridSize = 40;
    const waveAmplitude = 90;
    const color1 = [255, 120, 80]; // accent orange
    const color2 = [255, 255, 255]; // white
    const mix = (a, b, f) => a + (b - a) * f;

    for (let y = 0; y < h; y += gridSize) {
      for (let x = 0; x < w; x += gridSize) {
        const wave = Math.sin((x + t * 300) / 120) + Math.cos((y + t * 300) / 120);
        const dist = Math.sqrt((x - w / 2) ** 2 + (y - h / 2) ** 2);
        const intensity = Math.sin(dist / 80 - t * 8) * 0.5 + 0.5;

        const r = mix(color1[0], color2[0], intensity);
        const g = mix(color1[1], color2[1], intensity);
        const b = mix(color1[2], color2[2], intensity);

        const brightness = 0.5 + 0.5 * wave;
        ctx.fillStyle = `rgba(${r},${g},${b},${brightness * 0.2})`;

        const offsetY = Math.sin(t * 2 + x / 100) * waveAmplitude * 0.05;
        const offsetX = Math.cos(t * 2 + y / 100) * waveAmplitude * 0.05;

        ctx.beginPath();
        ctx.arc(x + offsetX, y + offsetY, 2 + intensity * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
});
// =========================
// 🔹 Explore Tabs Control
// =========================
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const target = tab.dataset.tab;
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    document.getElementById(target).classList.add("active");
  });
});
// Simple animation on scroll
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".animate-on-scroll");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-visible");
        observer.unobserve(entry.target); // run once
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
});
// Fade in thinking section on scroll
const thinkingSection = document.querySelector('.thinking-section');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      thinkingSection.classList.add('visible');
    }
  });
}, { threshold: 0.3 });

observer.observe(thinkingSection);

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".problem-container");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        section.classList.add("visible");
      }
    });
  }, { threshold: 0.3 });
  observer.observe(section);
});
// intersection-float.js
(function(){
  const cloud = document.querySelector('.real-cloud');
  if (!cloud) return;

  // Respect user preference for reduced motion
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  // When cloud is >=40% visible, add 'floating' class to trigger CSS animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cloud.classList.add('floating');
      } else {
        cloud.classList.remove('floating');
      }
    });
  }, { threshold: 0.4 });

  observer.observe(cloud);

  // Optional: restart animation on page focus (useful if animations paused)
  window.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && cloud.classList.contains('floating')) {
      // trigger reflow to restart CSS animation
      cloud.style.animation = 'none';
      // small timeout to re-enable
      setTimeout(() => cloud.style.animation = '', 20);
    }
  });
})();
// model-section-animations.js
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".model-card");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.3 });

  cards.forEach((card) => observer.observe(card));
});
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".model-card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );
  cards.forEach((card) => observer.observe(card));
});
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".model-card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.2 }
  );
  cards.forEach((card) => observer.observe(card));
});
// === Signup Button Click ===
document.addEventListener("DOMContentLoaded", () => {
  const signupBtn = document.getElementById("signupBtn");
  if (signupBtn) {
    signupBtn.addEventListener("click", () => {
      window.location.href = "public/templates/signup.html";
    });
  }
});
document.querySelectorAll(".footer a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetUrl = link.getAttribute("href");

    document.body.classList.add("fade-out");
    setTimeout(() => {
      window.location.href = targetUrl;
    }, 300); // delay matches CSS fade duration
  });
});
