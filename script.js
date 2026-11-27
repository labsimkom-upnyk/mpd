/* =========================================================================
   MINE PLAN DESIGN LABORATORY — DESIGN V2 ENGINE
   Lenis Smooth Scroll | FLIP Card-to-Background Slider | Video Visibility Optimizer
   Assistant Carousel & Contact Overlay | Password-Protected Module Room
   ========================================================================= */

let lenisInstance = null;

/* =========================================================================
   0A. OPENING (1.0s) & RETURN-TO-HOME (0.5s) LOGO TRANSITION OVERLAY
   Covers initial open (1000ms) and returning from acara.html by ANY path:
   Back to Home button, header logo, browser Back, Alt+Left, or mobile swipe-back (bfcache)
   ========================================================================= */
function initPageTransitionOverlay(onRevealReady) {
  const overlay = document.getElementById("page-transition-overlay");
  if (!overlay) {
    if (typeof onRevealReady === "function") onRevealReady();
    return;
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const OPENING_HOLD_MS = prefersReduced ? 120 : 700; // 700ms hold + 300ms fade = 1.0s total
  const RETURN_HOLD_MS = prefersReduced ? 80 : 280;   // 280ms hold + 220ms fade = 0.5s total

  let hideTimer = null;
  let revealedOnce = false;

  function triggerReveal() {
    if (revealedOnce) return;
    revealedOnce = true;
    if (typeof onRevealReady === "function") onRevealReady();
  }

  function clearReturnMarkers() {
    try {
      sessionStorage.removeItem("mpd_from_module");
    } catch (_) {}
    try {
      if (window.location.search.includes("from=acara")) {
        const cleanUrl = window.location.pathname + window.location.hash;
        window.history.replaceState(null, "", cleanUrl);
      }
    } catch (_) {}
  }

  function dismissOverlay() {
    overlay.classList.add("is-hidden");
    triggerReveal();
  }

  function playReturnTransition() {
    clearReturnMarkers();
    if (hideTimer) clearTimeout(hideTimer);

    // Snap logo overlay visible with zero flicker, then dissolve cleanly in 0.5s total
    overlay.style.transition = "none";
    overlay.dataset.mode = "return";
    overlay.classList.add("is-return-mode");
    overlay.classList.remove("is-hidden");
    void overlay.offsetWidth;
    overlay.style.transition = "";

    hideTimer = setTimeout(dismissOverlay, RETURN_HOLD_MS);
  }

  // Handle returning from acara.html via browser Back button, Alt+Left, or mobile swipe-back (bfcache)
  window.addEventListener("pageshow", (event) => {
    let fromStorage = false;
    try {
      fromStorage = sessionStorage.getItem("mpd_from_module") === "1";
    } catch (_) {}

    if (event.persisted || fromStorage) {
      playReturnTransition();
    } else if (!overlay.classList.contains("is-hidden") && revealedOnce) {
      playReturnTransition();
    }
  });

  // Initial load decision (mode set synchronously in inline script in index.html)
  const isReturn = overlay.dataset.mode === "return" || overlay.classList.contains("is-return-mode");
  clearReturnMarkers();

  if (isReturn) {
    hideTimer = setTimeout(dismissOverlay, RETURN_HOLD_MS);
  } else {
    hideTimer = setTimeout(dismissOverlay, OPENING_HOLD_MS);
  }
}

/* =========================================================================
   0B. FLOWING WORD-SPLIT & SECTION CHOREOGRAPHY ENGINE
   ========================================================================= */
function buildFlowWordMarkup(text, baseDelay = 160, stepDelay = 68) {
  const lines = String(text || "").split("\n");
  let wordCounter = 0;
  return lines
    .map((line) =>
      line
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => {
          const delay = baseDelay + wordCounter * stepDelay;
          wordCounter += 1;
          return `<span class="flow-word-mask"><span class="flow-word" style="--w-delay: ${delay}ms">${escapeHtml(word)}</span></span>`;
        })
        .join(" ")
    )
    .join("<br />");
}

function splitElementIntoFlowWords(el, baseDelay = 140, stepDelay = 68) {
  if (!el) return;
  const lineSpans = el.querySelectorAll(".welcome-line");
  if (lineSpans.length) {
    let idx = 0;
    lineSpans.forEach((lineEl) => {
      const raw = lineEl.textContent.trim();
      const words = raw.split(/\s+/).filter(Boolean);
      lineEl.innerHTML = words
        .map((w) => {
          const delay = baseDelay + idx * stepDelay;
          idx += 1;
          return `<span class="flow-word-mask"><span class="flow-word" style="--w-delay: ${delay}ms">${escapeHtml(w)}</span></span>`;
        })
        .join(" ");
    });
    return;
  }
  const raw = el.textContent.trim();
  if (!raw) return;
  el.innerHTML = buildFlowWordMarkup(raw, baseDelay, stepDelay);
}

function initFlowChoreography(deferHeroReveal = false) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Stagger navbar items smoothly on initial load (synced with opening veil)
  const header = document.getElementById("site-header") || document.querySelector(".site-header");
  if (header) {
    const brand = header.querySelector(".brand");
    const items = [
      brand,
      ...Array.from(header.querySelectorAll(".nav-link, .nav-divider"))
    ].filter(Boolean);
    items.forEach((el, i) => {
      el.style.setProperty("--nav-delay", `${60 + i * 48}ms`);
    });
  }

  // 2. Word-split hero welcome title & assistants section title
  const welcomeTitle = document.querySelector(".welcome-title");
  const welcomeSection = document.getElementById("welcome");
  if (welcomeTitle && welcomeSection) {
    splitElementIntoFlowWords(welcomeTitle, 140, 72);
  }

  function revealHeaderAndHero() {
    requestAnimationFrame(() => {
      if (header) {
        header.classList.add("nav-entered");
        setTimeout(() => header.classList.add("nav-settled"), 950);
      }
      if (welcomeSection) {
        welcomeSection.classList.add("is-inview");
        setTimeout(() => welcomeSection.classList.add("has-settled"), 1150);
      }
    });
  }

  if (!deferHeroReveal) {
    revealHeaderAndHero();
  }

  const assistantsTitle = document.querySelector("#assistants .section-title");
  if (assistantsTitle) {
    splitElementIntoFlowWords(assistantsTitle, 120, 75);
  }

  // 3. Observe horizontal bands (#modules & #assistants) for flowing entrance on scroll
  const choreoSections = Array.from(document.querySelectorAll("#modules, #assistants"));
  if (!choreoSections.length) return revealHeaderAndHero;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    choreoSections.forEach((sec) => sec.classList.add("is-inview", "has-settled"));
    return revealHeaderAndHero;
  }

  const settleTimers = new WeakMap();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const sec = entry.target;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          if (!sec.classList.contains("is-inview")) {
            sec.classList.add("is-inview");
            const prevTimer = settleTimers.get(sec);
            if (prevTimer) clearTimeout(prevTimer);
            settleTimers.set(
              sec,
              setTimeout(() => {
                sec.classList.add("has-settled");
              }, 1250)
            );
          }
        } else if (entry.intersectionRatio < 0.02) {
          // Reset cleanly ONLY when scrolled back UP above the section,
          // so scrolling back down replays the flowing entrance without ever hiding active content
          const rect = entry.boundingClientRect;
          if (rect.top >= window.innerHeight * 0.88) {
            const prevTimer = settleTimers.get(sec);
            if (prevTimer) clearTimeout(prevTimer);
            sec.classList.remove("is-inview", "has-settled");
          }
        }
      });
    },
    { threshold: [0, 0.02, 0.16, 0.35] }
  );

  choreoSections.forEach((sec) => observer.observe(sec));
  return revealHeaderAndHero;
}

/* =========================================================================
   1. LENIS SMOOTH SCROLL + CONTINUOUS SCROLL-LINKED MOTION (ZERO THRASH)
   ========================================================================= */
function initLenisAndScrollEffects() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const welcomeSection = document.getElementById("welcome");
  const header = document.getElementById("site-header");
  const sectionLinks = Array.from(document.querySelectorAll(".nav-section-link"));
  const sections = Array.from(document.querySelectorAll("[data-nav-theme]"));

  function updateScrollDrivenUI(scrollY) {
    // 1) Continuous parallax & transition curve for Section 1 Welcome Hero
    if (welcomeSection) {
      const vh = window.innerHeight || 800;
      const progress = Math.min(Math.max(scrollY / vh, 0), 1);
      welcomeSection.style.setProperty("--hero-progress", progress.toFixed(4));
    }

    // 2) Adaptive Light / Dark Header Theme based on active horizontal band
    if (header && sections.length) {
      header.classList.toggle("is-at-top", scrollY < 32);
      const nearBottom =
        scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
      const probeY = 82;
      let activeSection = nearBottom ? sections[sections.length - 1] : sections[0];
      if (!nearBottom) {
        for (let i = 0; i < sections.length; i += 1) {
          const rect = sections[i].getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom > probeY) {
            activeSection = sections[i];
            break;
          }
        }
      }

      const theme = activeSection.dataset.navTheme || "light";
      header.classList.toggle("theme-dark", theme === "dark");
      header.classList.toggle("theme-light", theme !== "dark");

      const activeId = activeSection.id;
      sectionLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.section === activeId);
      });
    }
  }

  // Initialize official Lenis if loaded and user doesn't prefer reduced motion
  if (typeof window.Lenis === "function" && !prefersReduced) {
    lenisInstance = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4
    });

    lenisInstance.on("scroll", ({ scroll }) => {
      updateScrollDrivenUI(scroll);
    });

    let rafId = null;
    function raf(time) {
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Pause RAF cleanly when browser tab is hidden (CPU/battery optimization)
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!rafId) {
        rafId = requestAnimationFrame(raf);
      }
    });
  } else {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(() => {
            ticking = false;
            updateScrollDrivenUI(window.scrollY || 0);
          });
        }
      },
      { passive: true }
    );
  }

  updateScrollDrivenUI(window.scrollY || 0);

  // Wire smooth Lenis anchor links & mobile drawer close
  const navEl = document.getElementById("header-nav");
  const navToggle = document.getElementById("nav-toggle");

  document.querySelectorAll("[data-lenis-scroll]").forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetSel = anchor.getAttribute("data-lenis-scroll");
      const targetEl = targetSel ? document.querySelector(targetSel) : null;
      if (!targetEl) return;
      e.preventDefault();

      if (navEl && navEl.classList.contains("is-open")) {
        navEl.classList.remove("is-open");
        if (navToggle) navToggle.setAttribute("aria-expanded", "false");
      }

      if (lenisInstance) {
        lenisInstance.scrollTo(targetEl, { duration: 1.25 });
      } else {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Mobile navigation menu toggle
  if (navToggle && navEl) {
    const closeMobileNav = () => {
      if (!navEl.classList.contains("is-open")) return;
      navEl.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navEl.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navEl.querySelectorAll(".nav-doc-link").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".site-header")) closeMobileNav();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMobileNav();
    });
  }
}

/* =========================================================================
   2. HERO VIDEO PERFORMANCE OPTIMIZER (PAUSE WHEN OFF-SCREEN / HIDDEN TAB)
   ========================================================================= */
function initHeroVideoOptimizer() {
  const video = document.getElementById("hero-opening-video");
  if (!video) return;

  let isVisible = true;

  function syncPlayState() {
    if (isVisible && !document.hidden) {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } else if (!video.paused) {
      video.pause();
    }
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          syncPlayState();
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(video);
  }

  document.addEventListener("visibilitychange", syncPlayState);
}

/* =========================================================================
   3. SECTION 2: TIKTOK-STYLE CARD-TO-BACKGROUND EXPANDING SLIDER
   ========================================================================= */
function getShowcaseItems() {
  if (typeof MODULES_LIST === "undefined") return [];
  const items = MODULES_LIST.map((mod) => ({
    id: mod.id,
    cardLabel: mod.cardLabel,
    cardKicker: mod.cardKicker,
    kicker: mod.kicker,
    displayTitle: mod.displayTitle,
    title: mod.title,
    narrative: mod.narrative,
    image: mod.image,
    imagePosition: mod.imagePosition || "center center",
    link: `acara.html?id=${encodeURIComponent(mod.id)}`,
    ctaText: `Open ${mod.cardLabel}`,
    external: false
  }));

  if (typeof CASE_STUDY_ITEM !== "undefined" && CASE_STUDY_ITEM) {
    items.push({
      id: CASE_STUDY_ITEM.id || "09",
      cardLabel: CASE_STUDY_ITEM.cardLabel || "Case Study",
      cardKicker: CASE_STUDY_ITEM.cardKicker || "Capstone Project",
      kicker: CASE_STUDY_ITEM.kicker,
      displayTitle: CASE_STUDY_ITEM.displayTitle,
      title: CASE_STUDY_ITEM.title,
      narrative: CASE_STUDY_ITEM.narrative,
      image: CASE_STUDY_ITEM.image,
      imagePosition: CASE_STUDY_ITEM.imagePosition || "center center",
      link: CASE_STUDY_ITEM.link,
      ctaText: "Open Case Study",
      external: true
    });
  }

  return items;
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatMultilineTitle(raw) {
  return escapeHtml(raw).replace(/\n/g, "<br />");
}

function initModulesSlider() {
  const section = document.getElementById("modules");
  const bgBase = document.getElementById("slider-bg-base");
  const bgIncoming = document.getElementById("slider-bg-incoming");
  const infoCol = document.querySelector(".slider-info-col");
  const kickerEl = document.getElementById("slider-kicker");
  const titleEl = document.getElementById("slider-title");
  const narrativeEl = document.getElementById("slider-narrative");
  const ctaIconEl = document.getElementById("slider-cta-icon");
  const ctaBtnEl = document.getElementById("slider-cta-btn");
  const ctaTextEl = document.getElementById("slider-cta-text");
  const cardTrack = document.getElementById("slider-card-track");
  const prevBtn = document.getElementById("slider-prev");
  const nextBtn = document.getElementById("slider-next");
  const topFill = document.getElementById("slider-top-fill");
  const progressFill = document.getElementById("slider-progress-fill");
  const counterCurrent = document.getElementById("slider-counter-current");
  const counterTotal = document.getElementById("slider-counter-total");
  const quickDots = document.getElementById("slider-quick-dots");

  const items = getShowcaseItems();
  if (!section || !cardTrack || !items.length) return;

  const total = items.length;
  let activeIndex = 0;
  let isTransitioning = false;
  const VISIBLE_QUEUE_COUNT = 4;

  // Lightweight progressive preload for smooth instant card-to-bg transitions
  const preloaded = new Set();
  function preloadNeighbors(idx) {
    [idx, (idx + 1) % total, (idx + 2) % total, (idx - 1 + total) % total].forEach((i) => {
      const src = items[i]?.image;
      if (src && !preloaded.has(src)) {
        preloaded.add(src);
        const img = new Image();
        img.decoding = "async";
        img.src = src;
      }
    });
  }

  if (counterTotal) {
    counterTotal.textContent = `/ ${String(total).padStart(2, "0")}`;
  }

  // Render subtle 1-click jump strip
  if (quickDots) {
    quickDots.innerHTML = items
      .map(
        (item, idx) =>
          `<button type="button" class="slider-quick-btn${idx === 0 ? " is-active" : ""}" style="--pill-idx: ${idx}" data-jump-index="${idx}" title="${escapeHtml(item.title)}">${item.external ? "CS" : escapeHtml(item.id)}</button>`
      )
      .join("");

    quickDots.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-index]");
      if (!btn) return;
      const targetIdx = Number.parseInt(btn.dataset.jumpIndex, 10);
      if (Number.isNaN(targetIdx) || targetIdx === activeIndex) return;
      const matchingCard = cardTrack.querySelector(`.module-card[data-item-index="${targetIdx}"]`);
      goToSlide(targetIdx, matchingCard);
    });
  }

  function applyInfoContent(item, animateWords = false) {
    if (kickerEl) kickerEl.textContent = item.kicker;
    if (titleEl) {
      if (animateWords) {
        titleEl.classList.remove("flow-ready");
        titleEl.innerHTML = buildFlowWordMarkup(item.displayTitle, 30, 62);
        void titleEl.offsetWidth;
        titleEl.classList.add("flow-ready");
      } else {
        titleEl.innerHTML = buildFlowWordMarkup(item.displayTitle, 210, 72);
      }
    }
    if (narrativeEl) narrativeEl.textContent = item.narrative;
    if (ctaTextEl) ctaTextEl.textContent = item.ctaText;

    [ctaIconEl, ctaBtnEl].forEach((el) => {
      if (!el) return;
      el.setAttribute("href", item.link);
      if (item.external) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.removeAttribute("target");
        el.removeAttribute("rel");
      }
    });
  }

  function updateIndicators(idx) {
    const pct = `${((idx + 1) / total) * 100}%`;
    if (topFill) topFill.style.width = pct;
    if (progressFill) progressFill.style.width = pct;
    if (counterCurrent) {
      counterCurrent.classList.add("is-bump");
      setTimeout(() => {
        counterCurrent.textContent = String(idx + 1).padStart(2, "0");
        counterCurrent.classList.remove("is-bump");
      }, 140);
    }
    if (quickDots) {
      quickDots.querySelectorAll(".slider-quick-btn").forEach((b, i) => {
        b.classList.toggle("is-active", i === idx);
      });
    }
  }

  function buildQueueOrder(currentIdx) {
    const order = [];
    for (let offset = 1; offset < total; offset += 1) {
      order.push((currentIdx + offset) % total);
    }
    return order;
  }

  function renderCardQueue(currentIdx, animateFlip = false) {
    // Capture BEFORE positions for GPU FLIP transition
    const beforeRects = new Map();
    if (animateFlip) {
      cardTrack.querySelectorAll(".module-card:not(.is-hidden-tail)").forEach((card) => {
        beforeRects.set(card.dataset.itemIndex, card.getBoundingClientRect());
      });
    }

    const order = buildQueueOrder(currentIdx);
    const existingByIndex = new Map();
    cardTrack.querySelectorAll(".module-card").forEach((el) => {
      existingByIndex.set(Number(el.dataset.itemIndex), el);
    });

    const frag = document.createDocumentFragment();
    order.forEach((itemIdx, pos) => {
      let card = existingByIndex.get(itemIdx);
      const item = items[itemIdx];
      if (!card) {
        card = document.createElement("button");
        card.type = "button";
        card.className = "module-card";
        card.setAttribute("role", "listitem");
        card.dataset.itemIndex = String(itemIdx);
        card.setAttribute("aria-label", `Preview ${item.cardLabel}: ${item.title}`);
        card.innerHTML = `
          <img
            src="${item.image}"
            alt="${escapeHtml(item.title)}"
            class="module-card-img"
            style="object-position: ${item.imagePosition}"
            loading="lazy"
            decoding="async"
          />
          <div class="module-card-scrim" aria-hidden="true"></div>
          <div class="module-card-body">
            <span class="module-card-label">${escapeHtml(item.cardLabel)}</span>
          </div>
        `;
      }

      const isHiddenTail = pos >= VISIBLE_QUEUE_COUNT;
      card.classList.toggle("is-hidden-tail", isHiddenTail);
      card.style.setProperty("--card-pos", String(pos));
      frag.appendChild(card);
    });

    cardTrack.innerHTML = "";
    cardTrack.appendChild(frag);

    if (animateFlip) {
      const visibleCards = Array.from(cardTrack.querySelectorAll(".module-card:not(.is-hidden-tail)"));
      const enteringMeta = [];
      let newCount = 0;

      visibleCards.forEach((card) => {
        const key = card.dataset.itemIndex;
        const afterRect = card.getBoundingClientRect();
        const beforeRect = beforeRects.get(key);

        card.style.transition = "none";
        if (beforeRect) {
          const dx = beforeRect.left - afterRect.left;
          const dy = beforeRect.top - afterRect.top;
          card.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
          enteringMeta.push({ card, isNew: false, newIdx: 0 });
        } else {
          // Newly entering cards rise cleanly into their vacated slots after existing cards clear left
          card.style.transform = "translate3d(26px, 34px, 0) scale(0.93)";
          card.style.opacity = "0";
          enteringMeta.push({ card, isNew: true, newIdx: newCount });
          newCount += 1;
        }
      });

      // Flush once then play silky non-overlapping FLIP choreography
      const hasMovingCards = enteringMeta.some((m) => !m.isNew);
      void cardTrack.offsetWidth;
      enteringMeta.forEach(({ card, isNew, newIdx }, i) => {
        const baseNewDelay = hasMovingCards ? 95 : 25;
        const delay = isNew ? baseNewDelay + newIdx * 55 : i * 28;
        const dur = isNew ? "0.56s" : "0.62s";
        card.style.transition = `transform ${dur} cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, opacity 0.44s ease ${delay}ms`;
        card.style.transform = "";
        card.style.opacity = "";
      });

      setTimeout(() => {
        visibleCards.forEach((card) => {
          card.style.transition = "";
        });
      }, 860);
    }
  }

  function goToSlide(targetIndex, sourceCardEl = null) {
    if (isTransitioning || targetIndex === activeIndex) return;
    isTransitioning = true;

    const nextItem = items[targetIndex];
    const secRect = section.getBoundingClientRect();

    // Determine exact bounding box to expand FROM (clicked card or leading queue card)
    const originCard =
      sourceCardEl && !sourceCardEl.classList.contains("is-hidden-tail")
        ? sourceCardEl
        : cardTrack.querySelector(".module-card:not(.is-hidden-tail)");

    let clipStart = "inset(25% 10% 15% 58% round 16px)";
    if (originCard) {
      const r = originCard.getBoundingClientRect();
      const top = Math.max(0, r.top - secRect.top);
      const left = Math.max(0, r.left - secRect.left);
      const right = Math.max(0, secRect.right - r.right);
      const bottom = Math.max(0, secRect.bottom - r.bottom);
      clipStart = `inset(${top.toFixed(1)}px ${right.toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round 16px)`;
    }

    // 1. Prepare expanding full-bleed incoming background layer at exact card rect
    if (bgIncoming) {
      bgIncoming.style.transition = "none";
      bgIncoming.style.backgroundImage = `url("${nextItem.image}")`;
      bgIncoming.style.backgroundPosition = nextItem.imagePosition;
      bgIncoming.style.clipPath = clipStart;
      bgIncoming.style.transform = "scale(1.06)";
      bgIncoming.style.opacity = "1";
      void bgIncoming.offsetWidth;
    }

    // 2. Fade out left column copy briefly then swap and reveal in sync
    if (infoCol) infoCol.classList.add("is-swapping");

    activeIndex = targetIndex;
    updateIndicators(activeIndex);
    preloadNeighbors(activeIndex);

    // 3. Reorder right card queue with smooth FLIP glide
    renderCardQueue(activeIndex, true);

    // 4. Fire GPU-composited card-to-background clip-path expansion!
    requestAnimationFrame(() => {
      if (bgIncoming) {
        bgIncoming.style.transition =
          "clip-path 0.76s cubic-bezier(0.22, 1, 0.36, 1), transform 0.92s cubic-bezier(0.16, 1, 0.3, 1)";
        bgIncoming.style.clipPath = "inset(0px 0px 0px 0px round 0px)";
        bgIncoming.style.transform = "scale(1.015)";
      }
    });

    setTimeout(() => {
      applyInfoContent(nextItem, true);
      if (infoCol) infoCol.classList.remove("is-swapping");
    }, 170);

    // 5. Commit expanded background onto base layer cleanly after transition
    setTimeout(() => {
      if (bgBase) {
        bgBase.style.backgroundImage = `url("${nextItem.image}")`;
        bgBase.style.backgroundPosition = nextItem.imagePosition;
      }
      if (bgIncoming) {
        bgIncoming.style.transition = "none";
        bgIncoming.style.opacity = "0";
      }
      isTransitioning = false;
    }, 790);
  }

  // Click any card in the right-hand queue to expand it to full-bleed hero
  cardTrack.addEventListener("click", (e) => {
    const card = e.target.closest(".module-card");
    if (!card) return;
    const idx = Number.parseInt(card.dataset.itemIndex, 10);
    if (!Number.isNaN(idx)) {
      goToSlide(idx, card);
    }
  });

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const nextIdx = (activeIndex + 1) % total;
      const leadCard = cardTrack.querySelector(`.module-card[data-item-index="${nextIdx}"]`);
      goToSlide(nextIdx, leadCard);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const prevIdx = (activeIndex - 1 + total) % total;
      goToSlide(prevIdx, null);
    });
  }

  // Keyboard navigation when Section 2 is mostly in view
  document.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const rect = section.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.5 && rect.bottom > window.innerHeight * 0.5;
    if (!inView) return;

    if (e.key === "ArrowRight") {
      const nextIdx = (activeIndex + 1) % total;
      const leadCard = cardTrack.querySelector(`.module-card[data-item-index="${nextIdx}"]`);
      goToSlide(nextIdx, leadCard);
    } else {
      const prevIdx = (activeIndex - 1 + total) % total;
      goToSlide(prevIdx, null);
    }
  });

  // Initial mount
  const first = items[0];
  if (bgBase) {
    bgBase.style.backgroundImage = `url("${first.image}")`;
    bgBase.style.backgroundPosition = first.imagePosition;
  }
  applyInfoContent(first);
  renderCardQueue(0, false);
  preloadNeighbors(0);
}

/* =========================================================================
   4. SECTION 3: LABORATORY ASSISTANT TEAM (DRAG CAROUSEL + CLICK OVERLAY)
   ========================================================================= */
function getInitials(name) {
  return String(name || "")
    .split(" ")
    .slice(0, 2)
    .map((p) => (p[0] ? p[0].toUpperCase() : ""))
    .join("");
}

function renderAssistantsGrid() {
  const container = document.getElementById("asisten-grid");
  if (!container || typeof ASSISTANTS_LIST === "undefined") return;

  container.innerHTML = ASSISTANTS_LIST.map((assistant, idx) => {
    const photoHtml = assistant.photo
      ? `<img src="${assistant.photo}" alt="Photo of ${escapeHtml(assistant.name)}" loading="lazy" decoding="async" />`
      : `<span class="asisten-initials">${escapeHtml(getInitials(assistant.name))}</span>`;

    return `
      <div
        class="asisten-card"
        style="--card-idx: ${Math.min(idx, 9)}"
        tabindex="0"
        role="button"
        aria-expanded="false"
      >
        <div class="asisten-photo-wrap">${photoHtml}</div>
        <div class="asisten-info">
          <span>${escapeHtml(assistant.role)}</span>
          <strong>${escapeHtml(assistant.name)}</strong>
        </div>
        <div class="asisten-menu" role="menu">
          <span class="asisten-menu-title">CONTACT ${escapeHtml(assistant.name.toUpperCase())}</span>
          <a
            href="https://api.whatsapp.com/send/?phone=${encodeURIComponent(assistant.wa)}&text&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            class="asisten-contact-link link-wa"
          >WhatsApp</a>
          <a
            href="https://www.instagram.com/${encodeURIComponent(assistant.ig)}/"
            target="_blank"
            rel="noopener noreferrer"
            class="asisten-contact-link link-ig"
          >Instagram</a>
        </div>
      </div>
    `;
  }).join("");
}

function initAssistantsCarouselAndMenu() {
  const track = document.getElementById("asisten-grid");
  if (!track) return;

  const prevBtn = document.getElementById("asisten-prev");
  const nextBtn = document.getElementById("asisten-next");
  const getScrollStep = () => {
    const firstCard = track.querySelector(".asisten-card");
    if (!firstCard) return 190;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 16;
    return firstCard.offsetWidth + gap;
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: getScrollStep(), behavior: "smooth" });
    });
  }

  // Desktop click-and-drag horizontal scrolling
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let draggedDistance = 0;

  track.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || e.target.closest("a")) return;
    isDown = true;
    draggedDistance = 0;
    startX = e.pageX - track.offsetLeft;
    startScrollLeft = track.scrollLeft;
    track.classList.add("is-dragging");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    const x = e.pageX - track.offsetLeft;
    const walk = x - startX;
    draggedDistance = Math.abs(walk);
    if (draggedDistance > 4) {
      e.preventDefault();
      track.scrollLeft = startScrollLeft - walk * 1.15;
    }
  });

  window.addEventListener("mouseup", () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove("is-dragging");
    if (draggedDistance > 6) {
      track.dataset.justDragged = "1";
      setTimeout(() => {
        delete track.dataset.justDragged;
      }, 80);
    }
  });

  // Click card to reveal frosted glass WhatsApp / Instagram contact menu
  const cards = track.querySelectorAll(".asisten-card");
  function closeAll() {
    cards.forEach((card) => {
      card.classList.remove("is-open");
      card.setAttribute("aria-expanded", "false");
    });
  }

  cards.forEach((card) => {
    const toggleCard = (e) => {
      if (e.target.closest("a")) return;
      if (track.dataset.justDragged === "1") return;
      const alreadyOpen = card.classList.contains("is-open");
      closeAll();
      if (!alreadyOpen) {
        card.classList.add("is-open");
        card.setAttribute("aria-expanded", "true");
      }
    };

    card.addEventListener("click", toggleCard);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCard(e);
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".asisten-card")) closeAll();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });
}

/* =========================================================================
   5. MODULE ROOM PAGE (acara.html?id=01..08) — PASSWORD GATE & CONTENT
   ========================================================================= */
function initModuleRoomPage() {
  if (!document.body.classList.contains("page-module-room") || typeof MODULES_LIST === "undefined") {
    return;
  }

  // Flag module room visit so returning to Home via any method (Back button, swipe back, logo)
  // triggers the 0.5s logo transition veil cleanly
  try {
    sessionStorage.setItem("mpd_from_module", "1");
  } catch (_) {}

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id") || MODULES_LIST[0].id;
  let currentIndex = MODULES_LIST.findIndex((m) => m.id === requestedId);
  if (currentIndex === -1) currentIndex = 0;

  const mod = MODULES_LIST[currentIndex];
  const prevMod = currentIndex > 0 ? MODULES_LIST[currentIndex - 1] : null;
  const nextMod = currentIndex < MODULES_LIST.length - 1 ? MODULES_LIST[currentIndex + 1] : null;
  const romanLabel = mod.roman || mod.id;

  document.title = `Protected: Module ${romanLabel} — Mine Plan Design Laboratory`;

  const backdrop = document.getElementById("room-backdrop");
  if (backdrop && mod.image) {
    backdrop.style.backgroundImage = `url("${mod.image}")`;
  }

  const headerTitle = document.getElementById("room-header-title");
  if (headerTitle) headerTitle.textContent = `Module ${mod.id}`;

  const codeBadge = document.getElementById("room-code-badge");
  if (codeBadge) codeBadge.textContent = `MODULE ${mod.id}`;

  // Module Switcher Bar (01 - 08)
  const switcherEl = document.getElementById("room-switcher");
  if (switcherEl) {
    switcherEl.innerHTML =
      `<span class="room-switcher-label">MODULES:</span>` +
      MODULES_LIST.map((item, idx) => {
        const activeClass = item.id === mod.id ? " is-active" : "";
        return `<a href="acara.html?id=${encodeURIComponent(item.id)}" class="room-switch-pill${activeClass}" style="--pill-i: ${idx}" title="Module ${escapeHtml(item.id)}: ${escapeHtml(item.title)}">${escapeHtml(item.id)}</a>`;
      }).join("");
  }

  function unlockAndPopulateRoom() {
    document.title = `Module ${mod.id}: ${mod.title} — Mine Plan Design Laboratory`;

    const heroEl = document.getElementById("room-hero");
    if (heroEl) {
      heroEl.innerHTML = `
        <div class="room-hero-copy">
          <div class="room-hero-meta">
            <span class="room-pill room-pill-gold">MODULE ${escapeHtml(mod.id)}</span>
          </div>
          <h1 class="room-hero-title">${escapeHtml(mod.title)}</h1>
          <p class="room-hero-desc">${escapeHtml(mod.narrative)}</p>
        </div>
        <div class="room-hero-visual">
          <img src="${mod.image}" alt="Module ${escapeHtml(mod.id)}: ${escapeHtml(mod.title)}" />
        </div>
      `;
    }

    const resourcesEl = document.getElementById("room-resources");
    if (resourcesEl) {
      resourcesEl.innerHTML = (mod.resources || [])
        .map(
          (file) => `
          <a
            href="${file.link}"
            target="_blank"
            rel="noopener noreferrer"
            class="room-doc-card reveal"
          >
            <h3>${escapeHtml(file.title)}</h3>
            <p>${escapeHtml(file.description)}</p>
            <span class="room-doc-cta">${escapeHtml(file.cta || "Open Link")} &rarr;</span>
          </a>
        `
        )
        .join("");
    }

    const objectivesEl = document.getElementById("room-objectives");
    if (objectivesEl) {
      objectivesEl.innerHTML = (mod.objectives || []).map((o) => `<li>${escapeHtml(o)}</li>`).join("");
    }

    const stepsEl = document.getElementById("room-steps");
    if (stepsEl) {
      stepsEl.innerHTML = (mod.steps || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("");
    }

    const noteEl = document.getElementById("room-note-text");
    if (noteEl) {
      noteEl.textContent =
        mod.note || "Please contact your laboratory assistant if you encounter technical issues during this session.";
    }

    const footerNavEl = document.getElementById("room-footer-nav");
    if (footerNavEl) {
      const prevHtml = prevMod
        ? `<a href="acara.html?id=${encodeURIComponent(prevMod.id)}" class="room-nav-card">
             <span class="room-nav-dir">&larr; Previous Module</span>
             <strong>Module ${escapeHtml(prevMod.id)}: ${escapeHtml(prevMod.title)}</strong>
           </a>`
        : `<div></div>`;

      const caseLink =
        typeof CASE_STUDY_ITEM !== "undefined" && CASE_STUDY_ITEM.link
          ? CASE_STUDY_ITEM.link
          : "index.html#modules";

      const nextHtml = nextMod
        ? `<a href="acara.html?id=${encodeURIComponent(nextMod.id)}" class="room-nav-card room-nav-next">
             <span class="room-nav-dir">Next Module &rarr;</span>
             <strong>Module ${escapeHtml(nextMod.id)}: ${escapeHtml(nextMod.title)}</strong>
           </a>`
        : `<a href="${caseLink}" target="_blank" rel="noopener noreferrer" class="room-nav-card room-nav-next">
             <span class="room-nav-dir">Proceed to Capstone &rarr;</span>
             <strong>Integrated Mine Planning Case Study</strong>
           </a>`;

      footerNavEl.innerHTML = `${prevHtml}${nextHtml}`;
    }

    const gateEl = document.getElementById("room-gate");
    const protectedEl = document.getElementById("room-protected-content");
    if (gateEl) gateEl.hidden = true;
    if (protectedEl) {
      protectedEl.hidden = false;
      const reveals = Array.from(protectedEl.querySelectorAll(".reveal"));
      reveals.forEach((el, idx) => {
        el.style.setProperty("--reveal-delay", `${idx * 85}ms`);
        el.classList.remove("is-visible");
      });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          reveals.forEach((el) => el.classList.add("is-visible"));
        });
      });
    }
    if (lenisInstance) lenisInstance.resize();
  }

  // Password Gate Logic
  const gateEl = document.getElementById("room-gate");
  const gateTitle = document.getElementById("room-gate-title");
  const gateForm = document.getElementById("room-gate-form");
  const passwordInput = document.getElementById("room-password-input");
  const gateError = document.getElementById("room-gate-error");

  if (!gateEl || !gateForm || !passwordInput) {
    unlockAndPopulateRoom();
    return;
  }

  if (gateTitle) gateTitle.textContent = `Protected: Module ${romanLabel}`;
  passwordInput.focus();

  passwordInput.addEventListener("input", () => {
    passwordInput.classList.remove("is-invalid");
  });

  gateForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = passwordInput.value.trim();
    const expected = String(mod.password ?? "");

    if (entered === expected) {
      passwordInput.classList.remove("is-invalid");
      if (gateError) gateError.hidden = true;
      unlockAndPopulateRoom();
    } else {
      passwordInput.classList.add("is-invalid");
      if (gateError) {
        gateError.textContent = entered
          ? `Incorrect password for Module ${romanLabel}. Please try again.`
          : `Please enter the password for Module ${romanLabel}.`;
        gateError.hidden = false;
      }
      gateEl.classList.remove("is-shake");
      void gateEl.offsetWidth;
      gateEl.classList.add("is-shake");
      passwordInput.select();
    }
  });
}

/* =========================================================================
   6. SCROLL REVEAL OBSERVER
   ========================================================================= */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* =========================================================================
   BOOTSTRAP
   ========================================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year-now");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const hasTransitionOverlay = Boolean(document.getElementById("page-transition-overlay"));

  initHeroVideoOptimizer();
  initModulesSlider();
  renderAssistantsGrid();
  initAssistantsCarouselAndMenu();
  initModuleRoomPage();
  const triggerHeroReveal = initFlowChoreography(hasTransitionOverlay);
  initPageTransitionOverlay(triggerHeroReveal);
  initScrollReveal();
  initLenisAndScrollEffects();
});
