// Wave Animation Canvas
function initWaves() {
  const canvas = document.getElementById('wave-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = 300;
  
  let waves = [];
  const waveCount = 3;
  
  class Wave {
    constructor(y, amplitude, frequency, speed, color) {
      this.y = y;
      this.amplitude = amplitude;
      this.frequency = frequency;
      this.speed = speed;
      this.color = color;
      this.offset = 0;
    }
    
    update() {
      this.offset += this.speed;
    }
    
    draw() {
      ctx.beginPath();
      ctx.moveTo(0, canvas.height);
      
      for (let x = 0; x < canvas.width; x++) {
        const y = this.y + Math.sin((x * this.frequency) + this.offset) * this.amplitude;
        ctx.lineTo(x, y);
      }
      
      ctx.lineTo(canvas.width, canvas.height);
      ctx.closePath();
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }
  
  const isDark = document.body.classList.contains('dark-mode');
  waves.push(new Wave(200, 30, 0.01, 0.03, isDark ? 'rgba(102, 126, 234, 0.15)' : 'rgba(0, 102, 255, 0.15)'));
  waves.push(new Wave(180, 25, 0.015, 0.02, isDark ? 'rgba(118, 75, 162, 0.12)' : 'rgba(124, 58, 237, 0.12)'));
  waves.push(new Wave(160, 20, 0.02, 0.015, isDark ? 'rgba(236, 72, 153, 0.1)' : 'rgba(236, 72, 153, 0.1)'));
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    waves.forEach(wave => {
      wave.update();
      wave.draw();
    });
    requestAnimationFrame(animate);
  }
  
  animate();
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
  });
}

// Canvas Particle System
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
  });
  
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.baseX = this.x;
      this.baseY = this.y;
      this.density = (Math.random() * 30) + 1;
      this.speedX = Math.random() * 0.5 - 0.25;
      this.speedY = Math.random() * 0.5 - 0.25;
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
      if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
      
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < mouse.radius) {
        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        let force = (mouse.radius - distance) / mouse.radius;
        let directionX = forceDirectionX * force * this.density;
        let directionY = forceDirectionY * force * this.density;
        this.x -= directionX;
        this.y -= directionY;
      }
    }
    
    draw() {
      const isDark = document.body.classList.contains('dark-mode');
      ctx.fillStyle = isDark ? 'rgba(147, 197, 253, 0.8)' : 'rgba(37, 99, 235, 0.6)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
    }
  }
  
  function init() {
    particles = [];
    let numberOfParticles = (canvas.width * canvas.height) / 9000;
    for (let i = 0; i < numberOfParticles; i++) {
      particles.push(new Particle());
    }
  }
  init();
  
  function connect() {
    const isDark = document.body.classList.contains('dark-mode');
    for (let a = 0; a < particles.length; a++) {
      for (let b = a; b < particles.length; b++) {
        let distance = ((particles[a].x - particles[b].x) * (particles[a].x - particles[b].x)) +
                      ((particles[a].y - particles[b].y) * (particles[a].y - particles[b].y));
        
        if (distance < (canvas.width / 7) * (canvas.height / 7)) {
          let opacityValue = 1 - (distance / 20000);
          ctx.strokeStyle = isDark ? `rgba(147, 197, 253, ${opacityValue})` : `rgba(37, 99, 235, ${opacityValue})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    connect();
    requestAnimationFrame(animate);
  }
  
  animate();
  window.addEventListener('resize', init);
}

// All DOM interactions after DOMContentLoaded, with guards for missing elements
document.addEventListener('DOMContentLoaded', () => {
  // Initialize particles
  initParticles();
  
  // Initialize waves
  initWaves();
  
  // Create morphing background
  createMorphingBackground();
  
  // Create parallax effect
  createParallaxEffect();
  
  // Create loading bar
  createLoadingBar();
  
  // Mouse follower - DISABLED
  // createMouseFollower();
  
  // Initialize scroll reveal animations
  // initScrollReveal(); // Disabled - causing elements to disappear
  
  // Initialize typing effect
  initTypingEffect();
  
  // Add glow effects to buttons
  addGlowEffects();
  
  // Initialize hero stats counter animation
  initStatsCounter();
  
  // Initialize hero animations
  initHeroAnimations();
  
  // Mobil Menü
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => menu.classList.toggle("active"));
  }

  // WhatsApp Butonlari
  document.querySelectorAll(".card button").forEach(btn => {
    btn.addEventListener("click", () => {
      const hizmetEl = btn.parentElement && btn.parentElement.querySelector("h3");
      let hizmet = hizmetEl ? hizmetEl.textContent : 'hizmet';
      // Emojileri ve ozel karakterleri kaldir
      hizmet = hizmet.replace(/[\u{1F300}-\u{1F9FF}]/gu, '').trim(); // Emojileri kaldir
      hizmet = hizmet.replace(/^[^a-zA-Z]+/, '').trim(); // Baslangictaki ozel karakterleri kaldir
      // Turkce karakterleri duzeltelim
      hizmet = hizmet.replace(/ç/g, 'c').replace(/Ç/g, 'C')
                     .replace(/ğ/g, 'g').replace(/Ğ/g, 'G')
                     .replace(/ı/g, 'i').replace(/İ/g, 'I')
                     .replace(/ö/g, 'o').replace(/Ö/g, 'O')
                     .replace(/ş/g, 's').replace(/Ş/g, 'S')
                     .replace(/ü/g, 'u').replace(/Ü/g, 'U');
      const mesaj = `Merhaba, ${hizmet} hizmeti icin fiyat teklifi almak istiyorum.`;
      const url = `https://wa.me/905394193117?text=${encodeURIComponent(mesaj)}`;
      window.open(url, "_blank");
    });
  });

  // Yorumlar localStorage’a kaydediliyor
  const yorumFormu = document.getElementById("yorumFormu");
  const yorumListesi = document.getElementById("yorumListesi");

  function yorumlariYukle() {
    if (!yorumListesi) return;
    const kayitliYorumlar = JSON.parse(localStorage.getItem("yorumlar")) || [];
    
    // Var olan yorumları koruyalım
    const mevcutYorumlar = yorumListesi.innerHTML;
    
    // Yeni yorumları ekleyelim
    kayitliYorumlar.forEach(({ isim, yorum }) => {
      const div = document.createElement("div");
      div.classList.add("yorum");
      div.innerHTML = `
        <div class="stars">⭐⭐⭐⭐⭐</div>
        <p>"${yorum}"</p>
        <h4>— ${isim}</h4>
      `;
      yorumListesi.appendChild(div);
    });
  }

  if (yorumFormu) {
    yorumFormu.addEventListener("submit", e => {
      e.preventDefault();
      const isim = document.getElementById("isim").value;
      const yorum = document.getElementById("yorum").value;

      // Validate input
      if (!isim.trim() || !yorum.trim()) {
        alert("Lütfen tüm alanları doldurun!");
        return;
      }

      const kayitliYorumlar = JSON.parse(localStorage.getItem("yorumlar")) || [];
      kayitliYorumlar.push({ isim, yorum });
      localStorage.setItem("yorumlar", JSON.stringify(kayitliYorumlar));

      yorumlariYukle();
      yorumFormu.reset();
      alert("Değerli yorumunuz için teşekkür ederiz! 🎉");
      
      // Add animation to new comment
      const newComment = yorumListesi.lastElementChild;
      if (newComment) {
        newComment.style.animation = "bounceIn 0.5s ease-out";
      }
    });
  }

  yorumlariYukle();

  // Mail formu örnek (sadece front-end simülasyon)
  const mailForm = document.getElementById("mailForm");
  if (mailForm) {
    mailForm.addEventListener("submit", e => {
      e.preventDefault();
      const email = document.getElementById("email").value;
      const mesaj = document.getElementById("mesaj").value;
      
      // Validate input
      if (!email.trim() || !mesaj.trim()) {
        alert("Lütfen tüm alanları doldurun!");
        return;
      }
      
      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Lütfen geçerli bir e-posta adresi girin!");
        return;
      }
      
      alert("Mesajınız başarıyla iletildi! 📧 En kısa sürede size dönüş yapacağız.");
      mailForm.reset();
      
      // Add success animation
      mailForm.style.animation = "bounce 0.5s ease";
      setTimeout(() => {
        mailForm.style.animation = "";
      }, 500);
    });
  }

  // Karanlık / Aydınlık Mod
  const themeSwitch = document.querySelector(".switch");
  if (themeSwitch) {
    // Tercihi localStorage'dan al
    const darkMode = localStorage.getItem("darkMode") === "true";
    document.body.classList.toggle("dark-mode", darkMode);

    themeSwitch.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      // Tercihi localStorage'a kaydet
      localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
      
      // Add animation to theme switch
      themeSwitch.style.animation = "spin 0.5s ease";
      setTimeout(() => {
        themeSwitch.style.animation = "";
      }, 500);
    });
  }

  // Simple entrance animation for .card elements using IntersectionObserver
  const cards = document.querySelectorAll('.card');
  if ('IntersectionObserver' in window && cards.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    cards.forEach(c => { obs.observe(c); });
  } else {
    // fallback: make cards visible
    cards.forEach(c => c.classList.add('visible'));
  }
  
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
        
        // Add animation to target element
        targetElement.style.animation = "pulse 0.5s ease";
        setTimeout(() => {
          targetElement.style.animation = "";
        }, 500);
        
        // Close mobile menu if open
        if (menu && menu.classList.contains('active')) {
          menu.classList.remove('active');
        }
      }
    });
  });
  
  // Add hover effect to service cards
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
  
  // Add ripple effect to buttons
  document.querySelectorAll('button, .btn').forEach(button => {
    button.addEventListener('click', function(e) {
      createRipple(e, this);
    });
  });
  
  // Don't add gradient text to all headers - causes readability issues
  // document.querySelectorAll('h1, h2, h3').forEach(header => {
  //   if (!header.classList.contains('gradient-text')) {
  //     header.classList.add('gradient-text');
  //   }
  // });
});

// Create morphing background animation
function createMorphingBackground() {
  const morphingContainer = document.createElement('div');
  morphingContainer.className = 'morphing-bg';
  document.body.appendChild(morphingContainer);
  
  // Create 3 morphing shapes
  for (let i = 0; i < 3; i++) {
    const shape = document.createElement('div');
    shape.className = 'morphing-shape';
    morphingContainer.appendChild(shape);
  }
}

// Create parallax effect
function createParallaxEffect() {
  const parallaxContainer = document.createElement('div');
  parallaxContainer.className = 'parallax-layer parallax-layer-1';
  document.body.appendChild(parallaxContainer);
  
  const parallaxContainer2 = document.createElement('div');
  parallaxContainer2.className = 'parallax-layer parallax-layer-2';
  document.body.appendChild(parallaxContainer2);
}

// Create loading bar
function createLoadingBar() {
  const loadingBar = document.createElement('div');
  loadingBar.className = 'loading-bar';
  document.body.appendChild(loadingBar);
  
  // Remove loading bar after page load
  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingBar.style.opacity = '0';
      setTimeout(() => {
        loadingBar.remove();
      }, 500);
    }, 500);
  });
}

// Create ripple effect
function createRipple(event, element) {
  const ripple = document.createElement('span');
  ripple.classList.add('ripple');
  
  const rect = element.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;
  
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  
  element.appendChild(ripple);
  
  setTimeout(() => {
    ripple.remove();
  }, 600);
}

// Create mouse follower
function createMouseFollower() {
  const follower = document.createElement('div');
  follower.className = 'mouse-follower';
  document.body.appendChild(follower);
  
  let mouseX = 0;
  let mouseY = 0;
  let followerX = 0;
  let followerY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  function animate() {
    const speed = 0.1;
    followerX += (mouseX - followerX) * speed;
    followerY += (mouseY - followerY) * speed;
    
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    
    requestAnimationFrame(animate);
  }
  
  animate();
  
  // Make follower bigger on hover over interactive elements
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      follower.style.width = '40px';
      follower.style.height = '40px';
    });
    el.addEventListener('mouseleave', () => {
      follower.style.width = '20px';
      follower.style.height = '20px';
    });
  });
}

// Initialize scroll reveal animations
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });
  
  reveals.forEach(reveal => {
    observer.observe(reveal);
  });
  
  // Add reveal classes to elements
  document.querySelectorAll('.card').forEach((card, index) => {
    if (index % 2 === 0) {
      card.classList.add('reveal-left');
    } else {
      card.classList.add('reveal-right');
    }
  });
  
  document.querySelectorAll('.yorum').forEach((yorum, index) => {
    yorum.classList.add('reveal');
  });
  
  document.querySelectorAll('.contact-card').forEach((card) => {
    card.classList.add('reveal');
  });
}

// Initialize typing effect
function initTypingEffect() {
  const slogan = document.querySelector('.slogan');
  if (!slogan) return;
  
  // Don't apply typing effect, just remove the class
  slogan.classList.remove('typing-text');
}

// Add glow effects to buttons
function addGlowEffects() {
  // Disable glow effects as they may cause visibility issues
  // document.querySelectorAll('.btn, .fiyat-btn, .submit-btn').forEach(btn => {
  //   btn.classList.add('glow');
  // });
  
  // Don't add neon effect to headings - it can make text invisible
  // document.querySelectorAll('h1').forEach(h1 => {
  //   h1.classList.add('neon');
  // });
}

// Initialize hero animations
function initHeroAnimations() {
  const heroIcons = document.querySelectorAll('.hero-icon');
  
  // Add random rotation to icons
  heroIcons.forEach(icon => {
    const randomDelay = Math.random() * 5;
    const randomDuration = 10 + Math.random() * 10;
    icon.style.animationDelay = `-${randomDelay}s`;
    icon.style.animationDuration = `${randomDuration}s`;
  });
  
  // Add interactive hover effects to decorative circles
  const circles = document.querySelectorAll('.decoration-circle');
  circles.forEach(circle => {
    circle.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(2)';
      this.style.borderColor = 'rgba(37, 99, 235, 0.6)';
    });
    circle.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
      this.style.borderColor = 'rgba(37, 99, 235, 0.2)';
    });
  });
  
  // Create particles on header
  createHeaderParticles();
}

// Create header particles
function createHeaderParticles() {
  const header = document.querySelector('header');
  if (!header) return;
  
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = '3px';
    particle.style.height = '3px';
    particle.style.borderRadius = '50%';
    particle.style.background = 'rgba(255, 255, 255, 0.5)';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animation = `twinkle ${2 + Math.random() * 3}s infinite`;
    particle.style.animationDelay = `${Math.random() * 2}s`;
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '1';
    header.appendChild(particle);
  }
}

// Add twinkle animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes twinkle {
    0%, 100% { opacity: 0; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.5); }
  }
`;
document.head.appendChild(style);

// Counter Animation for Stats
function animateCounter(element, start, end, duration) {
  let current = start;
  const increment = (end - start) / (duration / 16);
  const timer = setInterval(() => {
    current += increment;
    if (current >= end) {
      element.textContent = Math.ceil(end) + '+';
      clearInterval(timer);
    } else {
      element.textContent = Math.ceil(current);
    }
  }, 16);
}

// Observe stats section and trigger counter animation
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumbers = entry.target.querySelectorAll('.stat-number');
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        animateCounter(stat, 0, target, 2000);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
  statsObserver.observe(statsSection);
}

// Appointment Form
const appointmentForm = document.getElementById('appointmentForm');
if (appointmentForm) {
  appointmentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('apt-name').value;
    const phone = document.getElementById('apt-phone').value;
    const service = document.getElementById('apt-service').value;
    const date = document.getElementById('apt-date').value;
    const time = document.getElementById('apt-time').value;
    const address = document.getElementById('apt-address').value;
    
    const message = `Randevu Talebi:

Ad Soyad: ${name}
Telefon: ${phone}
Hizmet: ${service}
Tarih: ${date}
Saat: ${time}
Adres: ${address}`;
    
    const url = `https://wa.me/905394193117?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    
    appointmentForm.reset();
    alert('Randevu talebiniz WhatsApp üzerinden gönderilecek! 📅');
  });
}

// Price Card Buttons
document.querySelectorAll('.price-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const message = 'Merhaba, fiyat paketleriniz hakkinda bilgi almak istiyorum.';
    const url = `https://wa.me/905394193117?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  });
});

// WhatsApp Floating Button
const whatsappFloat = document.createElement('div');
whatsappFloat.className = 'whatsapp-float';
whatsappFloat.innerHTML = `
  <a href="https://wa.me/905394193117?text=Merhaba,%20hizmetleriniz%20hakkinda%20bilgi%20almak%20istiyorum." target="_blank">
    <svg viewBox="0 0 32 32" width="32" height="32">
      <path fill="currentColor" d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 7.933-2.127c2.42 1.37 5.173 2.127 8.067 2.127 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.467c-2.482 0-4.908-0.646-7.07-1.87l-0.507-0.292-4.713 1.262 1.262-4.669-0.292-0.508c-1.207-2.100-1.847-4.507-1.847-6.928 0-7.51 6.11-13.62 13.62-13.62s13.62 6.11 13.62 13.62c0 7.51-6.11 13.62-13.62 13.62zM21.305 19.26c-0.346-0.174-2.049-1.007-2.366-1.123-0.316-0.117-0.547-0.174-0.776 0.174s-0.892 1.123-1.094 1.347c-0.201 0.227-0.402 0.254-0.748 0.080-0.346-0.174-1.461-0.537-2.785-1.714-1.030-0.917-1.725-2.049-1.927-2.395-0.201-0.346-0.021-0.533 0.152-0.706 0.156-0.154 0.346-0.402 0.518-0.603 0.174-0.201 0.231-0.346 0.346-0.574 0.117-0.227 0.058-0.427-0.028-0.603-0.087-0.174-0.776-1.87-1.063-2.565-0.280-0.672-0.56-0.58-0.776-0.591-0.201-0.010-0.43-0.012-0.662-0.012s-0.603 0.087-0.917 0.427c-0.316 0.346-1.206 1.179-1.206 2.873s1.235 3.333 1.406 3.561c0.174 0.227 2.424 3.803 5.876 5.335 0.821 0.354 1.462 0.566 1.962 0.724 0.662-0.099 2.049-0.835 2.335-1.642 0.288-0.807 0.288-1.501 0.201-1.642-0.086-0.14-0.316-0.227-0.662-0.401z"/>
    </svg>
  </a>
`;
document.body.appendChild(whatsappFloat);

// Emergency Call Button
const emergencyFloat = document.createElement('div');
emergencyFloat.className = 'emergency-float';
emergencyFloat.innerHTML = `
  <a href="https://wa.me/905455653257?text=Acil%20durum%20icin%20yardim%20istiyorum" target="_blank">
    <span class="emergency-icon">🚨</span>
  </a>
`;
document.body.appendChild(emergencyFloat);

// WhatsApp Float CSS
const whatsappStyle = document.createElement('style');
whatsappStyle.textContent = `
  .whatsapp-float {
    position: fixed;
    bottom: 30px;
    right: 30px;
    z-index: 1000;
  }
  
  .whatsapp-float a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 60px;
    height: 60px;
    background: #25D366;
    border-radius: 50%;
    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
    transition: all 0.3s ease;
    animation: pulse 2s infinite;
  }
  
  .whatsapp-float a:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 20px rgba(37, 211, 102, 0.6);
  }
  
  .whatsapp-float svg {
    color: white;
  }
  
  /* Emergency Float Button */
  .emergency-float {
    position: fixed;
    bottom: 105px;
    right: 30px;
    z-index: 1001;
  }
  
  .emergency-float a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 60px;
    height: 60px;
    background: #FF453A;
    border-radius: 50%;
    box-shadow: 0 4px 12px rgba(255, 69, 58, 0.4);
    transition: all 0.3s ease;
    text-decoration: none;
  }
  
  .emergency-float a:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 20px rgba(255, 69, 58, 0.6);
  }
  
  .emergency-float .emergency-icon {
    font-size: 2rem;
  }
  
  @keyframes pulse {
    0%, 100% {
      box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
    }
    50% {
      box-shadow: 0 4px 20px rgba(37, 211, 102, 0.8), 0 0 0 10px rgba(37, 211, 102, 0.1);
    }
  }
  
  @media (max-width: 768px) {
    .whatsapp-float,
    .emergency-float {
      right: 20px;
    }
    
    .whatsapp-float {
      bottom: 20px;
    }
    
    .emergency-float {
      bottom: 95px;
    }
  }
`;
document.head.appendChild(whatsappStyle);

// Blog Modal
const blogContent = {
  blog1: {
    title: "Temel İzolasyonu Neden Önemlidir?",
    content: `
      <h2>Temel İzolasyonu Neden Önemlidir?</h2>
      <p>Binanızın sağlıklı ve uzun ömürlü olması için temel izolasyonu hayati önem taşır. Zemin suyunun ve nem in binanıza zarar vermesini engelleyen temel izolasyonu, yapınızın temelini korur.</p>
      
      <h3>Temel İzolasyonunun Faydaları:</h3>
      <ul>
        <li><strong>Nem Koruması:</strong> Zemin suyunun binanıza sızmasını engeller.</li>
        <li><strong>Uzun Ömürlü:</strong> Binanızın yapısal bütünlüğünü korur.</li>
        <li><strong>Sağlıklı Yaşam:</strong> Nem ve küf oluşumunu önler.</li>
        <li><strong>Enerji Tasarrufu:</strong> İç mekan sıcaklığını dengede tutar.</li>
        <li><strong>Değer Koruma:</strong> Binanızın değerini korur ve artırır.</li>
      </ul>
      
      <h3>Ne Zaman Yapılmalı?</h3>
      <p>Temel izolasyonu, bina inşa edilirken yapılması idealdir. Ancak mevcut binalarda da sonradan uygulanabilir. Uzman ekibimiz ücretsiz keşif ile binanızı inceleyerek en uygun çözümü sunar.</p>
      
      <p><strong>Bize ulaşın ve binanızı koruma altına alın!</strong></p>
    `
  },
  blog2: {
    title: "Boya Yaparken Dikkat Edilmesi Gerekenler",
    content: `
      <h2>Boya Yaparken Dikkat Edilmesi Gerekenler</h2>
      <p>Profesyonel bir boya işinin uzun ömürlü ve görünümü güzel olması için dikkat edilmesi gereken önemli noktalar vardır.</p>
      
      <h3>Hazırlık Aşaması:</h3>
      <ul>
        <li><strong>Yüzey Temizliği:</strong> Duvarların tozdan, kirden ve yağdan arındırılması.</li>
        <li><strong>Çatlak Tamiri:</strong> Tüm çatlakların ve delik lerin onarılması.</li>
        <li><strong>Astar:</strong> Kaliteli astar boyanın kullanılması.</li>
        <li><strong>Zımparalama:</strong> Pürüz süz bir yüzey için düzgün zımparalama.</li>
      </ul>
      
      <h3>Boya Seçimi:</h3>
      <ul>
        <li>Kaliteli ve güvenilir marka tercihi</li>
        <li>Mekana uygun boya tipi seçimi (iç cephe, dış cephe)</li>
        <li>Silinebilir ve yıkanabilir özellikler</li>
        <li>Çevre dostu ve sağlıklı boyalar</li>
      </ul>
      
      <h3>Uygulama:</h3>
      <p>Doğru fırça ve rulo seçimi, uygun hava koşulları ve profesyonel uygulama tekniği ile mükemmel sonuçlar elde edilir.</p>
      
      <p><strong>Uzman ekibimiz, en kaliteli malzemelerle profesyonel boya hizmeti sunar!</strong></p>
    `
  },
  blog3: {
    title: "Bahçe Düzenleme Trendleri 2025",
    content: `
      <h2>Bahçe Düzenleme Trendleri 2025</h2>
      <p>2025 yılında bahçe tasarımında doğallık, sürdürülebilirlik ve minimalizm ön plana çıkıyor.</p>
      
      <h3>Popüler Trendler:</h3>
      <ul>
        <li><strong>Yerli Bitkiler:</strong> Bölgeye özgü, bakımı kolay bitkiler.</li>
        <li><strong>Su Tasarrufu:</strong> Damla sulama sistemleri ve yağmur suyu toplama.</li>
        <li><strong>Yaşanılabilir Alanlar:</strong> Oturma grupları, mangal alanları.</li>
        <li><strong>Akıllı Aydınlatma:</strong> Enerji tasarruflu LED aydınlatma.</li>
        <li><strong>Sebze Bahçesi:</strong> Organik ürün yetiştirme alanları.</li>
        <li><strong>Doğal Malzemeler:</strong> Ahşap, taş, bambu kullanımı.</li>
      </ul>
      
      <h3>Renk Paletleri:</h3>
      <p>Doğal toprak tonları, pastel renkler ve beyaz-yeşil kombinasyonları 2025'in favorileri.</p>
      
      <p><strong>Hayalinizdeki bahçeyi birlikte tasar layalım! Ücretsiz keşif için bize ulaşın.</strong></p>
    `
  }
};

function openBlogModal(blogId) {
  const modal = document.getElementById('blogModal');
  const modalBody = document.getElementById('modalBody');
  
  if (blogContent[blogId]) {
    modalBody.innerHTML = blogContent[blogId].content;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }
}

function closeBlogModal() {
  const modal = document.getElementById('blogModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('blogModal');
  if (event.target === modal) {
    closeBlogModal();
  }
};

// Hero Stats Counter Animation
function initStatsCounter() {
  const statValues = document.querySelectorAll('.stat-value[data-count]');
  
  if (statValues.length === 0) return;
  
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
  };
  
  const animateCount = (element) => {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000; // 2 seconds
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameDuration);
    const increment = target / totalFrames;
    
    let currentCount = 0;
    let frame = 0;
    
    const counter = setInterval(() => {
      frame++;
      currentCount += increment;
      
      if (frame === totalFrames) {
        currentCount = target;
        clearInterval(counter);
      }
      
      element.textContent = Math.floor(currentCount);
    }, frameDuration);
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.target.textContent === '0') {
        animateCount(entry.target);
      }
    });
  }, observerOptions);
  
  statValues.forEach(stat => {
    observer.observe(stat);
  });
}

// Emergency Banner Functions
function closeEmergencyBanner() {
  const banner = document.getElementById('emergencyBanner');
  if (banner) {
    banner.style.display = 'none';
    localStorage.setItem('emergencyBannerClosed', 'true');
  }
}

// Check if banner should be shown
window.addEventListener('DOMContentLoaded', () => {
  const bannerClosed = localStorage.getItem('emergencyBannerClosed');
  const banner = document.getElementById('emergencyBanner');
  
  if (bannerClosed === 'true' && banner) {
    banner.style.display = 'none';
  }
});

// Simple FAQ Accordion with error handling
function initFAQAccordion() {
  try {
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length === 0) {
      console.log('No FAQ items found');
      return;
    }
    
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      const icon = item.querySelector('.faq-icon');
      
      if (!question || !answer) {
        console.log('Missing question or answer element');
        return;
      }
      
      // Ensure answer is initially hidden by CSS class
      item.classList.remove('active');
      
      question.style.cursor = 'pointer';
      
      question.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const isOpen = item.classList.contains('active');
        
        // Close all other items
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherIcon = otherItem.querySelector('.faq-icon');
            if (otherIcon) {
              otherIcon.textContent = '+';
            }
          }
        });
        
        // Toggle current item
        if (isOpen) {
          item.classList.remove('active');
          if (icon) icon.textContent = '+';
        } else {
          item.classList.add('active');
          if (icon) icon.textContent = '−';
        }
      });
    });
  } catch (error) {
    console.error('FAQ Accordion Error:', error);
  }
}

// Initialize FAQ when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFAQAccordion);
} else {
  initFAQAccordion();
}

// Reinitialize FAQ accordion when language changes
document.addEventListener('languageChanged', () => {
  setTimeout(() => {
    initFAQAccordion();
  }, 100);
});

// Appointment Form Functions
function openAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  const trigger = document.querySelector('.appointment-trigger-btn');
  
  if (form && trigger) {
    trigger.style.display = 'none';
    form.style.display = 'block';
    form.style.animation = 'fadeInScale 0.4s ease-out';
    
    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function closeAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  const trigger = document.querySelector('.appointment-trigger-btn');
  
  if (form && trigger) {
    form.style.display = 'none';
    trigger.style.display = 'flex';
    form.reset();
  }
}

// Review Form Functions
function openReviewForm() {
  const form = document.getElementById('yorumFormu');
  const trigger = document.querySelector('.review-trigger-btn');
  
  if (form && trigger) {
    trigger.style.display = 'none';
    form.style.display = 'block';
    form.style.animation = 'fadeInScale 0.4s ease-out';
    
    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function closeReviewForm() {
  const form = document.getElementById('yorumFormu');
  const trigger = document.querySelector('.review-trigger-btn');
  
  if (form && trigger) {
    form.style.display = 'none';
    trigger.style.display = 'flex';
    form.reset();
  }
}

// Language Switching Functionality
const translations = {
  tr: {
    nav_services: "Hizmetler",
    nav_gallery: "Galeri",
    nav_pricing: "Fiyatlar",
    nav_appointment: "Randevu",
    nav_faq: "SSS",
    nav_contact: "İletişim",
    hero_title: "USTA ELLER",
    hero_subtitle_1: "15+ Yıllık Deneyim",
    hero_subtitle_2: "500+ Mutlu Müşteri",
    hero_subtitle_3: "%100 Garanti",
    cta_call: "HEMEN ARA",
    cta_whatsapp: "WHATSAPP",
    cta_appointment: "RANDEVU AL",
    services_title: "Hizmetlerimiz",
    services_description: "Uzman ekiplerimiz ile tüm tadilat ve tamirat işleriniz için profesyonel çözümler sunuyoruz",
    service_1_title: "Temel İzolasyon",
    service_1_desc: "Profesyonel temel izolasyonu ile binanızı nem ve su sızıntılarına karşı koruyun.",
    service_1_feature_1: "Su Yalıtımı",
    service_1_feature_2: "Nem İzolasyonu",
    service_1_feature_3: "Uzun Ömürlü Koruma",
    service_2_title: "Su Tesisatı",
    service_2_desc: "Profesyonel ekip ile her türlü su tesisatı tamir ve yenileme işlemleri.",
    service_2_feature_1: "Acil Müdahale",
    service_2_feature_2: "Modern Ekipman",
    service_2_feature_3: "2 Yıl Garanti",
    service_3_title: "Boya & Tadilat",
    service_3_desc: "Modern ve şık mekanlar için profesyonel boya ve tadilat hizmetleri.",
    service_3_feature_1: "Kaliteli Boya Markaları",
    service_3_feature_2: "Temiz İşçilik",
    service_3_feature_3: "Hızlı Teslim",
    service_4_title: "Peyzaj/Çevre Düzenleme",
    service_4_desc: "Bahçe ve çevre düzenlemesi ile yaşam alanlarınızı güzelleştirin.",
    service_4_feature_1: "Bahçe Tasarımı",
    service_4_feature_2: "Sulama Sistemleri",
    service_4_feature_3: "Bitkilendirme",
    service_5_title: "Yıkım/Enkaz Kaldırma",
    service_5_desc: "Güvenli ve hızlı yıkım işlemleri, enkaz temizliği ve taşıma hizmetleri.",
    service_5_feature_1: "Güvenli Yıkım",
    service_5_feature_2: "Enkaz Temizliği",
    service_5_feature_3: "Hızlı Teslimat",
    service_6_title: "Yangın Bakım",
    service_6_desc: "Profesyonel yangın danışmanlığı, risk analizleri, eğitimler ve tüm yangınla mücadele ekipmanları hizmetleri.",
    service_6_feature_1: "Yangın Danışmanlığı",
    service_6_feature_2: "Yangın Risk Analizleri",
    service_6_feature_3: "Yangın Eğitimleri",
    service_6_feature_4: "Yangın Söndürme Cihazları",
    service_6_feature_5: "Yangın Algılama Sistemleri",
    service_6_feature_6: "Otomatik Söndürme Sistemleri",
    service_7_title: "Elektrik Onarım",
    service_7_desc: "7/24 acil elektrik arıza müdahalesi. Güvenli ve modern elektrik çözümleriyle yaşam alanlarınızı aydınlatıyoruz.",
    service_7_feature_1: "Acil Elektrik Arıza Müdahalesi",
    service_7_feature_2: "Elektrik Tesisatı Kurulum/Yenileme",
    service_7_feature_3: "Pano, Sigorta ve Kaçak Akım Çözümleri",
    service_7_feature_4: "Aydınlatma Projelendirme",
    service_7_feature_5: "LED Dönüşüm",
    service_8_title: "Kamera Kurulumu",
    service_8_desc: "Profesyonel güvenlik kamera sistemleri kurulumu, bakımı ve uzaktan izleme hizmetleri.",
    service_8_feature_1: "IP Kamera Sistemleri",
    service_8_feature_2: "Gece Görüş",
    service_8_feature_3: "Uzaktan İzleme",
    service_9_title: "Kanalizasyon Alt Yapısı",
    service_9_desc: "Kanalizasyon sistemleri kurulumu, bakımı, tıkanıklık açma ve alt yapı yenileme işleri.",
    service_9_feature_1: "Tıkanıklık Açma",
    service_9_feature_2: "Kamera İle İnceleme",
    service_9_feature_3: "Alt Yapı Yenileme",
    service_10_title: "Danışmanlık Hizmeti",
    service_10_desc: "İnşaat ve tadilat projeleriniz için uzman danışmanlık, proje planlama ve maliyet analizi.",
    service_10_feature_1: "Proje Planlama",
    service_10_feature_2: "Maliyet Analizi",
    service_10_feature_3: "Teknik Destek",
    service_11_title: "Çevre Drenajı",
    service_11_desc: "Profesyonel drenaj sistemleri ile su baskınlarına ve nem sorunlarına karşı tam koruma.",
    service_11_feature_1: "Yağmur Suyu Drenajı",
    service_11_feature_2: "Zemin Kurutma",
    service_11_feature_3: "Su Baskını Önleme",
    service_12_title: "Alçıpan/Alçı Onarımı",
    service_12_desc: "Alçıpan montajı, alçı onarımı ve duvar düzenleme işlemlerinde uzman hizmet.",
    service_12_feature_1: "Flex Alçıpan",
    service_12_feature_2: "Suya Dayanıklı Alçıpan",
    service_12_feature_3: "Yangına Dayanıklı Alçıpan",
    service_12_feature_4: "Pahlı Tavan Alçıpanı",
    service_12_feature_5: "Küfe ve Neme Dayanıklı Alçıpan",
    service_13_title: "Tezgah Montaj & Onarım",
    service_13_desc: "Mutfak ve banyo tezgahı montajı, onarımı ve yenileme hizmetleri.",
    service_13_feature_1: "Mutfak Tezgahı",
    service_13_feature_2: "Banyo Tezgahı",
    service_13_feature_3: "Yüzey Düzeltme",
    service_14_title: "Oluk Tamiri",
    service_14_desc: "Binanızın çatı oluklarında oluşan sızıntı ve tıkanıklıkları profesyonel olarak gideriyoruz.",
    service_14_feature_1: "Sızıntı Tamiri",
    service_14_feature_2: "Tıkanıklık Açma",
    service_14_feature_3: "Temizlik ve Bakım",
    service_15_title: "Gereksiz Ürün Kaldırma",
    service_15_desc: "Evinizde artık kullanmadığınız eski eşyaların güvenli şekilde kaldırılması ve bertarafı.",
    service_15_feature_1: "Güvenli Kaldırma",
    service_15_feature_2: "Çevre Dostu",
    service_15_feature_3: "Hızlı Teslimat",

    gallery_title: "Galeri",
    gallery_description: "Tamamladığımız projelerden görseller",
    gallery_placeholder: "Proje Galerisi Yakında!",
    gallery_text: "Tamamladığımız projelerin önce ve sonra görsellerini çok yakında burada bulabileceksiniz.",
    appointment_title: "Randevu Al",
    appointment_description: "Hızlı randevu için butona tıklayın",
    appointment_trigger: "RANDEVU OLUŞTUR",
    appointment_subtitle: "Hemen randevu alın",
    faq_title: "Sık Sorulan Sorular",
    faq_description: "Merak ettiklerinizin cevapları",
    faq_q1: "Nasıl fiyat teklifi alabilirim?",
    faq_a1: "WhatsApp, telefon veya web sitemiz üzerinden bize ulaşabilirsiniz. Ücretsiz keşif hizmeti sunuyoruz. Ekibimiz yerinize gelir, işi inceler ve size detaylı fiyat teklifi sunar.",
    faq_q2: "İşler ne kadar sürede tamamlanır?",
    faq_a2: "Keşif yapıldıktan sonra uzman ekip arkadaşlarımız yazılı ve sözlü beyanda bulunur.",
    faq_q3: "Garanti sunuyor musunuz?",
    faq_a3: "Evet! Tüm işlemlerimiz için yazılı garanti belgesi sağlıyoruz. Garanti süresi işin türüne göre 1-2 yıl arasında değişir. Kullandığımız malzemeler de üretici garantisi altındadır.",
    faq_q4: "Acil durumlarda hizmet veriyor musunuz?",
    faq_a4: "Evet, 7/24 acil servis hizmeti sunuyoruz. Su kaçağı, elektrik arızası gibi acil durumlarda 2 saat içinde yerinizde oluruz. Acil durum hattımız: +90 539 419 31 17",
    faq_q5: "Hangi bölgelerde hizmet veriyorsunuz?",
    faq_a5: "İstanbul'un tüm ilçelerinde hizmet veriyoruz. Özellikle Anadolu yakasında Ümraniye, Üsküdar, Kadıköy, Maltepe, Kartal bölgelerinde yoğunlaşıyoruz. Diğer bölgeler için de hizmet vermekteyiz.",
    faq_q6: "Malzemeleri siz mi sağlıyorsunuz?",
    faq_a6: "Evet, kaliteli ve güvenilir markalardan malzeme tedarik ediyoruz. İsterseniz kendi malzemenizi de kullanabiliriz. Malzeme fiyatları teklif içerisinde şeffaf bir şekilde belirtilir.",
    contact_title: "İletişim",
    contact_description: "Size en iyi hizmeti sunmak için bir telefon kadar uzağınızdayız",
    testimonials_title: "Müşteri Yorumları",
    testimonials_description: "Değerli müşterilerimizin bizimle ilgili deneyimleri",
    review_trigger: "YORUM YAP",
    review_subtitle: "Deneyiminizi paylaşın"
  }
};

function changeLanguage(lang) {
  // Sadece Türkçe dilini kullan
  document.querySelectorAll('[data-lang]').forEach(element => {
    const key = element.getAttribute('data-lang');
    if (translations.tr && translations.tr[key]) {
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.placeholder = translations.tr[key];
      } else {
        // Preserve FAQ icons when updating text
        if (element.classList.contains('faq-icon')) {
          const isOpen = element.closest('.faq-item')?.classList.contains('active');
          element.textContent = isOpen ? '−' : '+';
        } else {
          element.textContent = translations.tr[key];
        }
      }
    }
  });
  
  // Update HTML lang attribute
  document.documentElement.lang = 'tr';
  
  // Dispatch custom event for other components
  document.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: 'tr' } }));
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
  // Sadece Türkçe dilini kullan
  changeLanguage('tr');
  
  // Initialize FAQ accordion
  initFAQAccordion();
});