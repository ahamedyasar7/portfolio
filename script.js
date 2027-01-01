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
     MY JOURNEY INTERACTIVE TIMELINE
     (Edit events and summaries here)
  ========================= */

  const journeyData = {
    '2026': {
      meta: 'Ready for your 2026 milestones',
      events: [
        {
          title: 'Add your 2026 event title here',
          detail: 'Share your events and photos and I will update this card right away.'
        }
      ],
      summary: 'A year focused on hands-on ECE builds, embedded systems, and sharing progress with the developer community.'
    },
    '2025': {
      meta: 'Coming Soon',
      events: [],
      summary: '2025 milestones will be added soon.'
    }
  };

  const journeyItems = document.querySelectorAll('.journey-item');
  const panel = document.getElementById('journeyPanel');
  const panelYear = document.getElementById('journeyPanelYear');
  const panelMeta = document.getElementById('journeyPanelMeta');
  const eventList = document.getElementById('journeyEventList');
  const panelSummary = document.getElementById('journeyPanelSummary');

  const renderJourneyYear = (year) => {
    const data = journeyData[year];
    if (!data || !panel || !panelYear || !panelMeta || !eventList || !panelSummary) return;

    journeyItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-year') === year);
    });

    panel.classList.add('is-updating');

    window.setTimeout(() => {
      panelYear.textContent = year;
      panelMeta.textContent = data.meta;
      panelSummary.textContent = data.summary;

      eventList.innerHTML = '';

      if (data.events.length === 0) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'journey-event-item';
        emptyItem.innerHTML = `
          <span class="journey-event-dot"></span>
          <div class="journey-event-body">
            <strong>No events added yet</strong>
            <span>This year is intentionally left empty for now.</span>
          </div>
        `;
        eventList.appendChild(emptyItem);
      } else {
        data.events.forEach(ev => {
          const li = document.createElement('li');
          li.className = 'journey-event-item';

          const dot = document.createElement('span');
          dot.className = 'journey-event-dot';

          const body = document.createElement('div');
          body.className = 'journey-event-body';

          const title = document.createElement('strong');
          title.textContent = ev.title;

          const detail = document.createElement('span');
          detail.textContent = ev.detail;

          body.appendChild(title);
          body.appendChild(detail);
          li.appendChild(dot);
          li.appendChild(body);
          eventList.appendChild(li);
        });
      }

      panel.classList.remove('is-updating');
    }, 110);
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
