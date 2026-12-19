/* ==========================================================================
   Fazila Sayyed — AWS Cloud Engineer Portfolio Interactions
   ========================================================================== */

(() => {
  "use strict";

  const THEMES = [
    { id: "obsidian", label: "Obsidian", full: "AWS Obsidian" },
    { id: "daylight", label: "Daylight", full: "Cloud Daylight" },
    { id: "aurora", label: "Aurora", full: "IaC Aurora" },
    { id: "terminal", label: "Terminal", full: "Ops Terminal" },
  ];

  const CERT_URLS = {
    oracle:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=D49D3A4EC4A605CDBC087B999392025480D0B031CDEBF98162F6B1A03E431681",
    hackerrank: "https://www.hackerrank.com/certificates/iframe/e1d29a3ba11d",
  };

  const ARCH_DETAILS = {
    cicd: {
      codecommit: {
        title: "01 · CodeCommit",
        text: "Stores application source code securely in AWS with Git versioning and triggers CodePipeline automatically on every branch push.",
      },
      codebuild: {
        title: "02 · CodeBuild",
        text: "Compiles source code, runs automated build steps, and packages deployable artifacts using least-privilege IAM build roles.",
      },
      s3: {
        title: "03 · Amazon S3 Artifact Store",
        text: "Durably stores versioned pipeline artifacts between CodeBuild and CodeDeploy for reliable, repeatable deployments and rollbacks.",
      },
      codedeploy: {
        title: "04 · CodeDeploy",
        text: "Automates zero-downtime application rollouts across EC2 instances in the Auto Scaling group with lifecycle hooks and health validation.",
      },
      "alb-asg": {
        title: "05 · ALB + EC2 Auto Scaling Group",
        text: "Distributes incoming traffic via an Application Load Balancer across dynamically scaled EC2 instances for high availability and fault tolerance.",
      },
    },
    threetier: {
      edge: {
        title: "Tier 0 · Route 53 & Application Load Balancer",
        text: "DNS resolves traffic via Route 53 into an internet-facing ALB spread across multiple Availability Zones, performing health checks before routing requests.",
      },
      vpc: {
        title: "Tier 1 · Multi-AZ VPC Networking",
        text: "CloudFormation provisions isolated public and private subnets, route tables, Internet/NAT Gateways, and Security Groups across Availability Zones.",
      },
      compute: {
        title: "Tier 2 · EC2 Auto Scaling Group",
        text: "Runs the application tier across multiple AZs inside private subnets, automatically scaling instance capacity based on demand and CloudWatch metrics.",
      },
      rds: {
        title: "Tier 3 · Amazon RDS Multi-AZ",
        text: "Delivers high-availability relational database storage with synchronous standby replication and automated failover inside isolated database subnets.",
      },
      observability: {
        title: "Ops · CloudWatch, SNS & CloudTrail",
        text: "Monitors infrastructure metrics and logs with CloudWatch alarms, sends real-time notifications via SNS, and audits AWS API activity with CloudTrail.",
      },
    },
  };

  const PROJECT_MODALS = {
    cicd: {
      eyebrow: "Project Architecture",
      title: "Automated CI/CD Pipeline for Web Application Deployment on AWS",
      html: `
        <p style="margin:0;color:var(--text-muted);">
          End-to-end AWS-native release automation eliminating manual server SSH deployments while preserving IAM least privilege and rollback safety.
        </p>
        <ul class="modal-list">
          <li><strong>Source Stage (CodeCommit):</strong> Git repository holding application code and deployment specification files.</li>
          <li><strong>Build Stage (CodeBuild):</strong> Pulls code, runs build/packaging steps, and outputs artifacts to a dedicated <strong>S3</strong> bucket.</li>
          <li><strong>Deploy Stage (CodeDeploy):</strong> Rolls out the new revision to the <strong>EC2 Auto Scaling group</strong> sitting behind an <strong>Application Load Balancer (ALB)</strong>.</li>
          <li><strong>Orchestration (CodePipeline):</strong> Coordinates source-to-production transitions automatically with scoped <strong>IAM</strong> service roles.</li>
        </ul>
        <div class="project-skills" style="margin-top:0.2rem;">
          <span>CodePipeline</span><span>CodeCommit</span><span>CodeBuild</span><span>CodeDeploy</span>
          <span>EC2</span><span>ALB</span><span>Auto Scaling</span><span>IAM</span><span>S3</span>
        </div>
      `,
    },
    "three-tier": {
      eyebrow: "Infrastructure as Code",
      title: "Highly Available 3-Tier Architecture using CloudFormation",
      html: `
        <p style="margin:0;color:var(--text-muted);">
          Declarative, repeatable AWS CloudFormation template provisioning a fault-tolerant web, application, and database stack across multiple Availability Zones.
        </p>
        <ul class="modal-list">
          <li><strong>Network Layer:</strong> Multi-AZ <strong>VPC</strong> segmented into public and private subnets with controlled Security Group traffic flow.</li>
          <li><strong>Ingress &amp; Compute:</strong> <strong>Route 53</strong> + <strong>ALB</strong> distributing traffic to an <strong>EC2 Auto Scaling</strong> group for elastic availability.</li>
          <li><strong>Data Layer:</strong> <strong>RDS Multi-AZ</strong> deployment providing automated failover and data durability inside private subnets.</li>
          <li><strong>Observability &amp; Governance:</strong> <strong>CloudWatch</strong> alarms, <strong>SNS</strong> alerting, and <strong>CloudTrail</strong> audit logs paired with <strong>Bash/Python</strong> helper automation.</li>
        </ul>
        <div class="project-skills" style="margin-top:0.2rem;">
          <span>CloudFormation</span><span>VPC</span><span>EC2</span><span>RDS</span><span>ALB</span>
          <span>CloudWatch</span><span>CloudTrail</span><span>SNS</span><span>Route 53</span><span>Bash/Python</span>
        </div>
      `,
    },
  };

  // Enable scroll reveal animations progressively (content remains visible without JS)
  document.documentElement.classList.add("js-ready");

  // --------------------------------------------------------------------------
  // Toast helper
  // --------------------------------------------------------------------------
  const toastRegion = document.getElementById("toastRegion");

  function showToast(message) {
    if (!toastRegion) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    const dot = document.createElement("span");
    dot.className = "toast-dot";
    const text = document.createElement("span");
    text.textContent = message;
    toast.append(dot, text);
    toastRegion.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 0.22s ease, transform 0.22s ease";
      window.setTimeout(() => toast.remove(), 240);
    }, 2600);
  }

  // --------------------------------------------------------------------------
  // Clipboard helper (works on both https:// and local file://)
  // --------------------------------------------------------------------------
  async function copyText(value, label = "Text") {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      showToast(`${label} copied to clipboard`);
    } catch {
      showToast(`Could not copy automatically — please copy manually`);
    }
  }

  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(copyBtn.dataset.copy, copyBtn.dataset.copyLabel || "Value");
    }
  });

  // --------------------------------------------------------------------------
  // Theme Switcher (4 Themes + localStorage + Keyboard Shortcut 'T')
  // --------------------------------------------------------------------------
  const root = document.documentElement;
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeMenu = document.getElementById("themeMenu");
  const activeThemeLabel = document.getElementById("activeThemeLabel");
  const themeOptions = Array.from(document.querySelectorAll("[data-theme-select]"));

  function applyTheme(themeId, announce = false) {
    const found = THEMES.find((t) => t.id === themeId) || THEMES[0];
    root.setAttribute("data-theme", found.id);
    if (activeThemeLabel) activeThemeLabel.textContent = found.label;

    themeOptions.forEach((btn) => {
      const isMatch = btn.dataset.themeSelect === found.id;
      if (btn.hasAttribute("aria-checked")) {
        btn.setAttribute("aria-checked", String(isMatch));
      }
      btn.classList.toggle("is-active", isMatch);
    });

    try {
      localStorage.setItem("fazila-portfolio-theme", found.id);
    } catch {
      // ignore storage errors in restricted contexts
    }

    if (announce) {
      showToast(`Theme switched to ${found.full}`);
    }
  }

  function closeThemeMenu() {
    if (!themeMenu || !themeToggleBtn) return;
    themeMenu.classList.remove("open");
    themeToggleBtn.setAttribute("aria-expanded", "false");
  }

  function toggleThemeMenu() {
    if (!themeMenu || !themeToggleBtn) return;
    const isOpen = themeMenu.classList.toggle("open");
    themeToggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  let savedTheme = "obsidian";
  try {
    savedTheme = localStorage.getItem("fazila-portfolio-theme") || "obsidian";
  } catch {
    savedTheme = "obsidian";
  }
  applyTheme(savedTheme, false);

  themeToggleBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleThemeMenu();
  });

  themeOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.dataset.themeSelect, true);
      closeThemeMenu();
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#themeSwitcher")) closeThemeMenu();
  });

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    const isTyping = tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.isContentEditable;
    if (e.key === "Escape") {
      closeThemeMenu();
      closeModal();
      closeMobileMenu();
    } else if (!isTyping && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "t") {
      const current = root.getAttribute("data-theme") || "obsidian";
      const idx = THEMES.findIndex((t) => t.id === current);
      const next = THEMES[(idx + 1) % THEMES.length];
      applyTheme(next.id, true);
    }
  });

  // --------------------------------------------------------------------------
  // Mobile Navigation Drawer
  // --------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function closeMobileMenu() {
    mobileDrawer?.classList.remove("open");
    mobileMenuBtn?.setAttribute("aria-expanded", "false");
  }

  mobileMenuBtn?.addEventListener("click", () => {
    const open = mobileDrawer.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // --------------------------------------------------------------------------
  // Scroll Progress, Navbar Shadow, Back-to-Top, Active Nav Spy
  // --------------------------------------------------------------------------
  const scrollProgress = document.getElementById("scrollProgress");
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    navbar?.classList.toggle("scrolled", scrollTop > 12);
    backToTop?.classList.toggle("visible", scrollTop > 420);

    let activeId = sections[0]?.id || "";
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 150) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // --------------------------------------------------------------------------
  // Scroll Reveal Observer
  // --------------------------------------------------------------------------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // --------------------------------------------------------------------------
  // Hero Rotating Subtitle
  // --------------------------------------------------------------------------
  const roleTyped = document.getElementById("roleTyped");
  const phrases = [
    "Secure AWS Infrastructure",
    "CloudFormation & Terraform IaC",
    "Automated CI/CD Pipelines",
    "High-Availability 3-Tier Stacks",
    "Linux, Docker & Kubernetes Ops",
  ];
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  if (roleTyped && !prefersReducedMotion) {
    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = true;

    const tick = () => {
      const current = phrases[phraseIdx];
      if (deleting) {
        charIdx--;
        roleTyped.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          window.setTimeout(tick, 280);
          return;
        }
        window.setTimeout(tick, 32);
      } else {
        charIdx++;
        roleTyped.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          window.setTimeout(tick, 1800);
          return;
        }
        window.setTimeout(tick, 58);
      }
    };
    window.setTimeout(tick, 1800);
  }

  // --------------------------------------------------------------------------
  // Interactive Cloud Terminal
  // --------------------------------------------------------------------------
  const terminalOutput = document.getElementById("terminalOutput");
  const terminalForm = document.getElementById("terminalForm");
  const terminalInput = document.getElementById("terminalInput");
  const terminalClearBtn = document.getElementById("terminalClearBtn");

  function appendTerminalEntry(cmd, html) {
    if (!terminalOutput) return;
    const entry = document.createElement("div");
    entry.className = "term-entry";

    const line = document.createElement("div");
    line.className = "term-line";
    const prompt = document.createElement("span");
    prompt.className = "term-prompt";
    prompt.textContent = "fazila@aws-cloud:~$";
    const cmdSpan = document.createElement("span");
    cmdSpan.className = "term-cmd";
    cmdSpan.textContent = ` ${cmd}`;
    line.append(prompt, cmdSpan);

    const out = document.createElement("div");
    out.className = "term-out";
    out.innerHTML = html;

    entry.append(line, out);
    terminalOutput.appendChild(entry);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function runTerminalCommand(rawCmd) {
    const clean = rawCmd.trim();
    if (!clean) return;
    const lower = clean.toLowerCase();

    if (lower === "clear") {
      if (terminalOutput) terminalOutput.innerHTML = "";
      return;
    }

    if (lower === "help") {
      appendTerminalEntry(
        clean,
        `<div><span class="term-key">commands:</span> whoami, aws, skills, projects, certs, experience, education, contact, theme &lt;name&gt;, clear</div>
         <div class="term-hint">Themes: <code>obsidian</code>, <code>daylight</code>, <code>aurora</code>, <code>terminal</code></div>`
      );
      return;
    }

    if (lower.startsWith("whoami")) {
      appendTerminalEntry(
        clean,
        `<div><span class="term-key">name:</span> Fazila Sayyed</div>
         <div><span class="term-key">role:</span> AWS Cloud Engineer @ Maxora IT Technology (Dec 2025 – Present)</div>
         <div><span class="term-key">education:</span> B.E in Computer Science Engineering (CGPA 7.4/10)</div>`
      );
      return;
    }

    if (lower === "aws" || lower === "skills") {
      appendTerminalEntry(
        clean,
        `<div><span class="term-key">compute:</span> EC2, Auto Scaling, ALB/NLB, Lambda, Elastic Beanstalk, ECS</div>
         <div><span class="term-key">network:</span> VPC, Subnets, Route Tables, NAT/IGW, Route 53, CloudFront, VPN</div>
         <div><span class="term-key">iac/cicd:</span> CloudFormation, Terraform, CodeCommit/Build/Pipeline/Deploy, Jenkins</div>
         <div><span class="term-key">ops:</span> CloudWatch, CloudTrail, IAM, Linux (Ubuntu/AL2), Bash, Python, Docker, K8s</div>`
      );
      return;
    }

    if (lower === "projects") {
      appendTerminalEntry(
        clean,
        `<div>1. <strong>Automated CI/CD Pipeline on AWS</strong> (CodeCommit → CodeBuild → CodeDeploy → ALB/ASG)</div>
         <div>2. <strong>HA 3-Tier Architecture</strong> (CloudFormation, Multi-AZ VPC, EC2 ASG, RDS Multi-AZ)</div>
         <div class="term-hint"><a class="term-link" href="#projects">Jump to interactive diagrams ↓</a></div>`
      );
      return;
    }

    if (lower === "certs" || lower === "certifications") {
      appendTerminalEntry(
        clean,
        `<div>✓ Agentic AI Certified Foundations Associate — <a class="term-link" href="${CERT_URLS.oracle}" target="_blank" rel="noopener noreferrer">Verify (Oracle) ↗</a></div>
         <div>✓ Oracle SQL (Advanced) — <a class="term-link" href="${CERT_URLS.hackerrank}" target="_blank" rel="noopener noreferrer">Verify (HackerRank) ↗</a></div>`
      );
      return;
    }

    if (lower === "experience" || lower === "exp") {
      appendTerminalEntry(
        clean,
        `<div><span class="term-key">Maxora IT Technology</span> (Dec 2025 – Present)</div>
         <div>AWS EC2/S3/IAM/VPC/RDS/CloudWatch, Terraform, Docker, Kubernetes, Linux admin, Git/GitHub, Jenkins CI/CD.</div>`
      );
      return;
    }

    if (lower === "education" || lower === "edu") {
      appendTerminalEntry(
        clean,
        `<div><span class="term-key">degree:</span> B.E in Computer Science Engineering</div>
         <div><span class="term-key">cgpa:</span> 7.4 / 10</div>`
      );
      return;
    }

    if (lower === "contact") {
      appendTerminalEntry(
        clean,
        `<div><span class="term-key">email:</span> <a class="term-link" href="mailto:Fazilasayyed66@gmail.com">Fazilasayyed66@gmail.com</a></div>
         <div><span class="term-key">phone:</span> +91 8275430566</div>
         <div><span class="term-key">linkedin:</span> <a class="term-link" href="https://www.linkedin.com/in/fazila-sayyed-9363a3254" target="_blank" rel="noopener noreferrer">Open profile ↗</a></div>
         <div><span class="term-key">github:</span> <a class="term-link" href="https://github.com/FazilaSayyed/" target="_blank" rel="noopener noreferrer">Open GitHub ↗</a></div>`
      );
      return;
    }

    if (lower === "theme") {
      const current = root.getAttribute("data-theme") || "obsidian";
      const idx = THEMES.findIndex((t) => t.id === current);
      const next = THEMES[(idx + 1) % THEMES.length];
      applyTheme(next.id, true);
      appendTerminalEntry(
        clean,
        `<div>Switched theme to <span class="term-key">${next.full}</span>. Available: obsidian, daylight, aurora, terminal.</div>`
      );
      return;
    }

    if (lower.startsWith("theme ")) {
      const arg = lower.replace("theme ", "").trim();
      const target = THEMES.find((t) => t.id === arg || t.label.toLowerCase() === arg);
      if (target) {
        applyTheme(target.id, true);
        appendTerminalEntry(clean, `<div>Theme set to <span class="term-key">${target.full}</span>.</div>`);
      } else {
        appendTerminalEntry(
          clean,
          `<div>Unknown theme. Choose from: <code>obsidian</code>, <code>daylight</code>, <code>aurora</code>, <code>terminal</code>.</div>`
        );
      }
      return;
    }

    appendTerminalEntry(
      clean,
      `<div>command not found. Type <code>help</code> to see available commands.</div>`
    );
  }

  terminalForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    runTerminalCommand(terminalInput.value);
    terminalInput.value = "";
  });

  document.querySelectorAll("[data-term-cmd]").forEach((chip) => {
    chip.addEventListener("click", () => runTerminalCommand(chip.dataset.termCmd));
  });

  terminalClearBtn?.addEventListener("click", () => {
    if (terminalOutput) terminalOutput.innerHTML = "";
    appendTerminalEntry(
      "status",
      `<div>Terminal cleared. Type <code>help</code> or click a chip below.</div>`
    );
  });

  // --------------------------------------------------------------------------
  // Experience Filter Pills
  // --------------------------------------------------------------------------
  const expButtons = document.querySelectorAll("[data-exp-filter]");
  const expItems = document.querySelectorAll("#expList li");

  expButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.expFilter;
      expButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      expItems.forEach((item) => {
        const cats = (item.dataset.expCat || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  // --------------------------------------------------------------------------
  // Skills Search & Category Filter
  // --------------------------------------------------------------------------
  const skillSearchInput = document.getElementById("skillSearchInput");
  const skillFilterButtons = document.querySelectorAll("[data-skill-cat]");
  const skillCards = Array.from(document.querySelectorAll("#skillsGrid .skill-card"));
  const skillMatchCount = document.getElementById("skillMatchCount");
  const skillEmptyState = document.getElementById("skillEmptyState");
  let activeSkillCat = "all";

  function filterSkills() {
    const query = (skillSearchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    skillCards.forEach((card) => {
      const catMatch = activeSkillCat === "all" || card.dataset.cat === activeSkillCat;
      const tags = Array.from(card.querySelectorAll(".skill-tag"));
      let textMatch = !query || card.querySelector("h3")?.textContent.toLowerCase().includes(query);

      tags.forEach((tag) => {
        const hit = Boolean(query) && tag.textContent.toLowerCase().includes(query);
        tag.classList.toggle("is-match", hit);
        if (hit) textMatch = true;
      });

      const show = catMatch && textMatch;
      card.classList.toggle("is-hidden", !show);
      if (show) visibleCount++;
    });

    if (skillMatchCount) {
      skillMatchCount.textContent = `${visibleCount} ${visibleCount === 1 ? "domain" : "domains"}`;
    }
    skillEmptyState?.classList.toggle("hidden", visibleCount > 0);
  }

  skillSearchInput?.addEventListener("input", filterSkills);
  skillFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSkillCat = btn.dataset.skillCat;
      skillFilterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      filterSkills();
    });
  });

  // --------------------------------------------------------------------------
  // Interactive Architecture Diagram Nodes
  // --------------------------------------------------------------------------
  document.querySelectorAll(".arch-node").forEach((node) => {
    node.addEventListener("click", () => {
      const arch = node.dataset.arch;
      const key = node.dataset.node;
      const data = ARCH_DETAILS[arch]?.[key];
      if (!data) return;

      document.querySelectorAll(`.arch-node[data-arch="${arch}"]`).forEach((n) => {
        n.classList.toggle("active", n === node);
      });

      const inspector = document.getElementById(
        arch === "cicd" ? "cicdInspector" : "threetierInspector"
      );
      if (inspector) {
        const titleEl = inspector.querySelector("strong");
        const textEl = inspector.querySelector("p");
        if (titleEl) titleEl.textContent = data.title;
        if (textEl) textEl.textContent = data.text;
      }
    });
  });

  // --------------------------------------------------------------------------
  // Modal System (Project Notes & Certificate Verification / Preview)
  // --------------------------------------------------------------------------
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  let lastFocusedEl = null;

  function openModal(eyebrow, title, html) {
    if (!modalBackdrop || !modalBody) return;
    lastFocusedEl = document.activeElement;
    if (modalEyebrow) modalEyebrow.textContent = eyebrow;
    if (modalTitle) modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  function closeModal() {
    if (!modalBackdrop || !modalBackdrop.classList.contains("open")) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    if (modalBody) modalBody.innerHTML = "";
    document.body.style.overflow = "";
    lastFocusedEl?.focus();
  }

  modalCloseBtn?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.querySelectorAll("[data-project-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = PROJECT_MODALS[btn.dataset.projectModal];
      if (info) openModal(info.eyebrow, info.title, info.html);
    });
  });

  document.querySelectorAll("[data-cert-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.certModal;
      if (type === "oracle") {
        openModal(
          "Verified Badge · Oracle University",
          "Agentic AI Certified Foundations Associate",
          `
            <p style="margin:0;color:var(--text-muted);">
              Official digital badge hosted on Oracle MyLearn Education Catalog. Use the button below to verify live issuer authenticity directly on Oracle’s portal.
            </p>
            <div>
              <span class="meta-label">Full Badge Verification URL</span>
              <div class="modal-url-box">${CERT_URLS.oracle}</div>
            </div>
            <div class="modal-actions">
              <a href="${CERT_URLS.oracle}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                <span>Verify on Oracle Portal ↗</span>
              </a>
              <button type="button" class="btn btn-secondary" data-copy="${CERT_URLS.oracle}" data-copy-label="Oracle verification URL">
                <span>Copy Verification Link</span>
              </button>
            </div>
          `
        );
      } else if (type === "hackerrank") {
        openModal(
          "Verified Certificate · HackerRank",
          "Oracle SQL (Advanced) — Live Certificate Preview",
          `
            <p style="margin:0;color:var(--text-muted);font-size:0.88rem;">
              Embedded directly from HackerRank’s official certificate viewer. If your browser blocks embedded frames or you are offline, click <strong>Open on HackerRank ↗</strong>.
            </p>
            <div class="modal-iframe-wrap">
              <iframe
                src="${CERT_URLS.hackerrank}"
                title="HackerRank SQL Advanced Certificate"
                loading="lazy"
                referrerpolicy="no-referrer"
              ></iframe>
            </div>
            <div class="modal-actions">
              <a href="${CERT_URLS.hackerrank}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                <span>Open on HackerRank ↗</span>
              </a>
              <button type="button" class="btn btn-secondary" data-copy="${CERT_URLS.hackerrank}" data-copy-label="HackerRank verification URL">
                <span>Copy Verification Link</span>
              </button>
            </div>
          `
        );
      }
    });
  });

  // --------------------------------------------------------------------------
  // Contact Form -> Pre-filled Mailto Draft
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName")?.value.trim() || "";
    const email = document.getElementById("senderEmail")?.value.trim() || "";
    const subject = document.getElementById("senderSubject")?.value.trim() || "Portfolio Inquiry";
    const message = document.getElementById("senderMessage")?.value.trim() || "";

    const body = `Hi Fazila,\n\n${message}\n\nBest regards,\n${name}${email ? `\n(${email})` : ""}`;
    const mailto = `mailto:Fazilasayyed66@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    showToast("Opening email draft in your mail app");
  });

  // Dynamic footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
