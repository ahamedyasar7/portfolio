document.addEventListener('DOMContentLoaded', () => {

  /* =========================
     STAT COUNTER
  ========================= */

  const counters = document.querySelectorAll('.stat-number');

  const formatStat = (value) => {
    if (value >= 1000) {
      const scaled = (value / 1000).toFixed(1).replace(/\.0$/, '');
      return `${scaled}K+`;
    }
    return value.toString();
  };

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = Number(counter.getAttribute('data-target'));

      if (!Number.isFinite(target) || target < 0) {
        counter.innerText = '0';
        return;
      }

      const duration = 1200;
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const currentValue = Math.floor(target * progress);
        counter.innerText = formatStat(currentValue);

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = formatStat(target);
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  const statsSection = document.querySelector('.stats-section');

  if (statsSection) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounters();
            obs.disconnect();
          }
        });
      },
      {
        threshold: 0.5
      }
    );

    observer.observe(statsSection);
  }


  /* =========================
     HERO VIDEO SCROLL FADE & PARALLAX
  ========================= */

  const heroWrapper = document.querySelector('.hero-video-wrapper');
  const heroVideo = document.getElementById('heroBgVideo');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroVideo && heroWrapper) {
    if (prefersReducedMotion) {
      heroVideo.pause();
    } else {
      let ticking = false;

      const updateVideoOnScroll = () => {
        const wrapperHeight = heroWrapper.offsetHeight || 1;
        const scrollY = window.scrollY;
        const progress = Math.min(Math.max(scrollY / (wrapperHeight * 0.9), 0), 1);

        const translateY = scrollY * 0.28;
        const opacity = 0.72 * (1 - progress * 0.92);

        heroVideo.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(1.06)`;
        heroVideo.style.opacity = opacity.toFixed(3);

        ticking = false;
      };

      const onScroll = () => {
        if (!ticking) {
          requestAnimationFrame(updateVideoOnScroll);
          ticking = true;
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', updateVideoOnScroll, { passive: true });
      updateVideoOnScroll();
    }
  }


  /* =========================
     LIGHTBOX
  ========================= */

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  const openLightbox = (src, caption) => {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Event photo';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('active');
    document.body.classList.add('lightbox-open');
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.classList.remove('lightbox-open');
  };

  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }


  /* =========================
     MY JOURNEY DATA
     To add a new event: copy the commented template inside `events: [ ... ]`
     The milestone count updates automatically!
  ========================= */

  const journeyData = {
    '2026': {
      events: [
        {
          title: 'Winner in PALS Tinkathon',
          badge: 'DCE Chennai',
          descriptionHtml:
            'In the PALS Tinkathon at DCE Chennai, collaborating with a team of five members to develop an innovative solution for the problem statement <strong>&ldquo;Early Warning System for Machine Vibration.&rdquo;</strong> The event provided an opportunity to apply engineering knowledge, explore real-world problem-solving approaches, and strengthen teamwork, creativity, and technical thinking.',
          images: [
            {
              src: 'pals1.jpg',
              caption: 'Winning team holding certificates at PALS Tinkathon, DCE Chennai'
            },
            {
              src: 'pals2.jpg',
              caption: 'PALS Tinkathon 2026 participants at DCE Chennai Administrative Block'
            }
          ]
        }

        /*
        // --- COPY THIS TEMPLATE TO ADD MORE 2026 EVENTS ---
        ,{
          title: 'Your Next Event Title',
          badge: 'Event Venue / Tag',
          descriptionHtml: 'Write a short description of what you built or learned.',
          images: [
            { src: 'event-photo-1.jpg', caption: 'Photo caption here' }
          ]
        }
        */
      ],
      summary: 'Turning classroom engineering fundamentals into real-world team solutions.'
    },

    '2025': {
      events: [],
      summary: '2025 milestones will be added soon.'
    }
  };


  /* =========================
     MY JOURNEY RENDERER
  ========================= */

  const journeyItems = document.querySelectorAll('.journey-item');
  const panel = document.getElementById('journeyPanel');
  const panelYear = document.getElementById('journeyPanelYear');
  const panelMeta = document.getElementById('journeyPanelMeta');
  const eventList = document.getElementById('journeyEventList');
  const panelSummary = document.getElementById('journeyPanelSummary');

  const getMilestoneLabel = (count) => {
    if (count === 0) return 'Coming Soon';
    return count === 1 ? '1 Milestone' : `${count} Milestones`;
  };

  const renderJourneyYear = (year) => {
    const data = journeyData[year];
    if (!data || !panel || !panelYear || !panelMeta || !eventList || !panelSummary) return;

    journeyItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-year') === year);
    });

    panel.classList.add('is-updating');

    window.setTimeout(() => {
      panelYear.textContent = year;
      panelMeta.textContent = data.meta || getMilestoneLabel(data.events.length);
      panelSummary.textContent = data.summary || '';
      eventList.innerHTML = '';

      if (data.events.length === 0) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'journey-event-item';
        emptyItem.innerHTML = `
          <div class="journey-event-top">
            <span class="journey-event-dot"></span>
            <span class="journey-event-title">No events added yet</span>
          </div>
          <p class="journey-event-desc">This year is intentionally left empty for now.</p>
        `;
        eventList.appendChild(emptyItem);
      } else {
        data.events.forEach(ev => {
          const li = document.createElement('li');
          li.className = 'journey-event-item';

          const top = document.createElement('div');
          top.className = 'journey-event-top';

          const dot = document.createElement('span');
          dot.className = 'journey-event-dot';

          const title = document.createElement('span');
          title.className = 'journey-event-title';
          title.textContent = ev.title;

          top.appendChild(dot);
          top.appendChild(title);

          if (ev.badge) {
            const badge = document.createElement('span');
            badge.className = 'journey-event-badge';
            badge.textContent = ev.badge;
            top.appendChild(badge);
          }

          const desc = document.createElement('p');
          desc.className = 'journey-event-desc';
          desc.innerHTML = ev.descriptionHtml || '';

          li.appendChild(top);
          li.appendChild(desc);

          if (Array.isArray(ev.images) && ev.images.length > 0) {
            const gallery = document.createElement('div');
            gallery.className = 'journey-event-gallery';

            ev.images.forEach(photo => {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'journey-event-thumb';
              btn.setAttribute('aria-label', `View photo: ${photo.caption}`);

              const img = document.createElement('img');
              img.src = photo.src;
              img.alt = photo.caption;

              btn.appendChild(img);
              btn.addEventListener('click', () => openLightbox(photo.src, photo.caption));
              gallery.appendChild(btn);
            });

            li.appendChild(gallery);
          }

          eventList.appendChild(li);
        });
      }

      panel.classList.remove('is-updating');
    }, 100);
  };

  if (journeyItems.length > 0 && panel) {
    journeyItems.forEach(item => {
      const year = item.getAttribute('data-year');
      item.addEventListener('mouseenter', () => renderJourneyYear(year));
      item.addEventListener('focus', () => renderJourneyYear(year));
      item.addEventListener('click', () => renderJourneyYear(year));
    });

    // Show newest year by default
    renderJourneyYear('2026');
  }

});
