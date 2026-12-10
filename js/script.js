/* =====================================================================
   Muhammad Shakeel — Portfolio
   Vanilla JavaScript: rendering from config + all interactions.
   Personal content lives in js/config.js — you rarely need to edit this.
   ===================================================================== */
(function () {
  "use strict";

  var CONFIG = window.SITE_CONFIG || {};
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MOBILE_BREAKPOINT = 1080; // keep in sync with CSS media query

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /** Read a nested value such as "personal.name" from an object. */
  function getPath(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  /** Empty values and values starting with "[ADD" are placeholders. */
  function isPlaceholder(value) {
    if (value === null || value === undefined) return true;
    var str = String(value).trim();
    return str === "" || /^\[ADD/i.test(str);
  }

  /** Text contains a placeholder anywhere, e.g. "Some text [ADD MORE]". */
  function containsPlaceholder(value) {
    return typeof value === "string" && /\[ADD[^\]]*\]/i.test(value);
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val === null || val === undefined || val === false) return;
        if (key === "class") node.className = val;
        else if (key === "text") node.textContent = val;
        else if (key === "html") node.innerHTML = val; // only used with trusted, static markup
        else node.setAttribute(key, val === true ? "" : val);
      });
    }
    (children || []).forEach(function (child) {
      if (child === null || child === undefined) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  /** Render text, wrapping any [ADD ...] segments in a highlighted span. */
  function setTextWithPlaceholders(node, text) {
    node.textContent = "";
    if (text === undefined || text === null) return;
    var str = String(text);
    var regex = /\[ADD[^\]]*\]/gi;
    var last = 0;
    var match;
    while ((match = regex.exec(str)) !== null) {
      if (match.index > last) node.appendChild(document.createTextNode(str.slice(last, match.index)));
      node.appendChild(el("span", { class: "placeholder", title: "Placeholder — edit in js/config.js", text: match[0] }));
      last = match.index + match[0].length;
    }
    if (last < str.length) node.appendChild(document.createTextNode(str.slice(last)));
  }

  function prettyUrl(url) {
    return String(url).replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
  }

  /** Only allow http(s) and mailto links from config to avoid javascript: URLs. */
  function safeUrl(url) {
    return /^(https?:\/\/|mailto:)/i.test(String(url).trim()) ? String(url).trim() : null;
  }

  /** Like safeUrl, but also allows files inside the project (e.g. a PDF). */
  function safeFileUrl(url) {
    var u = String(url || "").trim();
    if (safeUrl(u)) return u;
    return /^(assets\/|\.\/assets\/)[^:]*$/i.test(u) ? encodeURI(u) : null;
  }

  /** Parse "05 Dec 2025" / "Dec 2025" / "2025-12-05" for sorting (0 if unknown). */
  function parseDate(text) {
    var t = Date.parse(String(text || "").trim());
    if (!isNaN(t)) return t;
    t = Date.parse("1 " + String(text || "").trim());
    return isNaN(t) ? 0 : t;
  }

  /** "html5" → assets/icons/html5.svg ; "my-icon.png" → assets/icons/my-icon.png */
  function iconSrc(name, fallback) {
    var file = name || fallback;
    return "assets/icons/" + (/\.[a-z0-9]+$/i.test(file) ? file : file + ".svg");
  }

  /* ------------------------------------------------------------------ */
  /* Icons (inline so they inherit colour and work from file://)         */
  /* ------------------------------------------------------------------ */
  var ICONS = {
    github:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>',
    award:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.48 12.89L17 22l-5-3-5 3 1.52-9.11"/></svg>',
    trophy:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l1.65-4.8A8.5 8.5 0 1 1 7.8 19.4L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2L9 9.5z"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
    fork:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><path d="M6 7v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7M12 12v5"/></svg>',
    repo:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
    calendar:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  };

  /* ------------------------------------------------------------------ */
  /* Toast notifications                                                 */
  /* ------------------------------------------------------------------ */
  var toastTimer;
  function showToast(message) {
    var toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3200);
  }

  /** Make a link that has no real URL yet behave honestly. */
  function markLinkPending(link, label) {
    link.setAttribute("href", "#");
    link.setAttribute("aria-disabled", "true");
    link.classList.add("is-pending");
    link.setAttribute("title", label + " will be added soon");
    link.removeAttribute("target");
    link.addEventListener("click", function (e) {
      e.preventDefault();
      showToast(label + " hasn't been added yet — coming soon.");
    });
  }

  /* ------------------------------------------------------------------ */
  /* Bind simple text values: <el data-config="personal.name">           */
  /* ------------------------------------------------------------------ */
  function derivedValues() {
    var contact = CONFIG.contact || {};
    return {
      "contact.githubLabel": isPlaceholder(contact.github) ? contact.github || "[ADD GITHUB PROFILE]" : prettyUrl(contact.github),
      "contact.linkedinLabel": isPlaceholder(contact.linkedin) ? contact.linkedin || "[ADD LINKEDIN PROFILE]" : prettyUrl(contact.linkedin),
    };
  }

  function bindConfigText() {
    var derived = derivedValues();
    $all("[data-config]").forEach(function (node) {
      var key = node.getAttribute("data-config");
      var value = key in derived ? derived[key] : getPath(CONFIG, key);
      if (value === undefined) return; // keep HTML fallback text
      setTextWithPlaceholders(node, value);
      if (isPlaceholder(value)) node.classList.add("is-placeholder-field");
    });

    if (CONFIG.seo) {
      if (CONFIG.seo.title) {
        document.title = CONFIG.seo.title;
        var og = $('meta[property="og:title"]');
        if (og) og.setAttribute("content", CONFIG.seo.title);
      }
      var desc = $('meta[name="description"]');
      if (desc && CONFIG.seo.description) desc.setAttribute("content", CONFIG.seo.description);
    }

    if (CONFIG.settings && CONFIG.settings.showPlaceholderHints === false) {
      document.documentElement.classList.add("hide-placeholder-hints");
    }
  }

  /* ------------------------------------------------------------------ */
  /* Profile image                                                       */
  /* ------------------------------------------------------------------ */
  /** Header logo: show the profile photo next to the name (initials as fallback). */
  function setupLogoPhoto() {
    var src = CONFIG.profileImage;
    var mark = $(".site-header .logo-mark");
    if (!mark || isPlaceholder(src)) return;
    var initials = mark.textContent;
    var img = el("img", { src: src, alt: "", width: "40", height: "40", decoding: "async" });
    img.onerror = function () { mark.classList.remove("has-photo"); mark.textContent = initials; };
    mark.textContent = "";
    mark.classList.add("has-photo");
    mark.appendChild(img);
  }

  function setupProfileImage() {
    var fallback = "assets/images/profile-placeholder.svg";
    var src = isPlaceholder(CONFIG.profileImage) ? fallback : CONFIG.profileImage;
    var name = getPath(CONFIG, "personal.name") || "the site owner";
    $all("[data-profile-img]").forEach(function (img) {
      img.onerror = function () {
        if (img.getAttribute("src") !== fallback) img.setAttribute("src", fallback);
      };
      img.setAttribute("src", src);
      img.setAttribute("alt", "Profile photo of " + name);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Social links + contact cards                                        */
  /* ------------------------------------------------------------------ */
  var SOCIALS = [
    { key: "github", label: "GitHub profile", icon: "github" },
    { key: "linkedin", label: "LinkedIn profile", icon: "linkedin" },
    { key: "email", label: "Email address", icon: "email" },
    { key: "whatsapp", label: "WhatsApp", icon: "whatsapp", optional: true },
  ];

  /** WhatsApp number from config (WHATSAPP_NUMBER, or the older "whatsapp" key). */
  function whatsappNumber() {
    var c = CONFIG.contact || {};
    return c.WHATSAPP_NUMBER || c.whatsapp || "";
  }

  function resolveSocialHref(key, value) {
    if (isPlaceholder(value)) return null;
    if (key === "email") return "mailto:" + String(value).trim();
    if (key === "whatsapp") {
      var digits = String(value).replace(/\D/g, "");
      if (digits.length < 8) return null;
      var msg = (CONFIG.contact || {}).whatsappMessage;
      return "https://wa.me/" + digits + (msg ? "?text=" + encodeURIComponent(msg) : "");
    }
    return safeUrl(value);
  }

  function renderSocials() {
    var contact = CONFIG.contact || {};
    $all("[data-socials]").forEach(function (list) {
      list.innerHTML = "";
      SOCIALS.forEach(function (social) {
        var href = resolveSocialHref(social.key, social.key === "whatsapp" ? whatsappNumber() : contact[social.key]);
        if (!href && social.optional) return; // optional links stay hidden until filled in
        var link = el("a", { class: "social-link", "aria-label": social.label, html: ICONS[social.icon] });
        if (href) {
          link.setAttribute("href", href);
          link.setAttribute("title", social.label);
          if (social.key !== "email") { link.setAttribute("target", "_blank"); link.setAttribute("rel", "noopener noreferrer"); }
        } else {
          markLinkPending(link, social.label);
        }
        list.appendChild(el("li", null, [link]));
      });
    });

    $all("[data-contact-link]").forEach(function (link) {
      var key = link.getAttribute("data-contact-link");
      var href = resolveSocialHref(key, contact[key]);
      var label = SOCIALS.filter(function (s) { return s.key === key; })[0].label;
      if (href) {
        link.setAttribute("href", href);
        if (key !== "email") { link.setAttribute("target", "_blank"); link.setAttribute("rel", "noopener noreferrer"); }
      } else {
        markLinkPending(link, label);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* About section                                                       */
  /* ------------------------------------------------------------------ */
  function renderAbout() {
    var about = CONFIG.about || {};
    var text = $("#aboutText");
    if (text && Array.isArray(about.paragraphs)) {
      text.innerHTML = "";
      about.paragraphs.forEach(function (p) {
        var para = el("p");
        setTextWithPlaceholders(para, p);
        text.appendChild(para);
      });
    }
    var interests = $("#aboutInterests");
    if (interests && Array.isArray(about.interests)) {
      interests.innerHTML = "";
      about.interests.forEach(function (item) { interests.appendChild(el("li", { text: item })); });
    }
    var goals = $("#aboutGoals");
    if (goals && Array.isArray(about.goals)) {
      goals.innerHTML = "";
      about.goals.forEach(function (item) { goals.appendChild(el("li", { text: item })); });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Shared data helpers                                                 */
  /* ------------------------------------------------------------------ */
  function allSkills() {
    return (CONFIG.skills || []).reduce(function (acc, g) { return acc.concat(g.items || []); }, []);
  }

  /** Technologies used in projects that aren't already listed as skills. */
  function projectOnlyTech() {
    var known = {};
    allSkills().forEach(function (s) { known[String(s.name).toLowerCase()] = true; });
    var seen = {};
    var list = [];
    (CONFIG.projects || []).forEach(function (p) {
      (p.tech || []).forEach(function (t) {
        if (isPlannedTech(t)) return; // planned, not used yet
        var key = String(t).toLowerCase();
        if (!known[key] && !seen[key]) { seen[key] = true; list.push(t); }
      });
    });
    return list;
  }

  function isPlannedTech(t) { return /\((proposed|planned)\)/i.test(String(t)); }
  function isPlannedProject(p) { return /^\s*plan/i.test(String(p.status || "")); }

  /** Colour variant for a project status badge. */
  function statusVariant(status) {
    var s = String(status).toLowerCase();
    if (/complete|live|launched|done|finished/.test(s)) return "is-done";
    if (/^\s*(plan|idea|concept)/.test(s)) return "is-plan";
    if (/develop|progress|building|beta/.test(s)) return "is-wip";
    return "is-other";
  }

  function ordinal(n) {
    var s = ["th", "st", "nd", "rd"], v = n % 100;
    return s[(v - 20) % 10] || s[v] || s[0];
  }

  /* ------------------------------------------------------------------ */
  /* Hero extras: name, quick facts, tech orbit, CV button               */
  /* ------------------------------------------------------------------ */
  function renderHeroExtras() {
    // Name with the last word highlighted
    var nameEl = $("[data-hero-name]");
    var name = getPath(CONFIG, "personal.name");
    if (nameEl && name) {
      var parts = String(name).trim().split(/\s+/);
      var last = parts.pop();
      nameEl.textContent = parts.length ? parts.join(" ") + " " : "";
      nameEl.appendChild(el("span", { class: "gradient-text", text: last }));
    }

    // Quick facts — derived only from config data, never invented
    var stats = $("#heroStats");
    if (stats) {
      stats.innerHTML = "";
      var edu = CONFIG.education || {};
      var facts = [];
      if (typeof edu.currentSemester === "number" && edu.currentSemester > 0) {
        facts.push({ value: edu.currentSemester, suffix: ordinal(edu.currentSemester), label: "Semester" });
      }
      // Projects still in planning are not counted as built projects
      var projectCount = (CONFIG.projects || []).filter(function (p) { return !isPlannedProject(p); }).length;
      if (projectCount) facts.push({ value: projectCount, suffix: "", label: projectCount === 1 ? "Project" : "Projects" });
      var techCount = allSkills().length + projectOnlyTech().length;
      if (techCount) facts.push({ value: techCount, suffix: "", label: "Technologies" });
      facts.forEach(function (f) {
        stats.appendChild(el("li", { class: "hero-stat" }, [
          el("strong", null, [el("span", { "data-count": String(f.value), text: String(f.value) }), f.suffix ? el("sup", { text: f.suffix }) : null]),
          el("span", { text: f.label }),
        ]));
      });
    }

    // Orbiting tech icons (decorative)
    var skills = allSkills();
    var outer = $("#orbitOuter");
    var inner = $("#orbitInner");
    if (outer && inner && skills.length) {
      outer.innerHTML = ""; inner.innerHTML = "";
      var split = Math.ceil(skills.length * 0.6);
      [[outer, skills.slice(0, split)], [inner, skills.slice(split)]].forEach(function (pair) {
        var track = pair[0], items = pair[1];
        items.forEach(function (skill, i) {
          var angle = (360 / items.length) * i;
          track.appendChild(el("span", { class: "orbit-item", style: "--a:" + angle + "deg;--brand:" + (skill.color || "#60a5fa"), title: skill.name }, [
            el("span", { class: "orbit-chip" }, [el("img", { src: iconSrc(skill.icon, "code"), alt: "", width: "26", height: "26" })]),
          ]));
        });
      });
    }

    // Optional availability badge
    var availability = getPath(CONFIG, "personal.availability");
    var badge = $("#availabilityBadge");
    if (badge && !isPlaceholder(availability)) badge.hidden = false;

    // Optional floating WhatsApp button
    var waHref = resolveSocialHref("whatsapp", whatsappNumber());
    var fab = $("#whatsappFab");
    if (fab && waHref) { fab.setAttribute("href", waHref); fab.hidden = false; }
    var waCard = $("#whatsappCard");
    if (waCard && waHref) { waCard.setAttribute("href", waHref); waCard.hidden = false; }

    // Optional CV / résumé button
    var resume = getPath(CONFIG, "personal.resume");
    var resumeBtn = $("#resumeBtn");
    if (resumeBtn && !isPlaceholder(resume)) {
      resumeBtn.setAttribute("href", resume);
      resumeBtn.hidden = false;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Tech ticker band                                                    */
  /* ------------------------------------------------------------------ */
  function renderTicker() {
    var track = $("#tickerTrack");
    if (!track) return;
    var items = allSkills().map(function (s) { return { name: s.name, icon: s.icon }; })
      .concat(projectOnlyTech().map(function (t) { return { name: t, icon: null }; }));
    if (!items.length) { track.parentNode.hidden = true; return; }
    function group() {
      var g = el("ul", { class: "ticker-group" });
      items.forEach(function (it) {
        g.appendChild(el("li", { class: "ticker-item" }, [
          it.icon ? el("img", { src: iconSrc(it.icon, "code"), alt: "", width: "22", height: "22" }) : el("span", { class: "ticker-dot" }),
          el("span", { text: it.name }),
        ]));
      });
      return g;
    }
    track.innerHTML = "";
    track.appendChild(group());
    track.appendChild(group()); // duplicate for a seamless loop
  }

  /* ------------------------------------------------------------------ */
  /* Skills — bento grid of tech tiles                                   */
  /* ------------------------------------------------------------------ */
  function levelRing(level) {
    var c = 2 * Math.PI * 16;
    var offset = c * (1 - level / 100);
    return '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" class="ring-bg"/>' +
      '<circle cx="20" cy="20" r="16" class="ring-fg" stroke-dasharray="' + c.toFixed(2) + '" style="--offset:' + offset.toFixed(2) + ';--full:' + c.toFixed(2) + '"/></svg>' +
      "<span>" + level + "</span>";
  }

  function techTile(skill) {
    var hasLevel = typeof skill.level === "number" && skill.level >= 0 && skill.level <= 100;
    return el("li", { class: "tech-tile skill-item", style: "--brand:" + (skill.color || "#60a5fa") }, [
      el("span", { class: "tech-icon" }, [el("img", { src: iconSrc(skill.icon, "code"), alt: "", width: "34", height: "34", loading: "lazy" })]),
      el("span", { class: "tech-name", text: skill.name }),
      hasLevel ? el("span", { class: "level-ring skill-meter", role: "img", "aria-label": skill.name + " level " + skill.level + " percent", html: levelRing(skill.level) }) : null,
    ]);
  }

  function renderSkills() {
    var grid = $("#skillsGrid");
    if (!grid || !Array.isArray(CONFIG.skills)) return;
    grid.innerHTML = "";

    CONFIG.skills.forEach(function (group, index) {
      var items = group.items || [];
      var card = el("article", {
        class: "bento-card skill-card reveal hover-glow" + (items.length >= 4 ? " span-2" : ""),
        "data-delay": String(index * 90),
      }, [
        el("header", { class: "bento-head" }, [
          el("span", { class: "bento-icon" }, [el("img", { src: iconSrc(group.icon, "cat-frontend"), alt: "", width: "24", height: "24" })]),
          el("div", { class: "bento-title" }, [
            el("h3", { text: group.category }),
            el("p", { text: group.description || "" }),
          ]),
          el("span", { class: "bento-count", "aria-label": items.length + " technologies", text: String(items.length).padStart(2, "0") }),
        ]),
        el("ul", { class: "tech-grid" }, items.map(techTile)),
      ]);
      grid.appendChild(card);
    });

    // Extra card generated from the technologies used in projects
    var extra = projectOnlyTech();
    if (extra.length) {
      grid.appendChild(el("article", { class: "bento-card bento-extra reveal hover-glow", "data-delay": String(CONFIG.skills.length * 90) }, [
        el("header", { class: "bento-head" }, [
          el("span", { class: "bento-icon", html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5M3 17l9 5 9-5"/></svg>' }),
          el("div", { class: "bento-title" }, [
            el("h3", { text: "Also worked with" }),
            el("p", { text: "Frameworks and tools used across my projects." }),
          ]),
          el("span", { class: "bento-count", "aria-label": extra.length + " technologies", text: String(extra.length).padStart(2, "0") }),
        ]),
        el("ul", { class: "chip-cloud" }, extra.map(function (t) { return el("li", { text: t }); })),
      ]));
    }
  }

  /* ------------------------------------------------------------------ */
  /* Projects — cards + filters                                          */
  /* ------------------------------------------------------------------ */
  function projectButton(url, label, iconKey, variant, projectTitle, unavailableText) {
    var href = isPlaceholder(url) ? null : safeUrl(url);
    var btn = el("a", { class: "btn btn-sm " + variant, html: ICONS[iconKey] + "<span>" + label + "</span>" });
    if (href) {
      btn.setAttribute("href", href);
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener noreferrer");
      btn.setAttribute("aria-label", label + " for " + projectTitle + " (opens in a new tab)");
    } else {
      // Visible but disabled: no href, so it can't be clicked or focused
      btn.classList.add("is-pending", "is-disabled");
      btn.setAttribute("aria-disabled", "true");
      btn.setAttribute("role", "link");
      btn.setAttribute("aria-label", label + " for " + projectTitle + " — " + unavailableText.toLowerCase());
      btn.setAttribute("title", label + " " + unavailableText.toLowerCase());
      btn.appendChild(el("span", { class: "soon-badge", text: unavailableText }));
    }
    return btn;
  }

  function renderProjects() {
    var grid = $("#projectsGrid");
    if (!grid || !Array.isArray(CONFIG.projects)) return;
    grid.innerHTML = "";

    if (CONFIG.projects.length === 0) {
      grid.appendChild(el("p", { class: "empty-state", text: "Projects coming soon." }));
      var bar = $("#projectFilters"); if (bar) bar.hidden = true;
      return;
    }

    CONFIG.projects.forEach(function (project, index) {
      var thumb = el("img", {
        src: project.image || "assets/images/projects/placeholder.svg",
        alt: project.imageAlt || project.title + " project cover",
        loading: "lazy",
        width: "640",
        height: "400",
      });
      thumb.onerror = function () {
        if (!/placeholder\.svg$/.test(thumb.src)) thumb.src = "assets/images/projects/placeholder.svg";
      };

      var desc = el("p", { class: "project-desc" });
      setTextWithPlaceholders(desc, project.description || "");

      var type = project.type || "Other";
      // Real screenshots / cover images already carry their own branding,
      // so their badges go in the card body instead of on top of the image.
      var isCover = true; // badges always sit in the card body for a consistent layout
      var chips = el("span", { class: "project-chips" }, [
        el("span", { class: "chip chip-type", text: type }),
        project.featured ? el("span", { class: "chip chip-featured", text: "★ Featured" }) : null,
      ]);
      var statusChip = project.status ? el("span", { class: "chip chip-status " + statusVariant(project.status) }, [
        el("span", { class: "status-dot", "aria-hidden": "true" }),
        el("span", { class: "sr-only", text: "Status: " }),
        String(project.status),
      ]) : null;
      var card = el("article", {
        class: "project-card reveal hover-glow" + (project.featured ? " is-featured" : "") + (isCover ? " has-cover" : ""),
        "data-type": type,
        "data-delay": String(index * 110),
      }, [
        el("div", { class: "project-thumb" }, isCover ? [thumb] : [
          thumb,
          chips,
          statusChip,
          el("span", { class: "project-index", "aria-hidden": "true", text: String(index + 1).padStart(2, "0") }),
        ]),
        el("div", { class: "project-body" }, [
          isCover ? el("div", { class: "project-meta-row" }, [chips, statusChip]) : null,
          el("p", { class: "project-cat", text: project.category || "" }),
          el("h3", { class: "project-title", text: project.title }),
          desc,
          el("ul", { class: "tags", "aria-label": "Technologies used" },
            (project.tech || []).map(function (t) {
              return el("li", { class: "tag" + (isPlannedTech(t) ? " is-planned" : ""), text: t, title: isPlannedTech(t) ? "Planned — not used yet" : null });
            })),
          (project.github === null && project.demo === null) ? null : el("div", { class: "project-actions" }, [
            project.github === null ? null : projectButton(project.github, "GitHub", "github", "btn-ghost", project.title, "Unavailable"),
            project.demo === null ? null : projectButton(project.demo, "Live Demo", "external", "btn-primary", project.title, "Coming Soon"),
          ]),
        ]),
      ]);
      grid.appendChild(card);
    });

    renderProjectFilters();
    updateProjectLayout();
  }

  function renderProjectFilters() {
    var bar = $("#projectFilters");
    if (!bar) return;
    bar.innerHTML = "";
    var counts = {};
    var order = [];
    CONFIG.projects.forEach(function (p) {
      var t = p.type || "Other";
      if (!counts[t]) { counts[t] = 0; order.push(t); }
      counts[t]++;
    });
    if (order.length < 2) { bar.hidden = true; return; } // filters only help with 2+ types

    [["All", CONFIG.projects.length]].concat(order.map(function (t) { return [t, counts[t]]; })).forEach(function (pair, i) {
      var btn = el("button", { type: "button", class: "filter-btn" + (i === 0 ? " active" : ""), "aria-pressed": i === 0 ? "true" : "false", "data-filter": pair[0] }, [
        el("span", { text: pair[0] }),
        el("span", { class: "filter-count", text: String(pair[1]) }),
      ]);
      btn.addEventListener("click", function () { filterProjects(pair[0]); });
      bar.appendChild(btn);
    });
  }

  var filterToken = 0;
  function filterProjects(type) {
    var token = ++filterToken;
    $all(".filter-btn").forEach(function (b) {
      var on = b.getAttribute("data-filter") === type;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var cards = $all(".project-card");
    var matches = function (c) { return type === "All" || c.getAttribute("data-type") === type; };
    var outDelay = prefersReducedMotion ? 0 : 220;

    cards.forEach(function (c) { if (!matches(c) && !c.hidden) c.classList.add("is-leaving"); });
    setTimeout(function () {
      if (token !== filterToken) return;
      cards.forEach(function (c) {
        var show = matches(c);
        c.classList.remove("is-leaving");
        if (show && c.hidden) {
          c.hidden = false;
          c.classList.add("visible", "is-entering");
          setTimeout(function () { c.classList.remove("is-entering"); }, 450);
        } else if (!show) {
          c.hidden = true;
        }
      });
      updateProjectLayout();
      var n = cards.filter(function (c) { return !c.hidden; }).length;
      var status = $("#filterStatus");
      if (status) status.textContent = "Showing " + n + (n === 1 ? " project" : " projects") + (type === "All" ? "" : " in " + type);
    }, outDelay);
  }

  /** Centre a lonely last card in the 2-column layout. */
  function updateProjectLayout() {
    var regular = $all(".project-card").filter(function (c) { return !c.hidden && !c.classList.contains("is-featured"); });
    $all(".project-card.is-centered").forEach(function (c) { c.classList.remove("is-centered"); });
    if (regular.length % 2 === 1) regular[regular.length - 1].classList.add("is-centered");
  }

  /* ------------------------------------------------------------------ */
  /* Journey — education + experience timelines                          */
  /* ------------------------------------------------------------------ */
  function textEl(tag, cls, value) {
    var node = el(tag, { class: cls });
    setTextWithPlaceholders(node, value);
    return node;
  }

  function timelineItem(isCurrent, children) {
    return el("li", { class: "timeline-item reveal" + (isCurrent ? " is-current" : "") }, [
      el("span", { class: "timeline-dot", "aria-hidden": "true" }),
      el("div", { class: "timeline-card hover-glow" }, children),
    ]);
  }

  function renderJourney() {
    var eduList = $("#educationTimeline");
    if (eduList) {
      eduList.innerHTML = "";
      var edu = CONFIG.education || {};
      var cur = edu.currentSemester, total = edu.totalSemesters;
      var hasProgress = typeof cur === "number" && typeof total === "number" && total > 0 && cur > 0;
      var endYear = parseInt((String(edu.duration || "").match(/(\d{4})\s*$/) || [])[1], 10);
      var inProgress = hasProgress ? cur <= total : (isNaN(endYear) ? true : endYear >= new Date().getFullYear());

      var details = [];
      if (!(edu.cgpa === "" || edu.cgpa === undefined)) details.push(["CGPA", edu.cgpa]);
      if (edu.location) details.push(["Location", edu.location]);

      var courses = (edu.coursework || []).filter(function (c) { return c !== ""; });

      eduList.appendChild(timelineItem(true, [
        el("div", { class: "tl-top" }, [
          edu.duration ? textEl("span", "tl-period", edu.duration) : null,
          inProgress ? el("span", { class: "status-pill" }, [el("span", { class: "pulse-dot" }), "In progress"]) : null,
        ]),
        textEl("h4", "tl-title", edu.degree || ""),
        textEl("p", "tl-org", edu.university || ""),
        hasProgress ? el("div", { class: "semester-progress" }, [
          el("div", { class: "sp-label" }, [
            el("span", { text: "Semester " + Math.min(cur, total) + " of " + total }),
            el("span", { class: "sp-pct", text: Math.round(Math.min(cur / total, 1) * 100) + "%" }),
          ]),
          el("div", { class: "sp-track", role: "progressbar", "aria-label": "Degree progress", "aria-valuemin": "0", "aria-valuemax": String(total), "aria-valuenow": String(Math.min(cur, total)) }, [
            el("span", { style: "--p:" + Math.min(cur / total, 1) * 100 + "%" }),
          ]),
        ]) : null,
        details.length ? el("dl", { class: "tl-details" }, details.map(function (d) {
          return el("div", null, [el("dt", { text: d[0] }), textEl("dd", "", d[1])]);
        })) : null,
        courses.length ? el("div", { class: "tl-courses" }, [
          el("p", { class: "tl-label", text: "Relevant coursework" }),
          el("ul", { class: "tags" }, courses.map(function (c) { return textEl("li", "tag", c); })),
        ]) : null,
      ]));

      (CONFIG.previousEducation || []).forEach(function (p) {
        eduList.appendChild(timelineItem(false, [
          p.period ? el("div", { class: "tl-top" }, [textEl("span", "tl-period", p.period)]) : null,
          textEl("h4", "tl-title", p.degree || ""),
          textEl("p", "tl-org", p.institution || ""),
          p.score ? el("p", { class: "tl-score" }, [el("span", { text: "Marks" }), textEl("strong", "", p.score)]) : null,
        ]));
      });
    }

    var expList = $("#experienceTimeline");
    if (expList) {
      expList.innerHTML = "";
      var jobs = CONFIG.experience || [];
      var note = $("#experienceNote");
      if (!jobs.length) {
        // No employment yet → show practical experience from real projects
        var heading = $("#experienceHeading");
        if (heading) heading.textContent = "Project Experience";
        if (note) {
          note.innerHTML = "";
          if (!isPlaceholder(getPath(CONFIG, "personal.availability"))) {
            note.appendChild(el("span", { class: "status-pill" }, [el("span", { class: "pulse-dot", "aria-hidden": "true" }), getPath(CONFIG, "personal.availability")]));
          }
          note.appendChild(textEl("span", "journey-note-text", CONFIG.experienceEmptyMessage || ""));
          note.hidden = false;
        }
        (CONFIG.projects || []).forEach(function (p, i) {
          expList.appendChild(timelineItem(i === 0, [
            el("div", { class: "tl-top" }, [
              textEl("span", "tl-period", p.type || "Project"),
              p.status ? el("span", { class: "chip chip-status " + statusVariant(p.status) }, [el("span", { class: "status-dot", "aria-hidden": "true" }), String(p.status)]) : null,
            ]),
            textEl("h4", "tl-title", p.title || ""),
            textEl("p", "tl-org", p.category || ""),
            (p.tech || []).length ? el("ul", { class: "tags" }, p.tech.filter(function (t) { return !isPlannedTech(t); }).map(function (t) { return el("li", { class: "tag", text: t }); })) : null,
          ]));
        });
      } else if (note) note.hidden = true;
      jobs.forEach(function (job, i) {
        expList.appendChild(timelineItem(i === 0, [
          el("div", { class: "tl-top" }, [
            textEl("span", "tl-period", job.period || ""),
            job.type ? textEl("span", "tl-type", job.type) : null,
          ]),
          textEl("h4", "tl-title", job.role || ""),
          textEl("p", "tl-org", job.company || ""),
          job.description ? textEl("p", "tl-desc", job.description) : null,
          (job.tags || []).length ? el("ul", { class: "tags" }, job.tags.map(function (t) { return el("li", { class: "tag", text: t }); })) : null,
        ]));
      });
    }
  }

  /** Timeline line "draws" itself as the section scrolls into view. */
  function updateTimelines() {
    $all(".timeline").forEach(function (tl) {
      var r = tl.getBoundingClientRect();
      var p = prefersReducedMotion ? 1 : (window.innerHeight * 0.75 - r.top) / Math.max(r.height, 1);
      tl.style.setProperty("--progress", Math.max(0, Math.min(1, p)).toFixed(3));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Credentials — certificates + achievements                           */
  /* ------------------------------------------------------------------ */
  var CERTS_VISIBLE = 6;
  var sortedCerts = [];
  function renderCredentials() {
    var grid = $("#certGrid");
    if (grid) {
      grid.innerHTML = "";
      // Newest first; certificates without a date keep their order at the end
      var certs = (CONFIG.certificates || []).map(function (c, i) { return { c: c, i: i, t: parseDate(c.date) }; })
        .sort(function (a, b) { return (b.t - a.t) || (a.i - b.i); })
        .map(function (x) { return x.c; });
      if (!certs.length) grid.appendChild(el("p", { class: "empty-note", text: "Certificates will be added soon." }));
      certs.forEach(function (c, i) {
        var link = el("a", { class: "btn btn-sm btn-ghost cert-link", html: ICONS.external + "<span>Open PDF</span>" });
        var href = isPlaceholder(c.url) ? null : safeFileUrl(c.url);
        if (href) {
          link.setAttribute("href", href);
          link.setAttribute("target", "_blank");
          link.setAttribute("rel", "noopener noreferrer");
          link.setAttribute("aria-label", "Open the PDF of " + (c.title || "") + " (opens in a new tab)");
        } else {
          markLinkPending(link, "Certificate link");
          link.appendChild(el("span", { class: "soon-badge", text: "Soon" }));
        }
        var card = el("article", { class: "cert-card reveal hover-glow" + (i >= CERTS_VISIBLE ? " is-extra" : ""), "data-delay": String((i % CERTS_VISIBLE) * 80) }, [
          (c.thumb || c.image) ? el("button", { type: "button", class: "cert-preview", "data-cert-index": String(i), "aria-label": "View certificate: " + (c.title || "") }, [
            el("img", { src: c.thumb || c.image, alt: "Certificate: " + (c.title || ""), loading: "lazy", width: "600", height: "406" }),
            c.topic ? el("span", { class: "cert-topic", text: c.topic }) : null,
            el("span", { class: "cert-zoom", "aria-hidden": "true", html: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>' }),
          ]) : el("div", { class: "cert-visual", "aria-hidden": "true" }, [
            el("span", { class: "cert-seal", html: ICONS.award }),
            c.topic ? el("span", { class: "cert-topic", text: c.topic }) : null,
            el("span", { class: "cert-no", text: "No. " + String(i + 1).padStart(2, "0") }),
          ]),
          el("div", { class: "cert-body" }, [
            textEl("h4", "cert-title", c.title || ""),
            textEl("p", "cert-issuer", c.issuer || ""),
            c.date ? el("p", { class: "cert-date" }, [el("span", { html: ICONS.calendar }), textEl("span", "", c.date)]) : null,
            link,
          ]),
        ]);
        if (i >= CERTS_VISIBLE) card.hidden = true;
        grid.appendChild(card);
      });

      var more = $("#certMore");
      if (more) more.remove();
      if (certs.length > CERTS_VISIBLE) {
        var btn = el("button", { type: "button", class: "btn btn-ghost cert-more-btn", "aria-expanded": "false", "aria-controls": "certGrid" });
        var setLabel = function (open) {
          btn.innerHTML = "";
          btn.appendChild(el("span", { text: open ? "Show fewer certificates" : "Show all " + certs.length + " certificates" }));
          btn.appendChild(el("span", { class: "cert-more-icon" + (open ? " is-open" : ""), "aria-hidden": "true", html: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>' }));
        };
        setLabel(false);
        btn.addEventListener("click", function () {
          var open = btn.getAttribute("aria-expanded") !== "true";
          btn.setAttribute("aria-expanded", String(open));
          $all(".cert-card.is-extra", grid).forEach(function (card) {
            card.hidden = !open;
            if (open) card.classList.add("visible");
          });
          setLabel(open);
          if (!open) scrollToTarget(grid);
        });
        grid.insertAdjacentElement("afterend", el("div", { class: "cert-more", id: "certMore" }, [btn]));
      }

      sortedCerts = certs;
      var count = $("#certCount");
      if (count) {
        var real = certs.filter(function (c) { return !isPlaceholder(c.title); }).length;
        count.textContent = real ? String(real) : "";
        count.hidden = !real;
      }
    }

    var list = $("#achievementList");
    if (list) {
      list.innerHTML = "";
      var items = CONFIG.achievements || [];
      var achHeading = $("#achievementHeading");
      list.hidden = !items.length;
      if (achHeading) achHeading.hidden = !items.length;
      items.forEach(function (a, i) {
        list.appendChild(el("li", { class: "achievement reveal hover-glow", "data-delay": String(i * 90) }, [
          el("span", { class: "achievement-icon", "aria-hidden": "true", html: ICONS.trophy }),
          el("div", { class: "achievement-body" }, [
            textEl("h4", "", a.title || ""),
            a.description ? textEl("p", "", a.description) : null,
          ]),
          a.date ? textEl("span", "achievement-date", a.date) : null,
        ]));
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Animated counters for hero quick facts                              */
  /* ------------------------------------------------------------------ */
  function setupCounters() {
    var nodes = $all("[data-count]");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return; // final values already shown
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        var node = entry.target, end = parseInt(node.getAttribute("data-count"), 10) || 0, start = null;
        function step(ts) {
          if (!start) start = ts;
          var t = Math.min(1, (ts - start) / 1200);
          node.textContent = String(Math.round(end * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(step);
        }
        node.textContent = "0";
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ------------------------------------------------------------------ */
  /* Typing animation                                                    */
  /* ------------------------------------------------------------------ */
  function setupTyping() {
    var target = $("#typed");
    var roles = (getPath(CONFIG, "personal.roles") || []).filter(Boolean);
    if (!target || roles.length === 0) return;

    var sr = $("#typedSr");
    if (sr) sr.textContent = roles.join(", ");

    if (prefersReducedMotion) {
      // No typing effect: show each role in turn without animation.
      var i = 0;
      target.textContent = roles[0];
      setInterval(function () { i = (i + 1) % roles.length; target.textContent = roles[i]; }, 3000);
      return;
    }

    var roleIndex = 0, charIndex = 0, deleting = false;
    function tick() {
      var word = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      target.textContent = word.slice(0, charIndex);

      var delay = deleting ? 40 : 85;
      if (!deleting && charIndex === word.length) { delay = 1800; deleting = true; }
      else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 400; }
      setTimeout(tick, delay);
    }
    setTimeout(tick, 700);
  }

  /* ------------------------------------------------------------------ */
  /* Hero particles (decorative)                                         */
  /* ------------------------------------------------------------------ */
  function setupParticles() {
    var box = $("#particles");
    if (!box || prefersReducedMotion) return;
    var count = window.innerWidth < 600 ? 12 : 24;
    for (var i = 0; i < count; i++) {
      var p = el("span");
      p.style.left = Math.random() * 100 + "%";
      p.style.top = Math.random() * 100 + "%";
      p.style.animationDelay = (Math.random() * 8).toFixed(2) + "s";
      p.style.animationDuration = (6 + Math.random() * 8).toFixed(2) + "s";
      var size = (2 + Math.random() * 3).toFixed(1) + "px";
      p.style.width = size; p.style.height = size;
      box.appendChild(p);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Navigation: mobile menu, smooth scroll, active link, header state   */
  /* ------------------------------------------------------------------ */
  var header = $("#siteHeader");
  var menuToggle = $("#menuToggle");
  var navLinks = $("#navLinks");
  var navOverlay = $("#navOverlay");

  function isMenuOpen() { return document.body.classList.contains("menu-open"); }

  function openMenu() {
    document.body.classList.add("menu-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    navOverlay.hidden = false;
    var first = $("a", navLinks);
    if (first) first.focus({ preventScroll: true });
  }

  function closeMenu(returnFocus) {
    if (!isMenuOpen()) return;
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    navOverlay.hidden = true;
    if (returnFocus) menuToggle.focus();
  }

  function setupMenu() {
    if (!menuToggle || !navLinks) return;
    menuToggle.addEventListener("click", function () { isMenuOpen() ? closeMenu(false) : openMenu(); });
    navOverlay.addEventListener("click", function () { closeMenu(false); });

    document.addEventListener("keydown", function (e) {
      if (!isMenuOpen()) return;
      if (e.key === "Escape") { closeMenu(true); return; }
      // Keep keyboard focus inside the open menu (focus trap)
      if (e.key === "Tab") {
        var focusables = [menuToggle].concat($all("a", navLinks));
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > MOBILE_BREAKPOINT) closeMenu(false);
    });
  }

  function headerOffset() { return header ? header.offsetHeight : 0; }

  function scrollToTarget(target) {
    var top = target === document.body ? 0 : target.getBoundingClientRect().top + window.pageYOffset - headerOffset() + 1;
    window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  function setupSmoothScroll() {
    document.addEventListener("click", function (e) {
      var link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!link || link.getAttribute("aria-disabled") === "true") return;
      var id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var target = id === "#home" ? document.body : document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      closeMenu(false);
      scrollToTarget(target);
      if (history.replaceState) history.replaceState(null, "", id);
      // Move focus for keyboard / screen-reader users without jumping
      var focusTarget = id === "#home" ? document.getElementById("home") : target;
      if (focusTarget) {
        if (!focusTarget.hasAttribute("tabindex")) focusTarget.setAttribute("tabindex", "-1");
        focusTarget.focus({ preventScroll: true });
      }
    });
  }

  var sections = [];
  var navItems = [];
  function updateActiveNav() {
    if (!sections.length) return;
    var scrollPos = window.pageYOffset + headerOffset() + window.innerHeight * 0.3;
    var current = sections[0].id;
    sections.forEach(function (sec) { if (sec.offsetTop <= scrollPos) current = sec.id; });
    // At the very bottom, highlight the last section
    if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }
    navItems.forEach(function (a) {
      var active = a.getAttribute("href") === "#" + current;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }

  /* ------------------------------------------------------------------ */
  /* Scroll-driven UI: progress bar, header, back-to-top, active link    */
  /* ------------------------------------------------------------------ */
  function setupScrollUI() {
    var progress = $("#scrollProgress");
    var backToTop = $("#backToTop");
    navItems = $all(".nav-link");
    sections = navItems
      .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);

    var ticking = false;
    function onScroll() {
      var scrollTop = window.pageYOffset;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, scrollTop / max) : 0) + ")";
      if (header) header.classList.toggle("scrolled", scrollTop > 20);
      if (backToTop) backToTop.classList.toggle("show", scrollTop > 500);
      document.documentElement.classList.toggle("past-hero", scrollTop > 500);
      updateActiveNav();
      updateTimelines();
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
    }, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        if (history.replaceState) history.replaceState(null, "", "#home");
        var logo = $(".logo");
        if (logo) logo.focus({ preventScroll: true });
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Scroll reveal animations                                            */
  /* ------------------------------------------------------------------ */
  function setupReveal() {
    var items = $all(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var delay = parseInt(entry.target.getAttribute("data-delay"), 10) || 0;
        var target = entry.target;
        target.style.transitionDelay = delay + "ms";
        target.classList.add("visible");
        observer.unobserve(target);
        // Clear the stagger delay afterwards so hover effects respond instantly
        setTimeout(function () { target.style.transitionDelay = ""; }, delay + 900);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (item) { observer.observe(item); });
  }

  /* ------------------------------------------------------------------ */
  /* Pause decorative hero animations while the hero is off-screen       */
  /* ------------------------------------------------------------------ */
  function setupHeroPause() {
    var hero = $("#home");
    if (!hero || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (entries) {
      hero.classList.toggle("is-offscreen", !entries[0].isIntersecting);
    }).observe(hero);
  }

  /* ------------------------------------------------------------------ */
  /* Interactive hover: cursor-following glow on cards (pointer devices) */
  /* ------------------------------------------------------------------ */
  function setupHoverGlow() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest ? e.target.closest(".hover-glow") : null;
      if (!card) return;
      var rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - rect.left + "px");
      card.style.setProperty("--my", e.clientY - rect.top + "px");
    }, { passive: true });
  }

  /* ------------------------------------------------------------------ */
  /* Contact form: validation + optional email-service integration       */
  /* ------------------------------------------------------------------ */
  var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var VALIDATORS = {
    name: function (v) {
      if (!v) return "Please enter your full name.";
      if (v.length < 2) return "Your name should be at least 2 characters.";
      if (!/^[\p{L}\s.'-]+$/u.test(v)) return "Please use letters only in your name.";
      return "";
    },
    email: function (v) {
      if (!v) return "Please enter your email address.";
      if (!EMAIL_REGEX.test(v)) return "That email doesn't look right — try something like name@example.com.";
      return "";
    },
    subject: function (v) {
      if (!v) return "Please add a subject so I know what this is about.";
      if (v.length < 3) return "The subject should be at least 3 characters.";
      return "";
    },
    message: function (v) {
      if (!v) return "Please write a message.";
      if (v.length < 10) return "Your message is a little short — please write at least 10 characters.";
      return "";
    },
  };

  function setupContactForm() {
    var form = $("#contactForm");
    if (!form) return;
    var status = $("#formStatus");
    var submitBtn = $("#submitBtn");
    var message = form.elements.message;
    var counter = $("#messageCount");
    var max = parseInt(message.getAttribute("maxlength"), 10) || 2000;

    function validateField(input) {
      var validator = VALIDATORS[input.name];
      if (!validator) return true;
      var error = validator(input.value.trim());
      var field = input.closest(".field");
      var errorEl = field ? $(".error", field) : null;
      if (errorEl) errorEl.textContent = error;
      input.setAttribute("aria-invalid", error ? "true" : "false");
      if (field) {
        field.classList.toggle("has-error", !!error);
        field.classList.toggle("is-valid", !error);
      }
      return !error;
    }

    Object.keys(VALIDATORS).forEach(function (name) {
      var input = form.elements[name];
      input.addEventListener("blur", function () { if (input.value.trim() !== "" || input.dataset.touched) validateField(input); input.dataset.touched = "1"; });
      input.addEventListener("input", function () { if (input.dataset.touched) validateField(input); });
    });

    message.addEventListener("input", function () {
      counter.textContent = message.value.length + " / " + max;
      counter.classList.toggle("near-limit", message.value.length > max * 0.9);
    });

    function setStatus(type, html) {
      status.className = "form-status show " + type;
      status.innerHTML = html;
    }

    function setLoading(loading) {
      submitBtn.disabled = loading;
      submitBtn.classList.toggle("loading", loading);
      $(".btn-label", submitBtn).textContent = loading ? "Sending…" : "Send Message";
    }

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }

    function sendToService(data) {
      var cfg = CONFIG.contactForm || {};
      var provider = (cfg.provider || "none").toLowerCase();

      if (provider === "formspree" && cfg.endpoint) {
        var fd = new FormData();
        Object.keys(data).forEach(function (k) { fd.append(k, data[k]); });
        return fetch(cfg.endpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } })
          .then(function (res) { if (!res.ok) throw new Error("HTTP " + res.status); });
      }
      if (provider === "web3forms" && cfg.accessKey) {
        return fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(Object.assign({ access_key: cfg.accessKey, from_name: "Portfolio contact form" }, data)),
        }).then(function (res) { return res.json().then(function (json) { if (!res.ok || json.success === false) throw new Error(json.message || "HTTP " + res.status); }); });
      }
      if (provider === "custom" && cfg.endpoint) {
        return fetch(cfg.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        }).then(function (res) { if (!res.ok) throw new Error("HTTP " + res.status); });
      }
      return null; // no service connected
    }

    function notConnectedMessage(data) {
      var email = getPath(CONFIG, "contact.email");
      var html =
        "<strong>Your message looks great!</strong> " +
        "However, this contact form isn't connected to an email service yet, so it can't be sent from the website.";
      if (!isPlaceholder(email)) {
        var mailto = "mailto:" + email.trim().replace(/[?&#\s]/g, "") +
          "?subject=" + encodeURIComponent(data.subject) +
          "&body=" + encodeURIComponent(data.message + "\n\n— " + data.name + " (" + data.email + ")");
        html += ' You can <a href="' + escapeHtml(mailto) + '">send it with your email app instead</a>.';
      } else {
        html += " Please check back soon — direct contact details will be added shortly.";
      }
      setStatus("info", html);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status";
      status.textContent = "";

      var firstInvalid = null;
      Object.keys(VALIDATORS).forEach(function (name) {
        var input = form.elements[name];
        input.dataset.touched = "1";
        if (!validateField(input) && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        setStatus("error", "Please fix the highlighted fields and try again.");
        return;
      }

      // Honeypot filled → almost certainly a bot; silently ignore.
      if (form.elements.website.value) { form.reset(); return; }

      var data = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        subject: form.elements.subject.value.trim(),
        message: form.elements.message.value.trim(),
      };

      var request = sendToService(data);
      if (!request) { notConnectedMessage(data); return; }

      setLoading(true);
      request
        .then(function () {
          setStatus("success", "<strong>Thank you, " + escapeHtml(data.name.split(" ")[0]) + "!</strong> Your message has been sent. I'll get back to you as soon as possible.");
          form.reset();
          counter.textContent = "0 / " + max;
          $all(".field", form).forEach(function (f) { f.classList.remove("is-valid", "has-error"); });
          Object.keys(VALIDATORS).forEach(function (n) { delete form.elements[n].dataset.touched; });
        })
        .catch(function () {
          setStatus("error", "Sorry, something went wrong while sending your message. Please try again in a moment.");
        })
        .then(function () { setLoading(false); });
    });
  }


  /* ------------------------------------------------------------------ */
  /* Light / dark theme toggle (remembered in localStorage)              */
  /* ------------------------------------------------------------------ */
  function currentTheme() { return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"; }

  function applyTheme(theme, save) {
    var root = document.documentElement;
    if (theme === "light") root.setAttribute("data-theme", "light"); else root.removeAttribute("data-theme");
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f5f7ff" : "#070b18");
    var btn = $("#themeToggle");
    if (btn) btn.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
    if (save) { try { localStorage.setItem("theme", theme); } catch (e) {} }
  }

  function toggleTheme() {
    var next = currentTheme() === "light" ? "dark" : "light";
    var root = document.documentElement;
    root.classList.add("theme-switching");
    applyTheme(next, true);
    setTimeout(function () { root.classList.remove("theme-switching"); }, 400);
    showToast(next === "light" ? "Light theme on" : "Dark theme on");
  }

  function setupTheme() {
    applyTheme(currentTheme(), false);
    var btn = $("#themeToggle");
    if (btn) btn.addEventListener("click", toggleTheme);
  }

  /* ------------------------------------------------------------------ */
  /* GitHub live section — real data from the public GitHub API          */
  /* ------------------------------------------------------------------ */
  var LANG_COLORS = {
    JavaScript: "#f1e05a", TypeScript: "#3178c6", Dart: "#00b4ab", Java: "#b07219", Kotlin: "#a97bff",
    Python: "#3572a5", "C++": "#f34b7d", HTML: "#e34c26", CSS: "#663399", PHP: "#4f5d95", Swift: "#f05138",
  };

  function timeAgo(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    var days = Math.floor((Date.now() - d.getTime()) / 86400000);
    if (days < 1) return "today";
    if (days < 2) return "yesterday";
    if (days < 30) return days + " days ago";
    var months = Math.floor(days / 30);
    if (months < 12) return months + (months === 1 ? " month ago" : " months ago");
    var years = Math.floor(months / 12);
    return years + (years === 1 ? " year ago" : " years ago");
  }

  function fetchGitHub(username) {
    // Cached for an hour so repeat visits don't use up GitHub's API limit
    // (60 requests / hour / visitor without a token).
    var key = "gh-cache-" + username;
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) {}
    if (cached && cached.data && Date.now() - cached.time < 60 * 60 * 1000) return Promise.resolve(cached.data);
    var base = "https://api.github.com/users/" + encodeURIComponent(username);
    function get(url) {
      return fetch(url, { headers: { Accept: "application/vnd.github+json" } }).then(function (r) {
        if (!r.ok) throw new Error("GitHub " + r.status);
        return r.json();
      });
    }
    return Promise.all([get(base), get(base + "/repos?per_page=100&sort=updated")]).then(function (res) {
      var data = { user: res[0], repos: res[1] };
      try { localStorage.setItem(key, JSON.stringify({ time: Date.now(), data: data })); } catch (e) {}
      return data;
    }).catch(function (err) {
      if (cached && cached.data) return cached.data; // fall back to older data
      throw err;
    });
  }

  /** Repo has no GitHub description → reuse the matching portfolio project's text. */
  function projectDescFor(repo) {
    var norm = function (v) { return String(v || "").toLowerCase().replace(/[^a-z0-9]/g, ""); };
    var url = String(repo.html_url || "").toLowerCase().replace(/\/+$/, "");
    var match = (CONFIG.projects || []).filter(function (p) {
      var gh = String(p.github || "").toLowerCase().replace(/\/+$/, "");
      return (gh && gh === url) || norm(p.title) === norm(repo.name);
    })[0];
    return match && !isPlaceholder(match.description) ? match.description : "";
  }

  function renderGitHub() {
    var section = $("#github");
    var cfg = CONFIG.githubActivity || {};
    var username = String(cfg.username || "").trim();
    if (!section || !username || !/^[a-z\d-]{1,39}$/i.test(username)) return;
    section.hidden = false;

    var profileUrl = "https://github.com/" + username;
    var grid = $("#ghRepos");
    var profile = $("#ghProfile");
    var count = cfg.repoCount > 0 ? cfg.repoCount : 6;

    grid.innerHTML = "";
    for (var i = 0; i < Math.min(count, 3); i++) grid.appendChild(el("div", { class: "gh-card is-loading", "aria-hidden": "true" }));
    grid.setAttribute("aria-busy", "true");

    function stat(value, label) {
      return el("li", null, [el("strong", { text: String(value) }), el("span", { text: label })]);
    }

    function profileCard(user) {
      profile.innerHTML = "";
      var handle = el("a", { class: "gh-handle", href: profileUrl, target: "_blank", rel: "noopener noreferrer" }, [
        el("span", { class: "gh-avatar", html: ICONS.github }),
        el("span", null, [el("strong", { text: "@" + username }), el("small", { text: "View profile on GitHub" })]),
      ]);
      profile.appendChild(handle);
      if (user) {
        profile.appendChild(el("ul", { class: "gh-stats" }, [
          stat(user.public_repos, "Public repos"),
          stat(user.followers, user.followers === 1 ? "Follower" : "Followers"),
          stat(new Date(user.created_at).getFullYear(), "On GitHub since"),
        ]));
      }
    }

    profileCard(null);

    fetchGitHub(username).then(function (data) {
      profileCard(data.user);
      var heroStats = $("#heroStats");
      if (heroStats && data.user && data.user.public_repos > 0 && !$(".hero-stat-gh", heroStats)) {
        heroStats.appendChild(el("li", { class: "hero-stat hero-stat-gh" }, [
          el("strong", null, [el("span", { text: String(data.user.public_repos) })]),
          el("span", { text: "GitHub Repos" }),
        ]));
      }
      var repos = (data.repos || []).filter(function (r) { return r.name.toLowerCase() !== username.toLowerCase(); })
        .sort(function (a, b) { return new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at); })
        .slice(0, count);
      grid.innerHTML = "";
      grid.removeAttribute("aria-busy");
      if (!repos.length) {
        grid.appendChild(el("p", { class: "gh-message", text: "No public repositories yet." }));
        return;
      }
      repos.forEach(function (r) {
        var lang = r.language;
        var meta = [];
        if (lang) meta.push(el("span", { class: "gh-lang" }, [el("i", { style: "--lang:" + (LANG_COLORS[lang] || "#8b949e") }), lang]));
        if (r.stargazers_count) meta.push(el("span", { html: ICONS.star + "<b>" + r.stargazers_count + "</b>" }));
        meta.push(el("span", { class: "gh-updated", text: "Updated " + timeAgo(r.pushed_at || r.updated_at) }));
        var href = safeUrl(r.html_url) || profileUrl;
        grid.appendChild(el("a", { class: "gh-card hover-glow", href: href, target: "_blank", rel: "noopener noreferrer" }, [
          el("div", { class: "gh-card-top" }, [
            el("span", { class: "gh-repo-icon", html: ICONS.repo }),
            el("h3", { text: r.name }),
            r.fork ? el("span", { class: "gh-fork", html: ICONS.fork + "Fork" }) : null,
            el("span", { class: "gh-arrow", html: ICONS.external }),
          ]),
          el("p", { class: "gh-desc", text: r.description || projectDescFor(r) || "View the source code on GitHub." }),
          el("div", { class: "gh-meta" }, meta),
        ]));
      });
    }).catch(function () {
      grid.innerHTML = "";
      grid.removeAttribute("aria-busy");
      grid.appendChild(el("div", { class: "gh-message" }, [
        el("p", { text: "GitHub data couldn't be loaded right now (you may be offline or the API limit was reached)." }),
        el("a", { class: "btn btn-ghost btn-sm", href: profileUrl, target: "_blank", rel: "noopener noreferrer", html: "Open GitHub profile " + ICONS.external }),
      ]));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Quick search / command palette (Ctrl + K or "/")                    */
  /* ------------------------------------------------------------------ */
  function paletteCommands() {
    var cmds = [];
    $all(".nav-link").forEach(function (a) {
      cmds.push({ group: "Go to", label: a.textContent.trim(), hint: "Section", run: function () { scrollToTarget(a.getAttribute("href") === "#home" ? document.body : $(a.getAttribute("href"))); } });
      if (a.getAttribute("href") === "#projects" && $("#github") && !$("#github").hidden) {
        cmds.push({ group: "Go to", label: "GitHub activity", hint: "Section", run: function () { scrollToTarget($("#github")); } });
      }
    });
    (CONFIG.projects || []).forEach(function (p, i) {
      cmds.push({ group: "Projects", label: p.title, hint: p.category || p.type || "Project", run: function () {
        filterProjects("All");
        setTimeout(function () {
          var card = $all(".project-card")[i];
          if (!card) return;
          scrollToTarget(card);
          card.classList.add("is-highlighted");
          setTimeout(function () { card.classList.remove("is-highlighted"); }, 1800);
        }, 380);
      } });
    });
    var contact = CONFIG.contact || {};
    if (!isPlaceholder(contact.email)) {
      cmds.push({ group: "Actions", label: "Copy email address", hint: contact.email, run: function () { copyText(contact.email.trim(), "Email copied to clipboard"); } });
    }
    [["github", "Open GitHub"], ["linkedin", "Open LinkedIn"], ["whatsapp", "Chat on WhatsApp"]].forEach(function (pair) {
      var href = resolveSocialHref(pair[0], pair[0] === "whatsapp" ? whatsappNumber() : contact[pair[0]]);
      if (href) cmds.push({ group: "Links", label: pair[1], hint: prettyUrl(href), run: function () { window.open(href, "_blank", "noopener"); } });
    });
    var resume = getPath(CONFIG, "personal.resume");
    if (!isPlaceholder(resume)) cmds.push({ group: "Links", label: "Download CV", hint: "PDF", run: function () { window.open(resume, "_blank", "noopener"); } });
    cmds.push({ group: "Actions", label: "Toggle light / dark theme", hint: "Theme", run: toggleTheme });
    return cmds;
  }

  function copyText(text, message) {
    function fallback() {
      var ta = el("textarea", { style: "position:fixed;opacity:0" });
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); showToast(message); } catch (e) { showToast(text); }
      ta.remove();
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { showToast(message); }, fallback);
    } else fallback();
  }

  function setupPalette() {
    var palette = $("#palette");
    var input = $("#paletteInput");
    var list = $("#paletteList");
    var openBtn = $("#paletteBtn");
    if (!palette || !input || !list) return;
    var commands = [];
    var visible = [];
    var activeIndex = 0;
    var lastFocus = null;

    function render() {
      var q = input.value.trim().toLowerCase();
      visible = commands.filter(function (c) {
        return !q || (c.label + " " + c.hint + " " + c.group).toLowerCase().indexOf(q) !== -1;
      });
      list.innerHTML = "";
      if (!visible.length) {
        list.appendChild(el("li", { class: "palette-empty", text: "No results for “" + input.value.trim() + "”" }));
        input.removeAttribute("aria-activedescendant");
        return;
      }
      activeIndex = Math.min(activeIndex, visible.length - 1);
      var lastGroup = "";
      visible.forEach(function (c, i) {
        if (c.group !== lastGroup) { list.appendChild(el("li", { class: "palette-group", role: "presentation", text: c.group })); lastGroup = c.group; }
        var item = el("li", { class: "palette-item" + (i === activeIndex ? " active" : ""), id: "pal-" + i, role: "option", "aria-selected": i === activeIndex ? "true" : "false" }, [
          el("span", { class: "palette-label", text: c.label }),
          el("span", { class: "palette-hint-text", text: c.hint }),
        ]);
        item.addEventListener("click", function () { run(i); });
        item.addEventListener("mousemove", function () { if (activeIndex !== i) { activeIndex = i; highlight(); } });
        list.appendChild(item);
      });
      highlight();
    }

    function highlight() {
      $all(".palette-item", list).forEach(function (item) {
        var on = item.id === "pal-" + activeIndex;
        item.classList.toggle("active", on);
        item.setAttribute("aria-selected", on ? "true" : "false");
        if (on) item.scrollIntoView({ block: "nearest" });
      });
      input.setAttribute("aria-activedescendant", "pal-" + activeIndex);
    }

    function open() {
      if (!palette.hidden) return;
      closeMenu(false);
      commands = paletteCommands();
      lastFocus = document.activeElement;
      input.value = "";
      activeIndex = 0;
      palette.hidden = false;
      document.body.classList.add("palette-open");
      render();
      requestAnimationFrame(function () { palette.classList.add("show"); input.focus(); });
    }

    function close(restoreFocus) {
      if (palette.hidden) return;
      palette.classList.remove("show");
      palette.hidden = true;
      document.body.classList.remove("palette-open");
      if (restoreFocus !== false && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    function run(i) {
      var cmd = visible[i];
      if (!cmd) return;
      close(false);
      cmd.run();
    }

    if (openBtn) openBtn.addEventListener("click", open);
    $all("[data-palette-close]", palette).forEach(function (n) { n.addEventListener("click", function () { close(); }); });
    input.addEventListener("input", function () { activeIndex = 0; render(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); if (visible.length) { activeIndex = (activeIndex + 1) % visible.length; highlight(); } }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (visible.length) { activeIndex = (activeIndex - 1 + visible.length) % visible.length; highlight(); } }
      else if (e.key === "Enter") { e.preventDefault(); run(activeIndex); }
      else if (e.key === "Tab") { e.preventDefault(); } // keep focus inside the dialog
    });
    document.addEventListener("keydown", function (e) {
      var typing = /^(input|textarea|select)$/i.test((e.target && e.target.tagName) || "") || (e.target && e.target.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        palette.hidden ? open() : close();
      } else if (e.key === "/" && !typing && palette.hidden) {
        e.preventDefault();
        open();
      } else if (e.key === "Escape" && !palette.hidden) {
        e.preventDefault();
        close();
      }
    });
  }


  /* ------------------------------------------------------------------ */
  /* Certificate viewer — shows the original certificate image larger   */
  /* ------------------------------------------------------------------ */
  function setupCertLightbox() {
    var box = $("#certLightbox");
    var grid = $("#certGrid");
    if (!box || !grid) return;
    var img = $("#lightboxImg"), title = $("#lightboxTitle"), meta = $("#lightboxMeta"), pdf = $("#lightboxPdf");
    var current = 0, lastFocus = null;

    function show(i) {
      var list = sortedCerts.filter(function (c) { return c.image || c.thumb; });
      if (!list.length) return;
      current = (i + list.length) % list.length;
      var c = list[current];
      img.src = c.image || c.thumb;
      img.alt = "Certificate: " + (c.title || "");
      title.textContent = c.title || "";
      meta.textContent = [c.issuer, c.date].filter(Boolean).join(" · ") + "  (" + (current + 1) + " / " + list.length + ")";
      var href = isPlaceholder(c.url) ? null : safeFileUrl(c.url);
      pdf.hidden = !href;
      if (href) pdf.setAttribute("href", href);
    }
    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      box.hidden = false;
      document.body.classList.add("lightbox-open");
      requestAnimationFrame(function () { box.classList.add("show"); $(".lightbox-close", box).focus(); });
    }
    function close() {
      if (box.hidden) return;
      box.classList.remove("show");
      box.hidden = true;
      document.body.classList.remove("lightbox-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-cert-index]") : null;
      if (btn) open(parseInt(btn.getAttribute("data-cert-index"), 10) || 0);
    });
    $all("[data-lightbox-close]", box).forEach(function (n) { n.addEventListener("click", close); });
    $("#lightboxPrev").addEventListener("click", function () { show(current - 1); });
    $("#lightboxNext").addEventListener("click", function () { show(current + 1); });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "ArrowLeft") show(current - 1);
      else if (e.key === "ArrowRight") show(current + 1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        var f = $all("button, a[href]:not([hidden])", box).filter(function (n) { return !n.hidden && n.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Init                                                                */
  /* ------------------------------------------------------------------ */
  function init() {
    bindConfigText();
    setupProfileImage();
    setupLogoPhoto();
    renderSocials();
    renderAbout();
    renderHeroExtras();
    renderTicker();
    renderSkills();
    renderProjects();
    renderJourney();
    renderCredentials();
    renderGitHub();
    setupCertLightbox();
    setupTheme();
    setupPalette();
    setupTyping();
    setupParticles();
    setupMenu();
    setupSmoothScroll();
    setupScrollUI();
    setupReveal();
    setupHoverGlow();
    setupHeroPause();
    setupCounters();
    setupContactForm();

    var year = $("#year");
    if (year) year.textContent = new Date().getFullYear();

    document.documentElement.classList.add("js-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
