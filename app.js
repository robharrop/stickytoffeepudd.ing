(() => {
  "use strict";

  const STORAGE_KEY = "stp_state_v1";

  const SAUCE_LEVELS = [
    { name: "Polite Drizzle", mult: 0.75 },
    { name: "Sharrow Bay Standard", mult: 1.0 },
    { name: "Pub Generous", mult: 1.35 },
    { name: "Structural Hazard", mult: 1.75 },
  ];

  const STYLE_META = {
    sharrow: {
      note: "<strong>Sharrow Bay Classic:</strong> Coulson’s iconic blueprint—bright caster sugar in the sponge, deep dark toffee sauce, and zero fuss.",
      sauceHeading: "For the Toffee Sauce",
    },
    treacle: {
      note: "<strong>Dark &amp; Treacly:</strong> Dates steeped in hot strong black tea, dark muscovado sugar, and a spoonful of black treacle for maximum smoky depth.",
      sauceHeading: "For the Dark Treacle Toffee Sauce",
    },
    hopkinson: {
      note: "<strong>Hopkinson Grill Trick:</strong> Two sauces—one thick topping flashed under a hot grill until bubbling and caramelised, plus an extra warm pouring sauce.",
      sauceHeading: "For the Two Sauces (Grill Topping + Pouring)",
    },
  };

  // Base quantities for 6 servings
  const RECIPES = {
    sharrow: {
      sponge: [
        { id: "dates", qty: 175, kind: "mass", name: "pitted dates, finely chopped" },
        { id: "liquid", qty: 275, kind: "vol", name: "boiling water" },
        { id: "bicarb", qty: 1, kind: "tsp", name: "bicarbonate of soda" },
        { id: "butter", qty: 50, kind: "mass", name: "unsalted butter, softened" },
        { id: "sugar", qty: 175, kind: "mass", name: "caster sugar (superfine)" },
        { id: "eggs", qty: 2, kind: "egg", name: "large free-range eggs" },
        { id: "flour", qty: 175, kind: "mass", name: "self-raising flour" },
        { id: "vanilla", qty: 1, kind: "tsp", name: "pure vanilla extract" },
        { id: "salt", qty: 0.25, kind: "tsp", name: "fine sea salt" },
      ],
      sauce: [
        { id: "s_butter", qty: 100, kind: "mass", name: "unsalted butter" },
        { id: "s_sugar", qty: 150, kind: "mass", name: "dark muscovado sugar (or demerara)" },
        { id: "s_treacle", qty: 1, kind: "tbsp", name: "black treacle (optional, for depth)" },
        { id: "s_cream", qty: 250, kind: "vol", name: "double / heavy cream" },
        { id: "s_salt", qty: 0.5, kind: "tsp", name: "flaky sea salt" },
      ],
      steps: [
        {
          id: "step_1",
          text: "Put the chopped dates in a heatproof bowl, pour over the boiling water, and stir in the bicarbonate of soda. It will fizz briefly. Let steep until softened and warm.",
          timer: { label: "Date Steep", seconds: 12 * 60 },
        },
        {
          id: "step_2",
          text: "Heat the oven to {{TEMP}} and butter a deep 20–22cm (8–9in) baking dish or cake tin generously.",
        },
        {
          id: "step_3",
          text: "Cream the softened butter and caster sugar together until pale and fluffy. Beat in the eggs one at a time, followed by the vanilla.",
        },
        {
          id: "step_4",
          text: "Fold in the self-raising flour and salt, then stir in the soaked dates along with every drop of their soaking liquid. The batter will look surprisingly loose—don’t panic, that is the secret.",
        },
        {
          id: "step_5",
          text: "Pour into the buttered dish and bake until risen, dark golden, and a skewer pushed into the centre comes out clean.",
          timer: { label: "Oven Bake", seconds: 38 * 60 },
        },
        {
          id: "step_6",
          text: "Meanwhile, melt the butter, sugar, treacle (if using), cream, and salt in a saucepan over medium heat. Bring to a gentle bubble and simmer until glossy.",
          timer: { label: "Sauce Simmer", seconds: 4 * 60 },
        },
        {
          id: "step_7",
          text: "Poke a few skewer holes across the warm sponge and ladle half the hot toffee sauce over so it soaks in. Serve warm with the remaining sauce and a generous spoonful of cold clotted cream.",
        },
      ],
    },
    treacle: {
      sponge: [
        { id: "dates", qty: 200, kind: "mass", name: "pitted Medjool dates, finely chopped" },
        { id: "liquid", qty: 275, kind: "vol", name: "hot strong brewed black tea (or espresso)" },
        { id: "bicarb", qty: 1, kind: "tsp", name: "bicarbonate of soda" },
        { id: "butter", qty: 60, kind: "mass", name: "unsalted butter, softened" },
        { id: "sugar", qty: 150, kind: "mass", name: "dark muscovado sugar" },
        { id: "treacle", qty: 2, kind: "tbsp", name: "black treacle (or dark molasses)" },
        { id: "eggs", qty: 2, kind: "egg", name: "large free-range eggs" },
        { id: "flour", qty: 175, kind: "mass", name: "self-raising flour" },
        { id: "salt", qty: 0.5, kind: "tsp", name: "fine sea salt" },
      ],
      sauce: [
        { id: "s_butter", qty: 110, kind: "mass", name: "salted butter" },
        { id: "s_sugar", qty: 165, kind: "mass", name: "dark muscovado sugar" },
        { id: "s_treacle", qty: 2, kind: "tbsp", name: "black treacle" },
        { id: "s_cream", qty: 275, kind: "vol", name: "double / heavy cream" },
        { id: "s_salt", qty: 0.5, kind: "tsp", name: "flaky sea salt" },
      ],
      steps: [
        {
          id: "step_1",
          text: "Pour the hot strong tea over the chopped dates and stir in the bicarbonate of soda. Let steep until jammy, then mash lightly with a fork if you prefer a smoother crumb.",
          timer: { label: "Tea & Date Steep", seconds: 12 * 60 },
        },
        {
          id: "step_2",
          text: "Heat the oven to {{TEMP}} and thoroughly butter a deep 20–22cm (8–9in) baking dish.",
        },
        {
          id: "step_3",
          text: "Beat the butter, dark muscovado sugar, and black treacle together until rich and fluffy. Beat in the eggs one at a time.",
        },
        {
          id: "step_4",
          text: "Fold in the self-raising flour and salt, then stir in the tea-soaked dates and all their liquid until you have a dark, pourable batter.",
        },
        {
          id: "step_5",
          text: "Bake until deeply dark, springy to the touch, and a skewer inserted into the middle comes out clean.",
          timer: { label: "Oven Bake", seconds: 38 * 60 },
        },
        {
          id: "step_6",
          text: "Simmer the butter, muscovado sugar, black treacle, cream, and flaky salt in a heavy pan, stirring until molten and dark amber.",
          timer: { label: "Sauce Simmer", seconds: 5 * 60 },
        },
        {
          id: "step_7",
          text: "Prick the hot sponge all over, drench with half the treacle toffee sauce, and serve immediately with extra sauce and fridge-cold clotted cream.",
        },
      ],
    },
    hopkinson: {
      sponge: [
        { id: "dates", qty: 175, kind: "mass", name: "pitted dates, chopped" },
        { id: "liquid", qty: 275, kind: "vol", name: "boiling water" },
        { id: "bicarb", qty: 1, kind: "tsp", name: "rounded bicarbonate of soda" },
        { id: "butter", qty: 50, kind: "mass", name: "salted butter, softened" },
        { id: "sugar_d", qty: 75, kind: "mass", name: "demerara sugar" },
        { id: "sugar_m", qty: 75, kind: "mass", name: "dark brown / molasses sugar" },
        { id: "eggs", qty: 2, kind: "egg", name: "large free-range eggs" },
        { id: "flour", qty: 175, kind: "mass", name: "self-raising flour" },
        { id: "vanilla", qty: 1, kind: "tsp", name: "pure vanilla extract" },
      ],
      sauce: [
        { id: "s_g_cream", qty: 250, kind: "vol", name: "double cream (for grill topping)" },
        { id: "s_g_butter", qty: 80, kind: "mass", name: "salted butter (for grill topping)" },
        { id: "s_g_sugar", qty: 80, kind: "mass", name: "dark brown sugar (for grill topping)" },
        { id: "s_p_cream", qty: 300, kind: "vol", name: "whipping or double cream (for extra pouring sauce)" },
        { id: "s_p_butter", qty: 50, kind: "mass", name: "salted butter (for extra pouring sauce)" },
        { id: "s_p_sugar", qty: 50, kind: "mass", name: "dark brown sugar (for extra pouring sauce)" },
      ],
      steps: [
        {
          id: "step_1",
          text: "Steep the chopped dates in the boiling water with the bicarbonate of soda until softened and slightly cooled.",
          timer: { label: "Date Steep", seconds: 10 * 60 },
        },
        {
          id: "step_2",
          text: "Heat the oven to {{TEMP}} and butter a wide, grill-safe baking dish.",
        },
        {
          id: "step_3",
          text: "Blitz or beat the butter, both sugars, eggs, flour, vanilla, and soaked dates (plus liquid) into a smoothish, wet batter.",
        },
        {
          id: "step_4",
          text: "Pour into the buttered dish and bake until just firm and a skewer comes out clean.",
          timer: { label: "Oven Bake", seconds: 35 * 60 },
        },
        {
          id: "step_5",
          text: "In two separate pans, whisk together the grill topping ingredients and the extra pouring sauce ingredients, bringing each gently to a boil for 2–3 minutes.",
          timer: { label: "Simmer Sauces", seconds: 3 * 60 },
        },
        {
          id: "step_6",
          text: "Pour the thicker grill topping evenly over the warm sponge and slide under a preheated moderate grill (broiler) until fiercely bubbling and caramelised. Watch it like a hawk.",
          timer: { label: "Grill Caramelise", seconds: 3 * 60 },
        },
        {
          id: "step_7",
          text: "Spoon into warm bowls, pour the extra toffee sauce around the edges, and crown with cold clotted cream (Simon Hopkinson allows cold double cream, but we stand firm).",
        },
      ],
    },
  };

  const POLL_BASE = {
    clotted: 68,
    double: 15,
    icecream: 11,
    custard: 6,
  };

  const POLL_VERDICTS = {
    clotted: {
      approved: true,
      html: "<strong>Correct.</strong> Cold, unsweetened clotted cream melts into thick velvety ribbons against the hot toffee instead of turning into watery soup. You have passed the tribunal.",
    },
    double: {
      approved: false,
      html: "<strong>Honourable mention.</strong> Cold unwhipped double cream is Simon Hopkinson’s own purist pick—rich, unsweetened, and genuinely lovely. Just one notch shy of clotted cream.",
    },
    icecream: {
      approved: false,
      html: "<strong>Under protest.</strong> We respect the hot-and-cold instinct, but vanilla ice cream adds extra sugar and dissolves into tepid beige milk in roughly 87 seconds.",
    },
    custard: {
      approved: false,
      html: "<strong>Chaotic neutral.</strong> Hot sweet sauce poured over hot sweet sauce is bold maximalism. Delicious on a freezing January Tuesday, legally questionable in polite society.",
    },
  };

  const $ = (sel) => document.querySelector(sel);
  const state = loadState();

  function loadState() {
    const defaults = {
      servings: 6,
      unit: "metric",
      sauceIdx: 1,
      style: "sharrow",
      checked: {},
      vote: null,
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return saved ? { ...defaults, ...saved } : defaults;
    } catch {
      return defaults;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore private-mode storage errors
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const toastEl = $("#toast");
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function formatFraction(val) {
    const rounded = Math.round(val * 4) / 4;
    const whole = Math.floor(rounded);
    const frac = rounded - whole;
    const map = { 0.25: "¼", 0.5: "½", 0.75: "¾" };
    if (whole === 0 && frac === 0) return "¼";
    if (frac === 0) return String(whole);
    return whole > 0 ? `${whole}${map[frac]}` : map[frac];
  }

  function formatQuantity(item, factor) {
    const raw = item.qty * factor;
    if (item.kind === "egg") {
      const n = Math.max(1, Math.round(raw * 2) / 2);
      return Number.isInteger(n) ? String(n) : formatFraction(n);
    }
    if (item.kind === "tsp") return `${formatFraction(raw)} tsp`;
    if (item.kind === "tbsp") return `${formatFraction(raw)} tbsp`;
    if (state.unit === "metric") {
      if (item.kind === "mass") {
        const g = raw < 20 ? Math.round(raw) : Math.round(raw / 5) * 5;
        return `${g}g`;
      }
      if (item.kind === "vol") {
        const ml = Math.round(raw / 5) * 5;
        return `${ml}ml`;
      }
    } else {
      if (item.kind === "mass") {
        const oz = raw / 28.3495;
        return oz >= 16
          ? `${(oz / 16).toFixed(2).replace(/\.?0+$/, "")} lb`
          : `${formatFraction(oz)} oz`;
      }
      if (item.kind === "vol") {
        const cups = raw / 236.588;
        return `${formatFraction(cups)} ${cups > 1.05 ? "cups" : "cup"}`;
      }
    }
    return String(Math.round(raw));
  }

  // =========================================================================
  // Module 1: Hero Interactive Pudding (index.html)
  // =========================================================================
  function initHeroPudding() {
    const puddingStage = $("#pudding-stage");
    if (!puddingStage) return;

    const pourBtn = $("#pour-sauce-btn");
    const sauceCountLabel = $("#sauce-count-label");
    const creamBtn = $("#more-cream-btn");
    const puddingCaption = $("#pudding-caption");

    let heroSauce = 1;
    let heroCream = 1;

    const HERO_CAPTIONS = {
      1: "Status: Respectably sauced & topped with cold Cornish clotted cream.",
      2: "Status: Generous pub pour. Toffee is now cascading down the flanks.",
      3: "Status: Sharrow Bay maximalism. The plate rim is under serious pressure.",
      4: "Status: Structural hazard achieved. Clotted cream holding the perimeter.",
    };

    function updateHeroPudding() {
      puddingStage.dataset.sauceLevel = String(heroSauce);
      puddingStage.dataset.cream = String(heroCream);
      sauceCountLabel.textContent = `${heroSauce}×`;
      const creamNote =
        heroCream === 1
          ? ""
          : heroCream === 2
            ? " (+ Double clotted cream)"
            : " (+ Heroic clotted cream mountain)";
      puddingCaption.textContent = HERO_CAPTIONS[heroSauce] + creamNote;
    }

    pourBtn.addEventListener("click", () => {
      heroSauce = heroSauce >= 4 ? 1 : heroSauce + 1;
      updateHeroPudding();
    });

    creamBtn.addEventListener("click", () => {
      heroCream = heroCream >= 3 ? 1 : heroCream + 1;
      updateHeroPudding();
    });
  }

  // =========================================================================
  // Module 2: Recipe Engine & Timers (recipe.html)
  // =========================================================================
  function initRecipe() {
    if (!$("#recipe-app")) return;

    const servingsVal = $("#servings-val");
    const sauceSlider = $("#sauce-slider");
    const sauceLevelName = $("#sauce-level-name");
    const styleNote = $("#style-note");
    const sauceHeading = $("#sauce-heading");
    const ovenTemp = $("#oven-temp");
    const spongeList = $("#sponge-ingredients");
    const sauceList = $("#sauce-ingredients");
    const methodList = $("#method-steps");

    const timerDock = $("#timer-dock");
    const timerLabelEl = $("#timer-label");
    const timerDisplayEl = $("#timer-display");
    const timerToggleBtn = $("#timer-toggle-btn");
    const timerResetBtn = $("#timer-reset-btn");

    let timerRemaining = 0;
    let timerRunning = false;
    let timerInterval = null;

    function formatClock(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    function playChime() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.18);
          gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + i * 0.18 + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.18 + 0.55);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + i * 0.18);
          osc.stop(ctx.currentTime + i * 0.18 + 0.6);
        });
      } catch {
        // Ignore audio restrictions
      }
    }

    function tickTimer() {
      clearInterval(timerInterval);
      timerInterval = setInterval(() => {
        if (!timerRunning) return;
        timerRemaining -= 1;
        if (timerRemaining <= 0) {
          timerRemaining = 0;
          timerRunning = false;
          clearInterval(timerInterval);
          timerDisplayEl.textContent = "00:00";
          timerToggleBtn.textContent = "Done";
          playChime();
          showToast(`${timerLabelEl.textContent} finished!`);
        } else {
          timerDisplayEl.textContent = formatClock(timerRemaining);
        }
      }, 1000);
    }

    function startTimer(label, seconds) {
      clearInterval(timerInterval);
      timerRemaining = seconds;
      timerRunning = true;
      timerLabelEl.textContent = label;
      timerDisplayEl.textContent = formatClock(timerRemaining);
      timerToggleBtn.textContent = "Pause";
      timerDock.hidden = false;
      tickTimer();
      showToast(`${label} timer started`);
    }

    function renderRecipe() {
      const recipe = RECIPES[state.style];
      const meta = STYLE_META[state.style];
      const scale = state.servings / 6;
      const sauceLevel = SAUCE_LEVELS[state.sauceIdx];
      const sauceScale = scale * sauceLevel.mult;

      servingsVal.textContent = String(state.servings);
      sauceSlider.value = String(state.sauceIdx);
      sauceSlider.setAttribute("aria-valuetext", sauceLevel.name);
      sauceLevelName.textContent = sauceLevel.name;
      styleNote.innerHTML = meta.note;
      sauceHeading.textContent = meta.sauceHeading;

      const tempText = state.unit === "metric" ? "180°C / 170°C fan" : "350°F (340°F conv.)";
      ovenTemp.textContent = tempText;

      document.querySelectorAll("[data-unit]").forEach((btn) => {
        const active = btn.dataset.unit === state.unit;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll("[data-style]").forEach((btn) => {
        const active = btn.dataset.style === state.style;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      const buildItems = (items, factor) =>
        items
          .map((item) => {
            const key = `${state.style}:${item.id}`;
            const done = Boolean(state.checked[key]);
            const qty = formatQuantity(item, factor);
            return `
              <li class="check-item${done ? " is-done" : ""}">
                <label>
                  <input type="checkbox" data-check-key="${key}" ${done ? "checked" : ""}>
                  <span><strong class="qty">${qty}</strong> ${item.name}</span>
                </label>
              </li>
            `;
          })
          .join("");

      spongeList.innerHTML = buildItems(recipe.sponge, scale);
      sauceList.innerHTML = buildItems(recipe.sauce, sauceScale);

      methodList.innerHTML = recipe.steps
        .map((step) => {
          const key = `${state.style}:${step.id}`;
          const done = Boolean(state.checked[key]);
          const bodyText = step.text.replace("{{TEMP}}", tempText);
          const timerHtml = step.timer
            ? `<button type="button" class="step-timer-btn" data-timer-label="${step.timer.label}" data-timer-sec="${step.timer.seconds}">
                 ⏱ Start ${step.timer.label} (${Math.round(step.timer.seconds / 60)}m)
               </button>`
            : "";
          return `
            <li class="method-step${done ? " is-done" : ""}" data-step-key="${key}" tabindex="0" role="checkbox" aria-checked="${done}">
              <div>
                <p>${bodyText}</p>
                ${timerHtml}
              </div>
            </li>
          `;
        })
        .join("");
    }

    $("#servings-dec").addEventListener("click", () => {
      if (state.servings > 2) {
        state.servings -= 2;
        saveState();
        renderRecipe();
      }
    });

    $("#servings-inc").addEventListener("click", () => {
      if (state.servings < 24) {
        state.servings += 2;
        saveState();
        renderRecipe();
      }
    });

    document.querySelectorAll("[data-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.unit = btn.dataset.unit;
        saveState();
        renderRecipe();
      });
    });

    document.querySelectorAll("[data-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.style = btn.dataset.style;
        saveState();
        renderRecipe();
      });
    });

    sauceSlider.addEventListener("input", (e) => {
      state.sauceIdx = Number(e.target.value);
      saveState();
      renderRecipe();
    });

    $(".recipe-ingredients").addEventListener("change", (e) => {
      const input = e.target.closest("input[data-check-key]");
      if (!input) return;
      state.checked[input.dataset.checkKey] = input.checked;
      input.closest(".check-item").classList.toggle("is-done", input.checked);
      saveState();
    });

    function toggleStep(stepEl) {
      const key = stepEl.dataset.stepKey;
      const next = !state.checked[key];
      state.checked[key] = next;
      stepEl.classList.toggle("is-done", next);
      stepEl.setAttribute("aria-checked", String(next));
      saveState();
    }

    methodList.addEventListener("click", (e) => {
      const timerBtn = e.target.closest(".step-timer-btn");
      if (timerBtn) {
        e.stopPropagation();
        startTimer(timerBtn.dataset.timerLabel, Number(timerBtn.dataset.timerSec));
        return;
      }
      const stepEl = e.target.closest(".method-step");
      if (stepEl) toggleStep(stepEl);
    });

    methodList.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const stepEl = e.target.closest(".method-step");
      if (!stepEl || e.target.closest("button")) return;
      e.preventDefault();
      toggleStep(stepEl);
    });

    $("#copy-recipe-btn").addEventListener("click", async () => {
      const recipe = RECIPES[state.style];
      const scale = state.servings / 6;
      const sauceLevel = SAUCE_LEVELS[state.sauceIdx];
      const sauceScale = scale * sauceLevel.mult;
      const tempText = state.unit === "metric" ? "180°C / 170°C fan" : "350°F";

      const lines = [
        `STICKY TOFFEE PUDDING (${state.servings} servings · ${sauceLevel.name})`,
        "From stickytoffeepudd.ing — Served with cold clotted cream",
        "",
        "SPONGE:",
        ...recipe.sponge.map((i) => `- ${formatQuantity(i, scale)} ${i.name}`),
        "",
        "TOFFEE SAUCE:",
        ...recipe.sauce.map((i) => `- ${formatQuantity(i, sauceScale)} ${i.name}`),
        "",
        "METHOD:",
        ...recipe.steps.map((s, idx) => `${idx + 1}. ${s.text.replace("{{TEMP}}", tempText)}`),
      ];

      try {
        await navigator.clipboard.writeText(lines.join("\n"));
        showToast("Recipe copied to clipboard");
      } catch {
        showToast("Could not copy automatically — try Print instead");
      }
    });

    $("#print-recipe-btn").addEventListener("click", () => window.print());

    $("#reset-checks-btn").addEventListener("click", () => {
      state.checked = {};
      saveState();
      renderRecipe();
      showToast("Checklist cleared");
    });

    timerToggleBtn.addEventListener("click", () => {
      if (timerRemaining <= 0) return;
      timerRunning = !timerRunning;
      timerToggleBtn.textContent = timerRunning ? "Pause" : "Resume";
      if (timerRunning) tickTimer();
    });

    timerResetBtn.addEventListener("click", () => {
      clearInterval(timerInterval);
      timerRunning = false;
      timerRemaining = 0;
      timerDock.hidden = true;
    });

    renderRecipe();
  }

  // =========================================================================
  // Module 3: Conspiracy Redactions (conspiracies.html)
  // =========================================================================
  function initConspiracies() {
    const redactedBtns = document.querySelectorAll(".redacted");
    if (!redactedBtns.length) return;

    const toggleAllBtn = $("#toggle-redactions-btn");

    function syncToggleLabel() {
      if (!toggleAllBtn) return;
      const allOpen = [...redactedBtns].every((b) => b.classList.contains("is-revealed"));
      toggleAllBtn.textContent = allOpen ? "Re-Classify All Files" : "Declassify All Files";
    }

    redactedBtns.forEach((btn) => {
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", () => {
        const revealed = btn.classList.toggle("is-revealed");
        btn.setAttribute("aria-expanded", String(revealed));
        syncToggleLabel();
      });
    });

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const allOpen = [...redactedBtns].every((b) => b.classList.contains("is-revealed"));
        redactedBtns.forEach((btn) => {
          btn.classList.toggle("is-revealed", !allOpen);
          btn.setAttribute("aria-expanded", String(!allOpen));
        });
        syncToggleLabel();
      });
    }
  }

  // =========================================================================
  // Module 4: Accompaniment Tribunal Poll (index.html)
  // =========================================================================
  function initPoll() {
    const pollCards = document.querySelectorAll(".poll-card");
    const verdictResponse = $("#verdict-response");
    if (!pollCards.length || !verdictResponse) return;

    function renderPoll() {
      if (!state.vote) return;
      const totals = { ...POLL_BASE };
      totals[state.vote] = (totals[state.vote] || 0) + 1;
      const sum = Object.values(totals).reduce((a, b) => a + b, 0);

      pollCards.forEach((card) => {
        const choice = card.dataset.choice;
        const pct = Math.round((totals[choice] / sum) * 100);
        card.classList.toggle("is-selected", choice === state.vote);
        card.querySelector(".poll-fill").style.width = `${pct}%`;
        card.querySelector(".poll-pct").textContent = `${pct}%`;
      });

      const verdict = POLL_VERDICTS[state.vote];
      verdictResponse.innerHTML = verdict.html;
      verdictResponse.classList.toggle("is-approved", verdict.approved);
    }

    pollCards.forEach((card) => {
      card.addEventListener("click", () => {
        state.vote = card.dataset.choice;
        saveState();
        renderPoll();
      });
    });

    renderPoll();
  }

  initHeroPudding();
  initRecipe();
  initConspiracies();
  initPoll();
})();
