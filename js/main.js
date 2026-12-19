/**
 * AHNAF WADUD ARNAB - MAIN SCRIPT
 * High Performance Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll effect
  const header = document.querySelector('.site-header');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile navigation toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileToggle.innerHTML = isOpen
        ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
        : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
      });
    });
  }

  // 3. Typing animation for Hero
  const typedTarget = document.querySelector('.hero-typed-role');
  if (typedTarget) {
    const roles = [
      'FLUTTER & FULL-STACK DEVELOPER',
      'COMPUTER SCIENCE & ENGINEERING\nSTUDENT',
      'MOBILE APP DEVELOPER',
      'PROBLEM SOLVER'
    ];

    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    const typeSpeed = 90;
    const eraseSpeed = 45;
    const holdDuration = 1850;

    const tick = () => {
      const currentRole = roles[roleIdx];

      if (isDeleting) {
        charIdx--;
        typedTarget.textContent = currentRole.substring(0, charIdx);
      } else {
        charIdx++;
        typedTarget.textContent = currentRole.substring(0, charIdx);
      }

      if (!isDeleting && charIdx === currentRole.length) {
        isDeleting = true;
        setTimeout(tick, holdDuration);
        return;
      }

      if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 350);
        return;
      }

      setTimeout(tick, isDeleting ? eraseSpeed : typeSpeed);
    };

    tick();
  }

    // Resume dropdown click toggle (especially for mobile/touch)
  const resumeBtn = document.getElementById('resumeDropdownBtn');
  const resumeWrap = document.querySelector('.resume-dropdown-wrap');
  if (resumeBtn && resumeWrap) {
    resumeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = resumeWrap.classList.toggle('active');
      resumeBtn.setAttribute('aria-expanded', String(isOpen));
    });
    document.addEventListener('click', (e) => {
      if (!resumeWrap.contains(e.target)) {
        resumeWrap.classList.remove('active');
        resumeBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 4. ScrollSpy with IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            if (href === `#${currentId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    });

    sections.forEach((s) => sectionObserver.observe(s));
  }

  // 5. Testimonials Carousel
  const testimonials = [
    {
      quote: "Wadud did an excellent job developing the RapidTest app with Flutter. His expertise in QR scanning, camera integration, and Firebase, combined with clean coding and a strong work ethic, made him a valuable contributor to the project.",
      name: "Mokter Mahmud Chowdhury",
      role: "Research Scientist & Innovation Lead",
      avatar: "images/avatar_mmc.png"
    },
    {
      quote: "Ahnaf did a fantastic job developing the Foodash delivery app with Flutter. His handling of complex cart logic, Firebase real-time order tracking, and clean API integration resulted in a smooth, high-performance mobile experience.",
      name: "Tanvir Ahmed",
      role: "Lead Software Architect",
      avatar: "images/avatar_tanvir.png"
    },
    {
      quote: "Ahnaf did a phenomenal job building the BiteRight nutrition tracking app. His work with React Native, Supabase data synchronization, and intuitive macro-tracking workflows made the app fast, reliable, and user-friendly.",
      name: "Sarah Jenkins",
      role: "Engineering Director",
      avatar: "images/avatar_sarah.png"
    }
  ];

  let currentTestimonial = 0;
  const quoteElem = document.querySelector('.testimonial-text');
  const authorNameElem = document.querySelector('.author-name');
  const authorRoleElem = document.querySelector('.author-role');
  const authorAvatarElem = document.querySelector('.author-avatar');
  const dotsContainer = document.querySelector('.testimonial-dots');
  const prevBtn = document.querySelector('.prev-testimonial');
  const nextBtn = document.querySelector('.next-testimonial');

  const updateTestimonial = (idx) => {
    if (!quoteElem) return;
    currentTestimonial = (idx + testimonials.length) % testimonials.length;
    const t = testimonials[currentTestimonial];
    quoteElem.textContent = t.quote;
    if (authorNameElem) authorNameElem.textContent = t.name;
    if (authorRoleElem) authorRoleElem.textContent = t.role;
    if (authorAvatarElem) authorAvatarElem.src = t.avatar;

    const dots = document.querySelectorAll('.t-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentTestimonial);
    });
  };

  if (dotsContainer && quoteElem) {
    dotsContainer.innerHTML = '';
    testimonials.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = `t-dot ${i === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => updateTestimonial(i));
      dotsContainer.appendChild(dot);
    });

    prevBtn?.addEventListener('click', () => updateTestimonial(currentTestimonial - 1));
    nextBtn?.addEventListener('click', () => updateTestimonial(currentTestimonial + 1));
  }

  // 6. Number Counter Animation for Stats
  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  const animateStats = () => {
    if (animatedStats) return;
    statNumbers.forEach((stat) => {
      const targetAttr = stat.getAttribute('data-target');
      if (!targetAttr) return; // Preserve text elements like "1st"
      const target = parseInt(targetAttr, 10);
      const suffix = stat.getAttribute('data-suffix') || '';
      let count = 0;
      const step = Math.max(1, Math.floor(target / 40));
      const interval = setInterval(() => {
        count += step;
        if (count >= target) {
          count = target;
          clearInterval(interval);
        }
        stat.textContent = `${count}${suffix}`;
      }, 35);
    });
    animatedStats = true;
  };

  const statsSection = document.querySelector('.stats-banner-section');
  if (statsSection && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateStats();
        statsObserver.disconnect();
      }
    }, { threshold: 0.2 });
    statsObserver.observe(statsSection);
  }

  // 7. Contact Form Handler (Formspree + Gmail/Mailto Direct Fallback)
  const contactForm = document.getElementById('contactForm');
  const statusEl = document.getElementById('form-status');

  if (contactForm && statusEl) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      const nameVal = contactForm.querySelector('[name="name"]')?.value || 'Recruiter/Visitor';
      const emailVal = contactForm.querySelector('[name="email"]')?.value || '';
      const msgVal = contactForm.querySelector('[name="message"]')?.value || '';
      
      const mailSubject = encodeURIComponent(`Portfolio Inquiry from ${nameVal}`);
      const mailBody = encodeURIComponent(`Hi Ahnaf,

Name: ${nameVal}
Email: ${emailVal}

Message:
${msgVal}
`);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=ahanafwadudarnob@gmail.com&su=${mailSubject}&body=${mailBody}`;
      const mailtoUrl = `mailto:ahanafwadudarnob@gmail.com?subject=${mailSubject}&body=${mailBody}`;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending...</span>`;
      statusEl.textContent = '';
      statusEl.className = 'form-feedback-status';

      try {
        const formData = new FormData(contactForm);
        const res = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (res.ok) {
          statusEl.innerHTML = `✅ Message sent successfully! I will reply to you shortly.<br><span style="display:inline-block; margin-top:0.4rem; font-size:0.85rem; color:#9ca3af;">You can also <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" style="color:#ff5722; text-decoration:underline; font-weight:600;">open directly in Gmail ↗</a> or <a href="${mailtoUrl}" style="color:#ff5722; text-decoration:underline;">default email app</a>.</span>`;
          statusEl.style.color = '#ff5722';
          contactForm.reset();
        } else {
          // If Formspree fails or quota reached, open Gmail/Mailto
          window.open(gmailUrl, '_blank') || (window.location.href = mailtoUrl);
          statusEl.innerHTML = `⚠️ Opening Gmail / Mail app to send directly to <strong>ahanafwadudarnob@gmail.com</strong>...<br><a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" style="color:#ff5722; text-decoration:underline; font-weight:600; display:inline-block; margin-top:0.4rem;">Click here to open in Gmail ↗</a>`;
          statusEl.style.color = '#ff5722';
        }
      } catch (err) {
        window.open(gmailUrl, '_blank') || (window.location.href = mailtoUrl);
        statusEl.innerHTML = `⚠️ Opening Gmail / Mail app to send directly to <strong>ahanafwadudarnob@gmail.com</strong>...<br><a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" style="color:#ff5722; text-decoration:underline; font-weight:600; display:inline-block; margin-top:0.4rem;">Click here to open in Gmail ↗</a>`;
        statusEl.style.color = '#ff5722';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }

  // 8. LeetCode Rank Fetcher
  const fetchLeetCodeRank = async () => {
    const rankBadge = document.getElementById('leetcode-rank');
    if (!rankBadge) return;

    const username = 'ahnaf_roz7';
    const endpoints = [
      `https://alfa-leetcode-api.onrender.com/userProfile/${username}`,
      `https://leetcode-api-faisalshohag.vercel.app/${username}`,
      `https://alfa-leetcode-api.onrender.com/${username}`
    ];

    for (const url of endpoints) {
      try {
        const response = await fetch(url);
        if (!response.ok) continue;
        const data = await response.json();

        const rank = data.ranking || data.globalRanking;
        const totalSolved = data.totalSolved || (data.matchedUserStats && data.matchedUserStats.acSubmissionNum && data.matchedUserStats.acSubmissionNum[0] ? data.matchedUserStats.acSubmissionNum[0].count : null);

        if (rank || totalSolved) {
          let text = '';
          if (rank) {
            text += `Rank ${Number(rank).toLocaleString()}`;
          }
          if (totalSolved) {
            text += text ? ` &bull; ${totalSolved} Solved` : `${totalSolved} Solved`;
          }
          rankBadge.innerHTML = `<span class="rank-badge"><span class="rank-value">${text}</span></span>`;
          return;
        }
      } catch (error) {
        // Continue to next endpoint
      }
    }

    // Static fallback if APIs are unreachable
    rankBadge.innerHTML = '<span class="rank-badge"><span class="rank-value">Rank 1,203,076 &bull; 163 Solved</span></span>';
  };

  // 9. HackerRank Rank Fetcher
  const fetchHackerRankRank = async () => {
    const rankBadge = document.getElementById('hackerrank-rank');
    if (!rankBadge) return;

    const username = 'ahnafwadudarnob';
    const url = `https://hackerrank-stats.tashif.codes/${username}`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const json = await response.json();

      if (json.status === 'success' && json.data) {
        const { rank, totalSolved, currentRating, badgesCount } = json.data;
        let text = '';
        if (rank)                 text += `Rank: ${rank}`;
        if (totalSolved > 0)     text += text ? ` &bull; ${totalSolved} Solved` : `${totalSolved} Solved`;
        if (currentRating != null) text += text ? ` &bull; Rating: ${currentRating}` : `Rating: ${currentRating}`;
        if (badgesCount > 0)     text += text ? ` &bull; ${badgesCount} Badges` : `${badgesCount} Badges`;

        if (text) {
          rankBadge.innerHTML = `<span class="hr-rank-badge"><span class="hr-rank-value">${text}</span></span>`;
          return;
        }
      }
    } catch (e) {
      // API unreachable or error — fall through to static fallback
    }

    // Static fallback if APIs are unreachable or return empty data
    rankBadge.innerHTML = '<span class="hr-rank-badge"><span class="hr-rank-value">Rank: O(2N) &bull; 134 Solved</span></span>';
  };

  // 10. GitHub Repo Count Fetcher
  const fetchGithubRepoCount = async () => {
    const descEl = document.getElementById('github-repo-count');
    if (!descEl) return;

    try {
      const response = await fetch('https://api.github.com/users/AhnafwadudArnab');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();

      if (typeof data.public_repos === 'number') {
        descEl.innerHTML = `@AhnafwadudArnab &bull; ${data.public_repos} Repos`;
      }
    } catch (e) {
      // API unreachable or rate-limited — keep the static fallback text
    }
  };

  fetchLeetCodeRank();
  fetchHackerRankRank();
  fetchGithubRepoCount();
});
