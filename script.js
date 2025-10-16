// Mobile menu toggle
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburgerBtn && hamburgerBtn.addEventListener('click', () => {
    const open = mobileMenu.style.display === 'block';
    mobileMenu.style.display = open ? 'none' : 'block';
    hamburgerBtn.setAttribute('aria-expanded', String(!open));
  });

  // Simple counters animation when visible
  const counters = document.querySelectorAll('[data-count]');
  const runCounters = () => {
    counters.forEach(el => {
      const target = +el.getAttribute('data-count');
      const current = +el.textContent || 0;
      if (current === target) return;
      let start = 0;
      const duration = 1400;
      const stepTime = Math.max(10, Math.floor(duration / target));
      const timer = setInterval(() => {
        start += Math.ceil(target / (duration / stepTime));
        if (start >= target) { el.textContent = target; clearInterval(timer); }
        else el.textContent = start;
      }, stepTime);
    });
  };
  // Run when hero is in viewport
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => { if(entry.isIntersecting) { runCounters(); obs.disconnect(); } });
  });
  const hero = document.querySelector('.hero');
  hero && obs.observe(hero);

  // Carousel logic
  const track = document.getElementById('carouselTrack');
  const items = Array.from(track.children);
  let index = 0;
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const updateCarousel = () => {
    const w = track.clientWidth;
    track.style.transform = `translateX(-${index * w}px)`;
  };
  window.addEventListener('resize', updateCarousel);
  prevBtn.addEventListener('click', () => { index = (index - 1 + items.length) % items.length; updateCarousel(); });
  nextBtn.addEventListener('click', () => { index = (index + 1) % items.length; updateCarousel(); });

  // Make carousel swipeable (touch)
  let startX = 0, moveX = 0, isDown = false;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; isDown = true; });
  track.addEventListener('touchmove', e => { if(!isDown) return; moveX = e.touches[0].clientX; });
  track.addEventListener('touchend', e => { if(!isDown) return; const diff = startX - moveX; if(diff > 40) { index = (index+1)%items.length; } else if(diff < -40) { index = (index-1+items.length)%items.length; } updateCarousel(); isDown=false; startX=0; moveX=0; });

  // Contact form simple validation (no backend)
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message) {
      formMsg.style.display='block'; formMsg.textContent = 'Please fill all fields.'; formMsg.style.color='crimson';
      return;
    }
    // fake send
    formMsg.style.display='block'; formMsg.style.color='green'; formMsg.textContent = 'Message sent — thank you! (demo)';
    form.reset();
  });

  // Set current year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = this.getAttribute('href');
      if(target.length>1){
        e.preventDefault();
        const el = document.querySelector(target);
        el && el.scrollIntoView({behavior:'smooth',block:'start'});
        // close mobile menu after click
        if(window.innerWidth<=600) mobileMenu.style.display='none';
      }
    });
  });

  // Initialize carousel layout width
  setTimeout(updateCarousel, 50);