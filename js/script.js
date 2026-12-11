const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
const progressBar = document.querySelector(".scroll-progress span");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const toast = document.querySelector(".toast");

function closeMenu(returnFocus = false) {
    menuToggle?.setAttribute("aria-expanded", "false");
    mobileNav?.classList.remove("open");
    mobileNav?.setAttribute("aria-hidden", "true");
    if (mobileNav) mobileNav.inert = true;
    header?.classList.remove("menu-visible");
    document.body.classList.remove("menu-open");
    if (returnFocus) menuToggle?.focus();
}

menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileNav?.classList.toggle("open", !isOpen);
    mobileNav?.setAttribute("aria-hidden", String(isOpen));
    if (mobileNav) mobileNav.inert = isOpen;
    header?.classList.toggle("menu-visible", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
    if (!isOpen) window.setTimeout(() => mobileNav?.querySelector("a")?.focus(), 50);
});

mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") closeMenu(true);
});

function updatePageChrome() {
    const scrollTop = window.scrollY;
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? scrollTop / scrollableHeight : 0;

    header?.classList.toggle("scrolled", scrollTop > 20);
    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
}

updatePageChrome();
window.addEventListener("scroll", updatePageChrome, { passive: true });
window.addEventListener("resize", updatePageChrome);

const revealTargets = document.querySelectorAll(
    ".section-heading, .project-copy, .project-visual, .lab-heading, .lab-card, .method-heading, .method, .profile-heading, .profile-copy, .capability-row, .contact-copy, .contact-email-wrap"
);

if (!reduceMotion.matches && "IntersectionObserver" in window) {
    revealTargets.forEach((target) => target.classList.add("will-reveal"));

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -45px"
    });

    revealTargets.forEach((target) => revealObserver.observe(target));
}

const observedSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll('.desktop-nav a[href^="#"]');

if ("IntersectionObserver" in window) {
    const navigationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            navLinks.forEach((link) => {
                const isActive = link.getAttribute("href") === `#${entry.target.id}`;
                link.classList.toggle("active", isActive);
                if (isActive) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        });
    }, {
        rootMargin: "-35% 0px -55%",
        threshold: 0
    });

    observedSections.forEach((section) => navigationObserver.observe(section));
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();

function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

const nepalTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kathmandu",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
});

const nepalDateTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kathmandu",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
});

function updateNepalClock() {
    const now = new Date();
    const shortTime = nepalTime.format(now);
    const dateParts = nepalDateTime.formatToParts(now);
    const part = (type) => dateParts.find((item) => item.type === type)?.value ?? "";

    document.querySelectorAll("[data-clock]").forEach((element) => {
        element.textContent = shortTime;
        element.setAttribute("aria-label", `${shortTime} Nepal time`);
    });

    document.querySelectorAll("[data-clock-long]").forEach((element) => {
        element.textContent = `${part("day")} ${part("month")} · ${part("hour")}:${part("minute")} NPT`;
    });
}

updateNepalClock();
window.setInterval(updateNepalClock, 30_000);

const scrambleTarget = document.querySelector("[data-scramble]");

function scrambleText(element) {
    if (!element || reduceMotion.matches) return;
    const finalText = element.textContent.trim();
    const glyphs = "01!<>/{}[]";
    let frame = 0;
    const totalFrames = 14;

    const interval = window.setInterval(() => {
        const revealLength = Math.floor((frame / totalFrames) * finalText.length);
        element.textContent = [...finalText].map((character, index) => {
            if (character === " ") return " ";
            if (index < revealLength) return character;
            return glyphs[Math.floor(Math.random() * glyphs.length)];
        }).join("");

        frame += 1;
        if (frame > totalFrames) {
            window.clearInterval(interval);
            element.textContent = finalText;
        }
    }, 38);
}

window.setTimeout(() => scrambleText(scrambleTarget), 480);

function updateSpotlight(event) {
    const target = event.currentTarget;
    const bounds = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    target.style.setProperty("--my", `${event.clientY - bounds.top}px`);
    target.classList.add("is-active");
}

if (!reduceMotion.matches) {
    document.querySelectorAll(".spotlight").forEach((target) => {
        target.addEventListener("pointermove", updateSpotlight, { passive: true });
        target.addEventListener("pointerleave", () => target.classList.remove("is-active"));
    });
}

const portrait = document.querySelector("[data-reticle]");

portrait?.addEventListener("pointermove", (event) => {
    if (reduceMotion.matches || event.pointerType === "touch") return;

    const bounds = portrait.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const normalizedX = x / bounds.width - 0.5;
    const normalizedY = y / bounds.height - 0.5;
    const reticle = portrait.querySelector(".reticle");
    const readout = portrait.querySelector(".reticle-readout");

    portrait.classList.add("is-tracking");
    portrait.classList.toggle("is-flipped", x > bounds.width - 110);
    portrait.style.setProperty("--rx", `${normalizedX * 4}deg`);
    portrait.style.setProperty("--ry", `${normalizedY * -4}deg`);

    if (reticle) reticle.style.transform = `translate(${x}px, ${y}px)`;
    if (readout) {
        readout.textContent = `X ${String(Math.round(x)).padStart(3, "0")} · Y ${String(Math.round(y)).padStart(3, "0")}`;
    }
});

portrait?.addEventListener("pointerleave", () => {
    portrait.classList.remove("is-tracking", "is-flipped");
    portrait.style.removeProperty("--rx");
    portrait.style.removeProperty("--ry");
});

if (!reduceMotion.matches) {
    document.querySelectorAll(".magnetic").forEach((element) => {
        element.addEventListener("pointermove", (event) => {
            const bounds = element.getBoundingClientRect();
            element.style.setProperty("--mgx", `${(event.clientX - bounds.left - bounds.width / 2) * 0.13}px`);
            element.style.setProperty("--mgy", `${(event.clientY - bounds.top - bounds.height / 2) * 0.13}px`);
        });

        element.addEventListener("pointerleave", () => {
            element.style.removeProperty("--mgx");
            element.style.removeProperty("--mgy");
        });
    });
}

const methodTabs = [...document.querySelectorAll(".method-tab")];

function activateMethodTab(tab, focus = false) {
    methodTabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
    });

    if (focus) tab.focus();
}

methodTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateMethodTab(tab));
    tab.addEventListener("keydown", (event) => {
        let nextIndex = null;

        if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % methodTabs.length;
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + methodTabs.length) % methodTabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = methodTabs.length - 1;

        if (nextIndex !== null) {
            event.preventDefault();
            activateMethodTab(methodTabs[nextIndex], true);
        }
    });
});

const copyButtons = document.querySelectorAll("[data-copy]");

async function copyText(text) {
    if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
    }

    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    if (!copied) throw new Error("Clipboard command was rejected.");
}

copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
        try {
            await copyText(button.dataset.copy);
            const originalLabel = button.textContent;
            button.textContent = "Copied ✓";
            showToast("Email address copied");
            window.setTimeout(() => {
                button.textContent = originalLabel;
            }, 2200);
        } catch (error) {
            showToast("Copy failed — select the email address manually");
            console.error("Clipboard copy failed:", error);
        }
    });
});

const emailDialog = document.querySelector("#email-dialog");
const emailDialogClose = document.querySelector(".email-dialog-close");
const emailChoiceTriggers = document.querySelectorAll(".email-choice-trigger");
let previousEmailFocus = null;

function openEmailDialog(event) {
    if (!emailDialog || typeof emailDialog.showModal !== "function") return;
    if (event) {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
    }

    previousEmailFocus = document.activeElement;
    emailDialog.showModal();
}

emailChoiceTriggers.forEach((trigger) => trigger.addEventListener("click", openEmailDialog));
emailDialogClose?.addEventListener("click", () => emailDialog?.close());

emailDialog?.addEventListener("click", (event) => {
    if (event.target === emailDialog) emailDialog.close();
});

emailDialog?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => emailDialog.close());
});

emailDialog?.addEventListener("close", () => {
    if (previousEmailFocus instanceof HTMLElement) previousEmailFocus.focus();
});

const palette = document.querySelector("#palette");
const paletteInput = document.querySelector("#palette-input");
const paletteList = document.querySelector("#palette-list");
const paletteTriggers = document.querySelectorAll(".cmdk-trigger");
let paletteSelection = 0;
let previousPaletteFocus = null;

const commands = [
    { group: "Navigate", label: "Selected work", hint: "01 · #work", action: () => jumpTo("#work") },
    { group: "Navigate", label: "Projects in progress", hint: "04 builds · #in-progress", action: () => jumpTo("#in-progress") },
    { group: "Navigate", label: "Security method", hint: "02 · #method", action: () => jumpTo("#method") },
    { group: "Navigate", label: "Profile", hint: "03 · #profile", action: () => jumpTo("#profile") },
    { group: "Navigate", label: "Capabilities", hint: "04 · #capabilities", action: () => jumpTo("#capabilities") },
    { group: "Navigate", label: "Start a conversation", hint: "05 · #contact", action: () => jumpTo("#contact") },
    { group: "Actions", label: "Copy email address", hint: "Clipboard", action: copyEmail },
    { group: "Actions", label: "Open GitHub profile", hint: "External ↗", action: () => window.open("https://github.com/nix-shadow", "_blank", "noopener,noreferrer") },
    { group: "Actions", label: "Email Anupam", hint: "Gmail or mail app", action: () => window.setTimeout(openEmailDialog, 0) }
];

function jumpTo(selector) {
    const section = document.querySelector(selector);
    section?.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", selector);
}

async function copyEmail() {
    try {
        await copyText("adhikarianupam89@gmail.com");
        showToast("Email address copied");
    } catch (error) {
        showToast("Copy failed — select the email address manually");
        console.error("Clipboard copy failed:", error);
    }
}

function filteredCommands() {
    const query = paletteInput?.value.trim().toLowerCase() ?? "";
    return commands.filter((command) => `${command.label} ${command.hint} ${command.group}`.toLowerCase().includes(query));
}

function renderPalette() {
    if (!paletteList || !paletteInput) return;
    const results = filteredCommands();
    paletteList.replaceChildren();
    paletteSelection = Math.min(paletteSelection, Math.max(results.length - 1, 0));

    if (!results.length) {
        const empty = document.createElement("li");
        empty.className = "palette-empty";
        empty.textContent = "No matching command";
        paletteList.append(empty);
        paletteInput.removeAttribute("aria-activedescendant");
        return;
    }

    let renderedGroup = "";
    results.forEach((command, index) => {
        if (command.group !== renderedGroup) {
            renderedGroup = command.group;
            const group = document.createElement("li");
            group.className = "palette-group";
            group.setAttribute("role", "presentation");
            group.textContent = command.group;
            paletteList.append(group);
        }

        const item = document.createElement("li");
        item.id = `command-${index}`;
        item.className = "palette-item";
        item.setAttribute("role", "option");
        item.setAttribute("aria-selected", String(index === paletteSelection));
        item.dataset.index = String(index);

        const label = document.createElement("span");
        label.textContent = command.label;
        const hint = document.createElement("small");
        hint.textContent = command.hint;
        item.append(label, hint);
        item.addEventListener("pointerenter", () => selectPaletteItem(index));
        item.addEventListener("click", () => runPaletteCommand(index));
        paletteList.append(item);
    });

    paletteInput.setAttribute("aria-activedescendant", `command-${paletteSelection}`);
}

function selectPaletteItem(index) {
    const results = filteredCommands();
    if (!results.length) return;
    paletteSelection = (index + results.length) % results.length;
    paletteList?.querySelectorAll(".palette-item").forEach((item, itemIndex) => {
        item.setAttribute("aria-selected", String(itemIndex === paletteSelection));
    });
    paletteInput?.setAttribute("aria-activedescendant", `command-${paletteSelection}`);
    document.getElementById(`command-${paletteSelection}`)?.scrollIntoView({ block: "nearest" });
}

function runPaletteCommand(index = paletteSelection) {
    const command = filteredCommands()[index];
    if (!command) return;
    palette?.close();
    command.action();
}

function openPalette() {
    if (!palette || palette.open) return;
    previousPaletteFocus = document.activeElement;
    paletteInput.value = "";
    paletteSelection = 0;
    renderPalette();
    palette.showModal();
    window.setTimeout(() => paletteInput.focus(), 0);
}

paletteTriggers.forEach((trigger) => trigger.addEventListener("click", openPalette));
paletteInput?.addEventListener("input", () => {
    paletteSelection = 0;
    renderPalette();
});

paletteInput?.addEventListener("keydown", (event) => {
    const commandCount = filteredCommands().length;
    if (event.key === "ArrowDown" && commandCount) {
        event.preventDefault();
        selectPaletteItem(paletteSelection + 1);
    }
    if (event.key === "ArrowUp" && commandCount) {
        event.preventDefault();
        selectPaletteItem(paletteSelection - 1);
    }
    if (event.key === "Enter") {
        event.preventDefault();
        runPaletteCommand();
    }
});

palette?.addEventListener("click", (event) => {
    if (event.target === palette) palette.close();
});

palette?.addEventListener("close", () => {
    if (previousPaletteFocus instanceof HTMLElement) previousPaletteFocus.focus();
});

document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPalette();
    }
});

const networkCanvas = document.querySelector(".net-canvas");

if (networkCanvas) {
    const context = networkCanvas.getContext("2d");
    let nodes = [];
    let animationFrame = 0;
    let canvasVisible = true;
    let lastFrame = 0;

    function resizeNetwork() {
        const bounds = networkCanvas.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        networkCanvas.width = Math.round(bounds.width * ratio);
        networkCanvas.height = Math.round(bounds.height * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);

        const nodeCount = Math.max(18, Math.min(42, Math.round(bounds.width / 34)));
        nodes = Array.from({ length: nodeCount }, (_, index) => ({
            x: Math.random() * bounds.width,
            y: Math.random() * bounds.height,
            vx: (Math.random() - 0.5) * 0.12,
            vy: (Math.random() - 0.5) * 0.12,
            radius: index % 7 === 0 ? 1.5 : 0.8
        }));
        drawNetwork(0);
    }

    function drawNetwork(timestamp) {
        if (!context || !canvasVisible || document.hidden) return;
        const bounds = networkCanvas.getBoundingClientRect();
        const elapsed = timestamp ? Math.min(timestamp - lastFrame, 32) : 1;
        lastFrame = timestamp;

        context.clearRect(0, 0, bounds.width, bounds.height);

        nodes.forEach((node, firstIndex) => {
            if (!reduceMotion.matches && timestamp) {
                node.x += node.vx * elapsed;
                node.y += node.vy * elapsed;
                if (node.x < 0 || node.x > bounds.width) node.vx *= -1;
                if (node.y < 0 || node.y > bounds.height) node.vy *= -1;
            }

            for (let secondIndex = firstIndex + 1; secondIndex < nodes.length; secondIndex += 1) {
                const other = nodes[secondIndex];
                const dx = node.x - other.x;
                const dy = node.y - other.y;
                const distance = Math.hypot(dx, dy);
                if (distance > 145) continue;

                context.beginPath();
                context.moveTo(node.x, node.y);
                context.lineTo(other.x, other.y);
                context.strokeStyle = `rgba(200, 255, 77, ${(1 - distance / 145) * 0.085})`;
                context.lineWidth = 0.6;
                context.stroke();
            }

            context.beginPath();
            context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            context.fillStyle = "rgba(200, 255, 77, 0.26)";
            context.fill();
        });
    }

    function animateNetwork(timestamp) {
        if (!reduceMotion.matches && canvasVisible && !document.hidden) {
            if (timestamp - lastFrame > 32) drawNetwork(timestamp);
            animationFrame = window.requestAnimationFrame(animateNetwork);
        }
    }

    resizeNetwork();

    if (!reduceMotion.matches) {
        animationFrame = window.requestAnimationFrame(animateNetwork);
    }

    const canvasObserver = new IntersectionObserver(([entry]) => {
        const wasVisible = canvasVisible;
        canvasVisible = entry.isIntersecting;
        if (canvasVisible && !wasVisible && !reduceMotion.matches) {
            lastFrame = 0;
            animationFrame = window.requestAnimationFrame(animateNetwork);
        } else if (!canvasVisible) {
            window.cancelAnimationFrame(animationFrame);
        }
    }, { threshold: 0.01 });

    canvasObserver.observe(networkCanvas);
    window.addEventListener("resize", resizeNetwork);
    document.addEventListener("visibilitychange", () => {
        window.cancelAnimationFrame(animationFrame);
        if (!document.hidden && canvasVisible && !reduceMotion.matches) {
            lastFrame = 0;
            animationFrame = window.requestAnimationFrame(animateNetwork);
        }
    });
}
