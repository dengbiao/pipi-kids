(() => {
  // 1. Theme Toggle (Dark Living-Room Teal <-> Light Warm Cream)
  const themeBtn = document.getElementById("themeToggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("pipi-pages-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  const syncThemeIcon = () => {
    const isLight = root.getAttribute("data-theme") === "light";
    if (themeBtn) themeBtn.textContent = isLight ? "🌙" : "☀️";
  };
  syncThemeIcon();
  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("pipi-pages-theme", next);
    syncThemeIcon();
  });

  // 2. Hero Smart TV Quick Scene Switcher
  const heroImg = document.getElementById("heroScreenImg");
  const scenePills = document.querySelectorAll(".scene-pill");
  scenePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      scenePills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const src = pill.getAttribute("data-hero-src");
      const lbIdx = pill.getAttribute("data-lightbox-idx");
      if (heroImg && src) {
        heroImg.style.opacity = "0.4";
        setTimeout(() => {
          heroImg.src = src;
          if (lbIdx !== null) heroImg.setAttribute("data-lightbox-index", lbIdx);
          heroImg.style.opacity = "1";
        }, 90);
      }
    });
  });

  // 3. 8-Workflow Interactive Gallery
  const galleryTabs = Array.from(document.querySelectorAll(".gallery-tab"));
  const gallerySlides = Array.from(document.querySelectorAll(".gallery-slide"));
  let activeSlide = 0;

  const showGallerySlide = (idx) => {
    activeSlide = (idx + gallerySlides.length) % gallerySlides.length;
    galleryTabs.forEach((tab, i) => {
      const on = i === activeSlide;
      tab.classList.toggle("active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    gallerySlides.forEach((slide, i) => {
      slide.classList.toggle("active", i === activeSlide);
    });
  };

  galleryTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => showGallerySlide(idx));
  });

  // 4. All-10 @2x Retina Lightbox
  const LIGHTBOX_ITEMS = [
    { src: "./assets/01-home-shelf.png", zh: "01 / 10 · 儿童纯净首页（深蓝绿护眼底色 + 暖金遥控焦点）", en: "01 / 10 · Calm Child Homepage (Deep Teal & Warm Gold Focus)" },
    { src: "./assets/02-library-plan.png", zh: "02 / 10 · 系列剧集列表与分组学习计划横幅（含单集完播次数角标）", en: "02 / 10 · Series Library with Grouped Learning Plan Banner & Play Counts" },
    { src: "./assets/03-player-episodes.png", zh: "03 / 10 · 全屏无遮挡播放与右侧真实缩略图选集抽屉", en: "03 / 10 · Fullscreen Player & Right-Side Episode Thumbnail Drawer" },
    { src: "./assets/04-game-listen-find.png", zh: "04 / 10 · Listen & Find 原片级英语听音识图游戏", en: "04 / 10 · Listen & Find Video-Grounded English Game" },
    { src: "./assets/05-parent-baidu.png", zh: "05 / 10 · 家长空间：本地 U 盘与百度网盘双源目录管理", en: "05 / 10 · Parent Space: Local USB & Baidu Netdisk Dual-Source Catalog" },
    { src: "./assets/06-baidu-qr-auth.png", zh: "06 / 10 · 电视端百度网盘手机扫码安全授权（限定专属目录）", en: "06 / 10 · Phone QR Code Authorization for Scoped Cloud Folder" },
    { src: "./assets/07-parent-learning-plan.png", zh: "07 / 10 · 家长空间：按末级目录配置每组集数、学习天数与今日复习", en: "07 / 10 · Parent Space: Grouped Learning Plan & Daily Review Setup" },
    { src: "./assets/08-parent-time-control.png", zh: "08 / 10 · 家长空间：四维防沉迷时长规则、临时加时与到点播完本集", en: "08 / 10 · Parent Space: Time Limits, Bonus Minutes & Finish-Episode Switch" },
    { src: "./assets/09-rest-reminder.png", zh: "09 / 10 · 每日轮换「暖心学姐」离线自然语音休息页", en: "09 / 10 · Daily Rotating Offline Human-Voice Rest Screen" },
    { src: "./assets/10-tv-activation.png", zh: "10 / 10 · 首次启动 8 位激活码电视遥控器绑定界面", en: "10 / 10 · First-Launch 8-Digit TV Remote Activation Screen" }
  ];

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");
  const lbPrev = document.getElementById("lightboxPrev");
  const lbNext = document.getElementById("lightboxNext");
  let lbIndex = 0;
  let currentLang = "zh";

  const renderLightbox = () => {
    const item = LIGHTBOX_ITEMS[lbIndex];
    if (!item || !lbImg || !lbCap) return;
    lbImg.src = item.src;
    lbImg.alt = currentLang === "en" ? item.en : item.zh;
    lbCap.textContent = currentLang === "en" ? item.en : item.zh;
  };

  const openLightbox = (idx) => {
    lbIndex = (idx + LIGHTBOX_ITEMS.length) % LIGHTBOX_ITEMS.length;
    renderLightbox();
    lightbox?.classList.add("open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".zoomable").forEach((img) => {
    img.addEventListener("click", () => {
      const idx = Number(img.getAttribute("data-lightbox-index") || 0);
      openLightbox(idx);
    });
  });

  lbClose?.addEventListener("click", closeLightbox);
  lbPrev?.addEventListener("click", () => {
    lbIndex = (lbIndex - 1 + LIGHTBOX_ITEMS.length) % LIGHTBOX_ITEMS.length;
    renderLightbox();
  });
  lbNext?.addEventListener("click", () => {
    lbIndex = (lbIndex + 1) % LIGHTBOX_ITEMS.length;
    renderLightbox();
  });
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox?.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") lbPrev?.click();
      if (e.key === "ArrowRight") lbNext?.click();
      return;
    }
    if (e.key === "ArrowLeft") showGallerySlide(activeSlide - 1);
    if (e.key === "ArrowRight") showGallerySlide(activeSlide + 1);
  });

  // 5. Copy SHA-256 Button
  const toast = document.getElementById("copyToast");
  let toastTimer = null;
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(val);
        if (toast) {
          toast.textContent = currentLang === "en" ? "Copied SHA-256 to clipboard" : "已复制 SHA-256 校验值";
          toast.classList.add("visible");
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => toast.classList.remove("visible"), 1800);
        }
      } catch {}
    });
  });

  // 6. Bilingual Switcher (zh-CN <-> EN)
  const dict = {
    en: {
      "nav.version": "v1.0.30 Release",
      "nav.gallery": "Gallery",
      "nav.features": "Features",
      "nav.compare": "Compare",
      "nav.install": "Setup & Activate",
      "nav.faq": "FAQ",
      "nav.download": "Download APK",
      "hero.eyebrow": "Built for Living-Room Android TV · Zero Ads & Zero Algorithms · Parent-Curated Library",
      "hero.title": "Turn Your Family TV into a Calm World for Little Explorers",
      "hero.subtitle": "Soothing deep-teal canvas with warm-gold remote focus. Automatically organizes family videos, audio, and PDF picture books from <strong>USB drives</strong> or <strong>Baidu Netdisk</strong>—complete with <strong>grouped learning plans</strong>, <strong>video-grounded English games</strong>, and <strong>gentle human-voice rest reminders</strong>.",
      "hero.ctaDownload": "Download TV APK (v1.0.30)",
      "hero.ctaGallery": "Explore 10 @2x Retina Screens ↓",
      "hero.ctaActivate": "Setup & 8-Digit Activation",
      "spec.android": "Android 5.0+ TVs & Boxes",
      "spec.remote": "100% D-Pad + OK Remote Friendly",
      "spec.readonly": "Read-Only Media Protection",
      "spec.offline": "Works Offline with Bundled Voice",
      "hero.stageLabel": "Live TV Interface Preview (Click any screen for 2560×1440 @2x Lightbox)",
      "hero.tab0": "Child Home",
      "hero.tab1": "Learning Plan",
      "hero.tab2": "Episode Drawer",
      "hero.tab3": "English Game",
      "hero.tab4": "Time Limits",
      "remote.move": "Move Gold Focus",
      "remote.ok": "Open / Play & Pause",
      "remote.menu": "Open Episode Drawer",
      "remote.back": "Step Back Calmly",
      "gallery.eyebrow": "RETINA PRODUCT GALLERY",
      "gallery.title": "Eight Core Workflows, Captured at @2x Retina",
      "gallery.desc": "From the calm 3-card child shelf, learning-plan progress banner, and right-side episode drawer to PIN-protected cloud sync and gentle rest prompts.",
      "g.tab0": "01 · Calm Home",
      "g.tab1": "02 · Learning Plan",
      "g.tab2": "03 · Player Drawer",
      "g.tab3": "04 · Listen & Find",
      "g.tab4": "05 · Cloud Catalog",
      "g.tab5": "06 · Plan Rules",
      "g.tab6": "07 · Time Control",
      "g.tab7": "08 · Rest Voice",
      "s0.tag": "Deep-Teal & Warm-Gold Palette",
      "s0.title": "Three-Card Widescreen Shelf with Zero Distractions",
      "s0.desc": "Tuned for comfortable evening TV viewing (#203B3F surface + #E8C67A focus ring) so a 4-year-old can navigate independently with just directional arrows.",
      "s0.p1": "Read-only cumulative watch-time badge on every cover, plus series guide & direct folder browse",
      "s0.p2": "Reviewed topic keywords and a quiet Game Test button right beside each supported series",
      "s0.p3": "Automatic non-black frame cover extraction and smooth horizontal scrolling beyond 3 series",
      "s1.tag": "Structured Language Immersion",
      "s1.title": "Pinned Header, Learning-Plan Banner & Play-Count Badges",
      "s1.desc": "When a learning plan is enabled, only the active episode group is shown—encouraging meaningful repetition rather than binge-watching.",
      "s1.p1": "Warm-gold banner displays current episode group, study days completed, and next-group unlock status",
      "s1.p2": "Per-episode play count increments only after watching at least 50% of real playback time",
      "s1.p3": "Two-line readable titles with one line of audio-verified topic tags",
      "s2.tag": "Three-Layer Remote Ergonomics",
      "s2.title": "Distraction-Free Fullscreen Canvas & Right Episode Drawer",
      "s2.desc": "Videos open directly into clean fullscreen. Press OK to pause/resume; press Menu (or Down) to open the right-hand episode drawer.",
      "s2.p1": "Right drawer shows real frame thumbnails, durations, play counts, titles, and topics side-by-side with video",
      "s2.p2": "Supports audio-only screen-dim listening and 480P / 720P / Original quality switching for Baidu Netdisk",
      "s2.p3": "Switching episodes preserves daily/session budgets; end-of-queue shows a calm completion screen",
      "s3.tag": "Authentic Scene Stills & Prompts",
      "s3.title": "Watch First, Play Together: Listen & Find English Quiz",
      "s3.desc": "Every prompt and picture choice comes directly from the actual episodes your child watches—playable with Left/Right and OK.",
      "s3.p1": "100 curated questions across Big Muzzy (3 sets × 20), WOW English (20), and Guli (20)",
      "s3.p2": "Offline 0.85× clear English voice; correct answers advance automatically after audio finishes",
      "s3.p3": "Wrong choices show a clear red ring and × badge, speaking “You are wrong. This is …” for gentle retries",
      "s4.tag": "No Constant USB Swapping",
      "s4.title": "Dual-Source Local USB + Baidu Netdisk Auto-Catalog",
      "s4.desc": "Organize folders on your phone and sync straight to the TV shelf while keeping USB and cloud libraries cleanly separated.",
      "s4.p1": "Edit titles with TV IME, set language for English stats, hide or remove entries without touching source files",
      "s4.p2": "Bulk cleanup & one-click restore keep watch history, review progress, and statistics intact",
      "s4.p3": "Hardware-backed Android Keystore encryption for cloud credentials",
      "s5.tag": "Customizable Repetition Rhythm",
      "s5.title": "Per-Folder Group Size, Study Days & One-Click Daily Review",
      "s5.desc": "Configure planned immersion or free viewing independently for any leaf folder in Parent Space.",
      "s5.p1": "Flexible 1–10 episodes per group and 1–10 days per group; advances the next calendar day once met",
      "s5.p2": "Pick any previously studied group for Today's Review; automatically resumes normal plan tomorrow",
      "s5.p3": "Independent progress tracking across seasons and subfolders",
      "s6.tag": "Firm Boundaries Without Tears",
      "s6.title": "Instant-Save Time Limits & “Finish Current Episode”",
      "s6.desc": "Settings save automatically on confirmation and recalculate remaining time immediately without resetting today's usage.",
      "s6.p1": "Daily cap, session cap, rest interval, and allowed hours across local media, cloud streams, and games",
      "s6.p2": "“Finish episode at limit” lets the current episode end naturally before transitioning to rest",
      "s6.p3": "One-click temporary bonus minutes for weekends without altering baseline rules",
      "s7.tag": "Bundled Offline Human Voice",
      "s7.title": "31 Daily Rotating Warm Voice Prompts for Rest Time",
      "s7.desc": "Even pre-readers understand when screen time is over—spoken clearly in a warm, natural Mandarin voice.",
      "s7.p1": "31 concise prompts (≤15 characters) rotate by local calendar date and stay consistent all day",
      "s7.p2": "Bundled offline in the APK—no internet connection or system TTS engine required",
      "s7.p3": "Shows remaining rest minutes clearly and stops audio immediately when exiting",
      "features.eyebrow": "DESIGNED FOR REAL FAMILIES",
      "features.title": "Crafted for Real Living-Room Televisions",
      "features.desc": "Tested from legacy Android 5 WebViews to modern 85-inch 4K smart TVs.",
      "f1.title": "100% Parent-Owned Content",
      "f1.desc": "Zero commercial course ads, short-video feeds, or algorithmic recommendations. Only folders you select appear on screen.",
      "f2.title": "Baidu Netdisk + Multi-USB",
      "f2.desc": "Up to 16 deduplicated local scan roots plus QR-linked Baidu Netdisk streaming from the scoped PiPi Classroom folder.",
      "f3.title": "Grouped Plan & Daily Review",
      "f3.desc": "Pace new episodes across days for deeper familiarity, with one-click review of any completed group.",
      "f4.title": "100 Video-Grounded Quiz Items",
      "f4.desc": "Big Muzzy (60), WOW (20), and Guli (20) using real episode stills and configurable 0–5 round unlock thresholds.",
      "f5.title": "Honest Watch-Time Analytics",
      "f5.desc": "Excludes pauses, buffering, backgrounding, and seeks—tracking true English video immersion and per-episode completions.",
      "f6.title": "Deep Smart-TV Compatibility",
      "f6.desc": "Verified on Hisense VIDAA (HOME target guard & standby wake), Xiaomi TV playback, and Android 5/6 Let's Encrypt root certs.",
      "compare.eyebrow": "WHY PIPI KIDS",
      "compare.title": "Why Not Standard TV Kids Modes or File Managers?",
      "install.eyebrow": "GET STARTED IN 3 MINUTES",
      "install.title": "Three Steps to Set Up on Your Family TV",
      "install.desc": "Trial and lifetime editions share the same signed release APK—in-place updates preserve all progress and settings.",
      "dl.title": "Download Official Signed Android TV APK",
      "dl.copySha": "Copy SHA-256",
      "dl.primaryBtn": "Download TV APK (v1.0.30)",
      "dl.note": "Connect online once on first launch to enter your 8-digit activation code",
      "step1.title": "8-Digit Remote Activation with 90-Day Offline Grace",
      "step2.title": "Plug in USB or Scan QR for Scoped Cloud Sync",
      "faq.title": "Frequently Asked Questions",
      "footer.tagline": "Leave quiet time for curiosity, and warm company beyond the screen.",
      "footer.copy": "PiPi Kids v1.0.30 · Privacy-First · Read-Only Media Design · Zero Ad/Tracking SDKs"
    }
  };

  const zhCache = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    zhCache[el.getAttribute("data-i18n")] = el.innerHTML;
  });

  const langBtn = document.getElementById("langToggle");
  langBtn?.addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    langBtn.textContent = currentLang === "zh" ? "EN" : "中";
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (currentLang === "en" && dict.en[k]) {
        el.innerHTML = dict.en[k];
      } else if (zhCache[k]) {
        el.innerHTML = zhCache[k];
      }
    });
    if (lightbox?.classList.contains("open")) renderLightbox();
  });
})();
