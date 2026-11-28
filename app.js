(() => {
  const root = document.documentElement;
  let currentLang = "zh";

  // 1. Theme Switcher (Dark Living-Room <-> Light Warm Cream) with Crisp Vector Icons
  const themeBtn = document.getElementById("themeToggle");
  const iconSun = document.getElementById("iconSun");
  const iconMoon = document.getElementById("iconMoon");
  const savedTheme = localStorage.getItem("pipi-pages-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  const syncThemeIcon = () => {
    const isLight = root.getAttribute("data-theme") === "light";
    if (iconSun) iconSun.style.display = isLight ? "none" : "block";
    if (iconMoon) iconMoon.style.display = isLight ? "block" : "none";
  };
  syncThemeIcon();

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("pipi-pages-theme", next);
    syncThemeIcon();
  });

  // 2. Scene 6 Interactive Parent Panel Switcher (Time Limits <-> Learning Plan)
  const parentShot = document.getElementById("parentSwitchShot");
  document.querySelectorAll(".mini-ui-toggle").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const src = btn.getAttribute("data-parent-shot");
      const cap = btn.getAttribute("data-parent-cap");
      document.querySelectorAll(".mini-ui-toggle").forEach((b) => b.classList.toggle("active", b === btn));
      if (parentShot && src) {
        parentShot.src = src;
        if (cap) parentShot.setAttribute("data-caption", cap);
      }
    });
  });

  // 3. Cinematic 3D Theater Stage + Dynamic Ambilight + 60fps Auto-Reel
  const scenesData = {
    zh: [
      {
        badge: "01 / 07 · 独立选片",
        title: "打开电视只有熟悉的动画，没有乱七八糟的推荐",
        desc: "深蓝绿低饱和底色配合单一暖金焦点框，不识字的小朋友也能看图自己选片。右上角静静记录每个系列的累计浸泡时长，绝不弹出任何会员充值或陌生短视频。",
        chips: ["零广告零推荐流", "自动提取非黑场封面", "方向键 + OK 极简盲操", "支持 TXT 系列导览"]
      },
      {
        badge: "02 / 07 · 分组慢学",
        title: "每天只开放当前这一组，好内容值得反复看熟",
        desc: "开启学习计划后，列表只呈现当组剧集，避免孩子一晚上走马观花刷完几十集。顶部横幅清晰提示已学天数与下一组开放时间，每集看满一半才记 1 次有效播放。",
        chips: ["按组稳步解锁", "单集真实次数统计", "双行完整标题", "音轨核对主题词"]
      },
      {
        badge: "03 / 07 · 看图选集",
        title: "全屏播放零遮挡，右侧看缩略图直观换集",
        desc: "进入播放直接铺满纯净画面，不留刺眼顶栏。按确认键暂停/继续，按菜单键或下方向键呼出右侧竖排选集抽屉——边看左边画面，边按上下键挑选剧集，还支持熄屏「只听」模式。",
        chips: ["三层极简遥控逻辑", "真实视频帧缩略图", "支持关屏纯听音频", "播完温和提示不黑屏"]
      },
      {
        badge: "04 / 07 · 听音玩游戏",
        title: "看完动画顺手玩一局，把输入自然变成理解",
        desc: "所有题目与三张选项图均取自孩子刚看过的原片剧照与真实台词。离线慢速清晰英文女声发问，答对播完语音自动进入下一题；答错亮起红圈说出所选画面，温和引导再试一次。",
        chips: ["Big Muzzy 60 题", "WOW & 古力各 20 题", "离线慢速清晰女声", "可设看满几遍解锁"]
      },
      {
        badge: "05 / 07 · 温柔休息",
        title: "31 句真人「暖心学姐」语音，不识字也听得懂约定",
        desc: "到时自动切入安静的休息画面，每天按日历轮换一句 15 字以内的亲切女声提醒：“该休息啦，听听窗外的声音吧。”配合「到点播完本集」，让孩子心平气和放下遥控器。",
        chips: ["31 句日常女声轮换", "离线内置免联网", "清晰显示剩余休息分钟", "退出立即安静停播"]
      },
      {
        badge: "06 / 07 · 网盘同步",
        title: "手机百度网盘扫一扫，新动画不用反复拔插 U 盘",
        desc: "在手机网盘整理好英文动画或 PDF 绘本，电视端扫码即可同步成首页系列，支持 480P、720P 与原画切换；严格限定读取「皮皮课堂」专属目录，绝不触碰私人相册与文件。",
        chips: ["手机扫码即连", "本地与网盘双源独立", "专属目录隐私隔离", "误删入口一键恢复"]
      },
      {
        badge: "07 / 07 · 家长掌控",
        title: "四位密码守护幕后：定好规则，剩下的放心交给它",
        desc: "每日上限、单次上限、休息间隔与可用时段确认即自动保存，返回首页绝不重置当天已用额度；周末可一键「临时加时」，也可随时切回电视原生系统桌面。",
        chips: ["选完自动静默保存", "到点播完本集开关", "周末一键临时加时", "一键回电视原生桌面"]
      }
    ],
    en: [
      {
        badge: "01 / 07 · INDEPENDENT BROWSING",
        title: "Only Familiar Favorites—Zero Ads or Algorithmic Feeds",
        desc: "A soothing deep-teal canvas with a single warm-gold focus ring lets pre-readers pick shows by themselves, while quietly tracking cumulative watch time on each cover.",
        chips: ["Zero Ads & Feeds", "Smart Non-Black Covers", "D-Pad + OK Simplicity", "Series Story Guides"]
      },
      {
        badge: "02 / 07 · PACED IMMERSION",
        title: "One Episode Group at a Time for Meaningful Repetition",
        desc: "Instead of binge-watching 30 episodes in one night, grouped plans unlock new episodes only after studying the current set across your chosen number of days.",
        chips: ["Grouped Unlocking", "50%+ Honest Play Count", "Two-Line Full Titles", "Verified Topic Tags"]
      },
      {
        badge: "03 / 07 · VISUAL EPISODE DRAWER",
        title: "Distraction-Free Fullscreen with Side-by-Side Episode Previews",
        desc: "Videos open straight into clean fullscreen. Press Menu or Down to slide out real scene thumbnails, durations, and topics—plus an audio-only screen-dim mode.",
        chips: ["3-Layer Remote Flow", "Real Frame Thumbnails", "Listen-Only Mode", "Calm Completion Screen"]
      },
      {
        badge: "04 / 07 · LISTEN & FIND QUIZ",
        title: "Playful English Listening Grounded in the Exact Show They Watched",
        desc: "100 curated questions using real character stills from Big Muzzy, WOW English, and Guli. Clear offline English prompts advance automatically on correct answers.",
        chips: ["Big Muzzy 60 Items", "WOW & Guli 40 Items", "Offline Clear Voice", "Watch-to-Unlock Option"]
      },
      {
        badge: "05 / 07 · GENTLE REST TIME",
        title: "Warm Human-Voice Reminders Even Pre-Readers Understand",
        desc: "31 rotating everyday Mandarin voice prompts gently invite kids to look outside and rest their eyes—paired with 'Finish current episode' to end screen time without tears.",
        chips: ["31 Daily Voice Prompts", "100% Offline Audio", "Clear Rest Countdown", "Tear-Free Transitions"]
      },
      {
        badge: "06 / 07 · CLOUD & USB SYNC",
        title: "Scan Once with Your Phone—No More Constant USB Swapping",
        desc: "Sync folders straight from Baidu Netdisk (with 480P/720P/Original streaming) alongside local USB drives, strictly scoped to the dedicated PiPi Classroom folder.",
        chips: ["Phone QR Pairing", "Dual USB + Cloud", "Scoped Privacy Folder", "Non-Destructive Cleanup"]
      },
      {
        badge: "07 / 07 · EFFORTLESS PARENTING",
        title: "PIN-Protected Peace of Mind: Set Boundaries Once, Relax Every Day",
        desc: "Daily caps, session limits, rest intervals, and allowed hours save automatically on selection—with one-click weekend bonus time and instant return to system TV home.",
        chips: ["Instant Auto-Save", "Finish-Episode Toggle", "One-Click Bonus Time", "Return to Native TV"]
      }
    ]
  };

  const cards = Array.from(document.querySelectorAll(".cinema-card"));
  const chapterTabs = Array.from(document.querySelectorAll(".chapter-tab"));
  const reelDots = Array.from(document.querySelectorAll(".reel-dot"));
  const prevBtn = document.getElementById("cinemaPrev");
  const nextBtn = document.getElementById("cinemaNext");
  const playToggle = document.getElementById("reelPlayToggle");
  const playIcon = document.getElementById("reelPlayIcon");
  const theaterDimBtn = document.getElementById("theaterDimBtn");
  const zoomCurrentBtn = document.getElementById("zoomCurrentBtn");
  const stageWrap = document.getElementById("cinemaStageWrap");

  const storyBox = document.getElementById("cinemaStoryBox");
  const storyBadge = document.getElementById("storyBadge");
  const storyTitle = document.getElementById("storyTitle");
  const storyDesc = document.getElementById("storyDesc");
  const storyChips = document.getElementById("storyChips");

  const totalSlides = cards.length;
  let activeIndex = 0;
  let isPlaying = true;
  let isHoverPaused = false;
  let elapsedMs = 0;
  const REEL_DURATION_MS = 6200;
  let lastTick = performance.now();

  const computeCircularOffset = (index, active, count) => {
    let diff = index - active;
    const half = Math.floor(count / 2);
    if (diff > half) diff -= count;
    if (diff < -half) diff += count;
    return Math.max(-3, Math.min(3, diff));
  };

  const renderStoryText = (idx) => {
    const list = scenesData[currentLang] || scenesData.zh;
    const item = list[idx];
    if (!item) return;
    if (storyBadge) storyBadge.textContent = item.badge;
    if (storyTitle) storyTitle.textContent = item.title;
    if (storyDesc) storyDesc.textContent = item.desc;
    if (storyChips) {
      storyChips.innerHTML = item.chips.map((c) => `<span class="meta-chip">${c}</span>`).join("");
    }
  };

  const goToSlide = (idx, resetTimer = true) => {
    activeIndex = ((idx % totalSlides) + totalSlides) % totalSlides;
    if (resetTimer) elapsedMs = 0;

    cards.forEach((card, i) => {
      const pos = computeCircularOffset(i, activeIndex, totalSlides);
      card.setAttribute("data-pos", String(pos));
    });

    const activeCard = cards[activeIndex];
    if (activeCard) {
      const a1 = activeCard.getAttribute("data-aura1") || "#e8c67a";
      const a2 = activeCard.getAttribute("data-aura2") || "#2b8a7e";
      root.style.setProperty("--aura-1", a1);
      root.style.setProperty("--aura-2", a2);
    }

    chapterTabs.forEach((tab, i) => tab.classList.toggle("active", i === activeIndex));
    reelDots.forEach((dot, i) => {
      dot.classList.toggle("active", i === activeIndex);
      dot.style.setProperty("--reel-progress", i === activeIndex ? (isPlaying ? "8%" : "100%") : "0%");
    });

    if (storyBox) {
      storyBox.classList.add("switching");
      setTimeout(() => {
        renderStoryText(activeIndex);
        storyBox.classList.remove("switching");
      }, 140);
    }
  };

  cards.forEach((card, i) => {
    card.addEventListener("click", () => {
      if (Number(card.getAttribute("data-pos")) !== 0) {
        goToSlide(i, true);
      }
    });
  });

  chapterTabs.forEach((tab, i) => tab.addEventListener("click", () => goToSlide(i, true)));
  reelDots.forEach((dot, i) => dot.addEventListener("click", () => goToSlide(i, true)));
  prevBtn?.addEventListener("click", () => goToSlide(activeIndex - 1, true));
  nextBtn?.addEventListener("click", () => goToSlide(activeIndex + 1, true));

  // Pointer Drag & Trackpad Horizontal Swipe
  let pointerStartX = null;
  stageWrap?.addEventListener("pointerdown", (e) => { pointerStartX = e.clientX; });
  stageWrap?.addEventListener("pointerup", (e) => {
    if (pointerStartX === null) return;
    const dx = e.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(dx) > 48) {
      goToSlide(dx < 0 ? activeIndex + 1 : activeIndex - 1, true);
    }
  });

  let wheelLockUntil = 0;
  stageWrap?.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 22) {
      e.preventDefault();
      const now = Date.now();
      if (now < wheelLockUntil) return;
      wheelLockUntil = now + 520;
      goToSlide(e.deltaX > 0 ? activeIndex + 1 : activeIndex - 1, true);
    }
  }, { passive: false });

  stageWrap?.addEventListener("mouseenter", () => { isHoverPaused = true; });
  stageWrap?.addEventListener("mouseleave", () => { isHoverPaused = false; });

  playToggle?.addEventListener("click", () => {
    isPlaying = !isPlaying;
    if (playIcon) playIcon.textContent = isPlaying ? "❚❚" : "▶";
    if (!isPlaying) {
      reelDots[activeIndex]?.style.setProperty("--reel-progress", "100%");
    }
  });

  theaterDimBtn?.addEventListener("click", () => {
    const dimmed = document.body.classList.toggle("theater-dimmed");
    theaterDimBtn.classList.toggle("active", dimmed);
    const label = theaterDimBtn.querySelector("span");
    if (label) {
      label.textContent = dimmed
        ? (currentLang === "en" ? "Lights On" : "开灯恢复")
        : (currentLang === "en" ? "Night Mood" : "夜间氛围");
    }
  });

  const tickReel = (now) => {
    const dt = Math.min(100, now - lastTick);
    lastTick = now;
    const lightboxOpen = document.getElementById("lightbox")?.classList.contains("open");
    if (isPlaying && !isHoverPaused && !lightboxOpen) {
      elapsedMs += dt;
      const pct = Math.min(100, (elapsedMs / REEL_DURATION_MS) * 100);
      reelDots[activeIndex]?.style.setProperty("--reel-progress", `${pct.toFixed(1)}%`);
      if (elapsedMs >= REEL_DURATION_MS) {
        goToSlide(activeIndex + 1, true);
      }
    }
    requestAnimationFrame(tickReel);
  };
  requestAnimationFrame(tickReel);

  // 4. Lightbox Modal (Works for Active Stage Screen, Inset QR, and Setup Step Previews)
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  const openLightbox = (src, caption) => {
    if (!lightbox || !lightboxImg || !src) return;
    lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = caption || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  };

  const closeLightbox = () => {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll(".zoomable").forEach((img) => {
    img.addEventListener("click", (e) => {
      const parentCard = img.closest(".cinema-card");
      if (parentCard && parentCard.getAttribute("data-pos") !== "0") return;
      e.stopPropagation();
      openLightbox(img.getAttribute("src"), img.getAttribute("data-caption") || img.getAttribute("alt"));
    });
  });

  document.querySelectorAll(".step-preview-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(btn.getAttribute("data-open-shot"), btn.getAttribute("data-open-cap"));
    });
  });

  zoomCurrentBtn?.addEventListener("click", () => {
    const activeCard = cards[activeIndex];
    const primaryImg = activeCard?.querySelector(".cinema-studio-img");
    if (primaryImg) {
      openLightbox(primaryImg.getAttribute("src"), primaryImg.getAttribute("data-caption") || primaryImg.getAttribute("alt"));
    }
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox?.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      return;
    }
    if (e.key === "Escape" && document.body.classList.contains("theater-dimmed")) {
      theaterDimBtn?.click();
      return;
    }
    if (e.key === "ArrowLeft") goToSlide(activeIndex - 1, true);
    if (e.key === "ArrowRight") goToSlide(activeIndex + 1, true);
  });

  // 5. Subtle SHA-256 Copy
  const toast = document.getElementById("copyToast");
  let toastTimer = null;
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(val);
        if (toast) {
          toast.textContent = currentLang === "en" ? "SHA-256 copied" : "已复制 SHA-256 校验码";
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
      "nav.version": "v1.0.30",
      "nav.gallery": "Experience",
      "nav.features": "Design",
      "nav.compare": "Why PiPi",
      "nav.install": "Setup",
      "nav.faq": "FAQ",
      "nav.download": "Download",
      "hero.eyebrow": "Calm Android TV Launcher for Ages 2–8 · Zero Ads · Zero Algorithmic Feeds",
      "hero.title": "Hand the Living-Room TV Back to Your Child with Peace of Mind",
      "hero.subtitle": "No pop-up promotions, no endless short-video rabbit holes. Turn your family <strong>USB drive</strong> or <strong>Baidu Netdisk</strong> into a calm picture-book and animation shelf—paced by your own learning plan and gentle rest routines.",
      "hero.ctaDownload": "Download TV App",
      "hero.ctaGallery": "See How Kids Use It",
      "spec.tv": "Works on Hisense, Xiaomi & Android TVs",
      "spec.remote": "Pre-Reader Friendly with Just Arrow Keys",
      "spec.safe": "100% Read-Only Media Safety",
      "spec.offline": "Works Unplugged Offline",
      "gallery.eyebrow": "A CALM DAY ON THE BIG SCREEN",
      "gallery.title": "From Picking a Show to Gentle Rest—Every Moment Thought Through",
      "gallery.desc": "Click the side screens, swipe horizontally on your trackpad, or press ← / → keys to explore; click the center TV to inspect details.",
      "g.tab0": "Pick a Show",
      "g.tab1": "Paced Plan",
      "g.tab2": "Episode Drawer",
      "g.tab3": "English Quiz",
      "g.tab4": "Gentle Rest",
      "g.tab5": "Cloud Sync",
      "g.tab6": "Parent Control",
      "c0.lTitle": "Eye-Friendly Teal & Single Gold Focus",
      "c0.lDesc": "Soft in evening lighting; 4-year-olds navigate confidently with Left & Right",
      "c0.rTitle": "Resume, Browse, or Play Quiz",
      "c0.rDesc": "Cover resumes playback, Enter opens list, controller starts English quiz",
      "c1.lTitle": "Only Today's Group Unlocked",
      "c1.lDesc": "Prevents binge-watching so favorite episodes sink in naturally",
      "c1.rTitle": "Honest 50%+ Play Counter",
      "c1.rDesc": "Counts real viewing—fast-forwarding never inflates completions",
      "c3.lTitle": "100 Authentic Scene Questions",
      "c3.lDesc": "Real stills & lines from Big Muzzy, WOW English, and Guli",
      "c5.insetTag": "Phone QR Pairing · Scoped Folder",
      "c6.modeTime": "Time & Bonus",
      "c6.modePlan": "Learning Plan",
      "reel.dim": "Night Mood",
      "reel.zoom": "Inspect",
      "features.eyebrow": "THOUGHTFUL BY DESIGN",
      "features.title": "Solving the Six Biggest Living-Room TV Headaches",
      "features.desc": "Designed from scratch around TV remote ergonomics, early language repetition, and tear-free family boundaries.",
      "f1.title": "Finish the Current Episode First—End Screen Time Without Tears",
      "f1.desc": "Set daily caps, session limits, rest intervals, and allowed hours. With 'Finish episode at limit' enabled, PiPi Kids waits for the story to wrap up before playing one of 31 warm daily voice reminders.",
      "f2.title": "100% Parent-Curated Bookshelf",
      "f2.desc": "Zero commercial course ads or recommendation feeds. Every video, song, and PDF picture book comes strictly from folders you choose.",
      "f3.title": "Grouped Pacing & One-Click Review",
      "f3.desc": "Unlock N episodes every M study days for deeper familiarity, or launch Today's Review on any previously completed group.",
      "f4.title": "Plug-and-Play USB + Phone QR Baidu Netdisk",
      "f4.desc": "Stream straight from your scoped PiPi Classroom cloud folder in 480P, 720P, or Original quality without touching private photos.",
      "f5.title": "Familiar Show Characters Become an English Listening Game",
      "f5.desc": "100 Listen & Find questions across Big Muzzy (60), WOW (20), and Guli (20) with slow, clear offline English voice prompts.",
      "f6.title": "Honest Immersion Analytics",
      "f6.desc": "Automatically excludes pauses, buffering, and seeks—giving you an accurate picture of cumulative English video hours.",
      "compare.eyebrow": "WHY FAMILIES SWITCH",
      "compare.title": "Why Not Built-In TV Kids Modes or File Managers?",
      "install.eyebrow": "SIMPLE 3-MINUTE SETUP",
      "install.title": "Three Simple Steps to Set Up Tonight",
      "install.desc": "Compatible with Hisense, Xiaomi, TCL, Skyworth, Sony, and Android 5.0+ TV boxes.",
      "st1.title": "Install via USB Drive",
      "st1.desc": "Copy the APK onto a USB drive and install on your TV. Upgrading in place automatically preserves all history and settings.",
      "st2.title": "Enter Your 8-Digit Code",
      "st2.desc": "Connect online once on first launch to enter your 8-digit code (30-day full trial or lifetime edition with 90-day offline grace).",
      "st2.preview": "Preview TV Activation Screen →",
      "st3.title": "Add Shows & Hand Over the Remote",
      "st3.desc": "Plug in your media USB or scan the Baidu Netdisk QR code in Parent Space, set your 4-digit PIN, and relax.",
      "st3.preview": "Preview Cloud QR Pairing →",
      "dl.title": "Get PiPi Kids for Android TV",
      "dl.desc": "Trial and lifetime editions use the exact same signed package, with instant return to your TV's native home screen anytime.",
      "dl.m1": "Version: v1.0.30 Release",
      "dl.m2": "Requires: Android 5.0+",
      "dl.m3": "Size: 51.7 MB",
      "dl.copySha": "Copy SHA-256 Checksum",
      "dl.primaryBtn": "Download TV APK (v1.0.30)",
      "faq.title": "Questions Parents Ask Most",
      "footer.tagline": "Leave quiet time for curiosity, and warm company beyond the screen.",
      "footer.copy": "PiPi Kids v1.0.30 · Zero Ad Tracking · Read-Only Media Safety · Crafted for Family Living Rooms"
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
    root.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (currentLang === "en" && dict.en[k]) {
        el.innerHTML = dict.en[k];
      } else if (zhCache[k]) {
        el.innerHTML = zhCache[k];
      }
    });
    renderStoryText(activeIndex);
  });
})();
