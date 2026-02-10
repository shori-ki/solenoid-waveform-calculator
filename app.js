(() => {
  const translations = {
    ja: {
      "lang.ja": "日本語",
      "lang.en": "English",
      "header.badge": "Theory Model",
      "header.title": "ソレノイド 必要PWM100%時間 計算",
      "header.subtitle": "動き始め遅延（通電開始から i_start 到達まで）を理論式で見積もります。Kick最小時間、保持Duty、Kick→Hold電流波形を同時に確認できます。",
      "inputs.title": "入力",
      "inputs.veff": "V_eff [V]",
      "inputs.rtot": "R_tot [Ohm]",
      "inputs.lx0": "L_x0 [mH]",
      "inputs.istart": "i_start [A]",
      "inputs.ihold": "i_hold [A]",
      "inputs.fpwm": "f_pwm [Hz]",
      "inputs.plotMs": "表示時間 [ms]（任意）",
      "inputs.holdDutyOverride": "保持Duty上書き [%]（任意）",
      "inputs.auto": "auto",
      "outputs.iInf": "I_inf_100",
      "outputs.tau": "tau",
      "outputs.kick": "Kick time(min)",
      "outputs.holdDuty": "Hold duty(min)",
      "outputs.onTime": "Hold on-time / cycle",
      "outputs.status": "Status",
      "output.na": "N/A",
      "notes.model": "Model: fixed L_x0 RL + average-voltage hold approximation.",
      "notes.scope": "Scope: delay to movement start only (not full strike travel).",
      "chart.title": "波形",
      "chart.info": "実線: コイル電流。破線: i_start / i_hold。縦線: t_kick。",
      "chart.foot": "Kick区間は100%駆動、Hold区間は最小Dutyまたは上書きDutyで計算。",
      "chart.current": "コイル電流 i(t)",
      "chart.start": "i_start",
      "chart.hold": "i_hold",
      "chart.kick": "t_kick",
      "axis.x": "時間 [ms]",
      "axis.y": "電流 [A]",
      "status.ok": "計算OK",
      "status.invalid_required": "必須パラメータを正の値で入力してください",
      "status.invalid_current": "i_start と i_hold を数値で入力してください",
      "status.invalid_ihold": "i_hold は 0 以上が必要です",
      "status.invalid_override": "保持Duty上書きは数値で入力してください",
      "status.kick_zero": "i_start <= 0 のため Kick時間は 0 ms",
      "status.kick_impossible": "Kick不可能: i_start >= I_inf_100",
      "status.hold_impossible": "保持不可能: Hold duty(min) > 100%",
      "status.override_used": "保持Duty上書きを使用中",
      "status.override_clamped": "保持Duty上書きを 0-100% に丸めました"
    },
    en: {
      "lang.ja": "Japanese",
      "lang.en": "English",
      "header.badge": "Theory Model",
      "header.title": "Solenoid Required PWM 100% Time Calculator",
      "header.subtitle": "Estimates movement-start delay (from power-on to i_start reach) with a theoretical model. Shows minimum kick time, hold duty, and kick-to-hold current waveform.",
      "inputs.title": "Inputs",
      "inputs.veff": "V_eff [V]",
      "inputs.rtot": "R_tot [Ohm]",
      "inputs.lx0": "L_x0 [mH]",
      "inputs.istart": "i_start [A]",
      "inputs.ihold": "i_hold [A]",
      "inputs.fpwm": "f_pwm [Hz]",
      "inputs.plotMs": "Plot duration [ms] (optional)",
      "inputs.holdDutyOverride": "Hold duty override [%] (optional)",
      "inputs.auto": "auto",
      "outputs.iInf": "I_inf_100",
      "outputs.tau": "tau",
      "outputs.kick": "Kick time(min)",
      "outputs.holdDuty": "Hold duty(min)",
      "outputs.onTime": "Hold on-time / cycle",
      "outputs.status": "Status",
      "output.na": "N/A",
      "notes.model": "Model: fixed L_x0 RL + average-voltage hold approximation.",
      "notes.scope": "Scope: delay to movement start only (not full strike travel).",
      "chart.title": "Waveform",
      "chart.info": "Solid: coil current. Dashed: i_start and i_hold. Vertical: t_kick.",
      "chart.foot": "Kick phase uses 100% drive. Hold phase uses minimum duty or override duty.",
      "chart.current": "Coil current i(t)",
      "chart.start": "i_start",
      "chart.hold": "i_hold",
      "chart.kick": "t_kick",
      "axis.x": "Time [ms]",
      "axis.y": "Current [A]",
      "status.ok": "Calculation OK",
      "status.invalid_required": "Enter positive values for required parameters",
      "status.invalid_current": "Enter numeric values for i_start and i_hold",
      "status.invalid_ihold": "i_hold must be >= 0",
      "status.invalid_override": "Hold duty override must be numeric",
      "status.kick_zero": "Kick time is 0 ms because i_start <= 0",
      "status.kick_impossible": "Kick impossible: i_start >= I_inf_100",
      "status.hold_impossible": "Hold impossible: Hold duty(min) > 100%",
      "status.override_used": "Hold duty override is applied",
      "status.override_clamped": "Hold duty override was clamped to 0-100%"
    }
  };

  const state = {
    lang: "ja",
    chart: null
  };

  const elements = {
    veff: document.getElementById("veff"),
    rtot: document.getElementById("rtot"),
    lx0: document.getElementById("lx0"),
    istart: document.getElementById("istart"),
    ihold: document.getElementById("ihold"),
    fpwm: document.getElementById("fpwm"),
    plotMs: document.getElementById("plotMs"),
    holdDutyOverride: document.getElementById("holdDutyOverride"),
    iInfOut: document.getElementById("iInfOut"),
    tauOut: document.getElementById("tauOut"),
    kickOut: document.getElementById("kickOut"),
    holdDutyOut: document.getElementById("holdDutyOut"),
    onTimeOut: document.getElementById("onTimeOut"),
    statusOut: document.getElementById("status"),
    langJa: document.getElementById("lang-ja"),
    langEn: document.getElementById("lang-en"),
    chartCanvas: document.getElementById("chart")
  };

  function t(key) {
    return translations[state.lang][key] || key;
  }

  function parseRequired(el) {
    const value = parseFloat(el.value);
    return Number.isFinite(value) ? value : NaN;
  }

  function parseOptional(el) {
    const raw = el.value.trim();
    if (raw === "") {
      return null;
    }
    const value = parseFloat(raw);
    return Number.isFinite(value) ? value : NaN;
  }

  function getInputs() {
    return {
      veff: parseRequired(elements.veff),
      rtot: parseRequired(elements.rtot),
      lx0: parseRequired(elements.lx0),
      istart: parseRequired(elements.istart),
      ihold: parseRequired(elements.ihold),
      fpwm: parseRequired(elements.fpwm),
      plotMs: parseOptional(elements.plotMs),
      holdDutyOverridePct: parseOptional(elements.holdDutyOverride)
    };
  }

  function computeCore(inputs) {
    const { veff, rtot, lx0, istart, ihold, fpwm, plotMs, holdDutyOverridePct } = inputs;
    const statusKeys = [];

    if (
      !Number.isFinite(veff) || veff <= 0 ||
      !Number.isFinite(rtot) || rtot <= 0 ||
      !Number.isFinite(lx0) || lx0 <= 0 ||
      !Number.isFinite(fpwm) || fpwm <= 0
    ) {
      return { valid: false, statusKeys: ["status.invalid_required"] };
    }

    if (!Number.isFinite(istart) || !Number.isFinite(ihold)) {
      return { valid: false, statusKeys: ["status.invalid_current"] };
    }

    if (ihold < 0) {
      return { valid: false, statusKeys: ["status.invalid_ihold"] };
    }

    if (holdDutyOverridePct !== null && !Number.isFinite(holdDutyOverridePct)) {
      return { valid: false, statusKeys: ["status.invalid_override"] };
    }

    const L = lx0 / 1000;
    const tauSec = L / rtot;
    const tauMs = tauSec * 1000;
    const iInf100 = veff / rtot;

    let kickSec = 0;
    if (istart <= 0) {
      kickSec = 0;
      statusKeys.push("status.kick_zero");
    } else if (istart >= iInf100) {
      kickSec = Infinity;
      statusKeys.push("status.kick_impossible");
    } else {
      kickSec = -tauSec * Math.log(1 - istart / iInf100);
    }

    const dHoldMin = ihold / iInf100;
    if (dHoldMin > 1) {
      statusKeys.push("status.hold_impossible");
    }

    let dutyUse = dHoldMin;
    if (holdDutyOverridePct !== null) {
      const dutyRaw = holdDutyOverridePct / 100;
      const dutyClamped = Math.min(1, Math.max(0, dutyRaw));
      dutyUse = dutyClamped;
      statusKeys.push("status.override_used");
      if (dutyClamped !== dutyRaw) {
        statusKeys.push("status.override_clamped");
      }
    }

    const dutyForWave = Math.min(1, Math.max(0, dutyUse));
    const tpwmSec = 1 / fpwm;
    const holdOnSec = dutyForWave * tpwmSec;

    const kickMs = kickSec * 1000;
    let tEndMs;
    if (plotMs !== null && Number.isFinite(plotMs) && plotMs > 0) {
      tEndMs = plotMs;
    } else {
      const kickWindow = Number.isFinite(kickMs) ? 1.8 * kickMs : 0;
      tEndMs = Math.max(5 * tauMs, kickWindow, 5);
    }

    if (statusKeys.length === 0) {
      statusKeys.push("status.ok");
    }

    return {
      valid: true,
      inputs,
      statusKeys,
      iInf100,
      tauSec,
      tauMs,
      kickSec,
      kickMs,
      dHoldMin,
      dutyForWave,
      tpwmSec,
      holdOnSec,
      tEndMs
    };
  }

  function buildWaveform(core) {
    if (!core.valid) {
      return {
        current: [],
        start: [],
        hold: [],
        kick: []
      };
    }

    const points = 260;
    const current = [];
    const tKickSec = core.kickSec;
    const tKickMs = core.kickMs;
    const iAtKick = Number.isFinite(tKickSec)
      ? core.iInf100 * (1 - Math.exp(-tKickSec / core.tauSec))
      : null;

    const vHold = core.dutyForWave * core.inputs.veff;
    const iInfHold = vHold / core.inputs.rtot;

    for (let i = 0; i <= points; i += 1) {
      const tMs = (core.tEndMs * i) / points;
      const tSec = tMs / 1000;
      let iNow;

      if (Number.isFinite(tKickSec) && tSec > tKickSec) {
        iNow = iInfHold + (iAtKick - iInfHold) * Math.exp(-(tSec - tKickSec) / core.tauSec);
      } else {
        iNow = core.iInf100 * (1 - Math.exp(-tSec / core.tauSec));
      }

      current.push({ x: tMs, y: iNow });
    }

    const start = core.inputs.istart > 0
      ? [{ x: 0, y: core.inputs.istart }, { x: core.tEndMs, y: core.inputs.istart }]
      : [];

    const hold = core.inputs.ihold >= 0
      ? [{ x: 0, y: core.inputs.ihold }, { x: core.tEndMs, y: core.inputs.ihold }]
      : [];

    const maxY = Math.max(core.iInf100, core.inputs.istart, core.inputs.ihold, iInfHold, 0);
    const kick = Number.isFinite(tKickMs)
      ? [{ x: tKickMs, y: 0 }, { x: tKickMs, y: maxY * 1.12 }]
      : [];

    return { current, start, hold, kick };
  }

  function formatFixed(value, digits, suffix = "") {
    if (!Number.isFinite(value)) {
      return t("output.na");
    }
    return `${value.toFixed(digits)}${suffix}`;
  }

  function formatCurrent(value) {
    return formatFixed(value, 3, " A");
  }

  function formatMs(value) {
    return formatFixed(value, 2, " ms");
  }

  function formatDuty(value) {
    return formatFixed(value * 100, 1, " %");
  }

  function formatUs(valueSec) {
    return formatFixed(valueSec * 1e6, 1, " us");
  }

  function renderOutputs(core) {
    if (!core.valid) {
      elements.iInfOut.textContent = "--";
      elements.tauOut.textContent = "--";
      elements.kickOut.textContent = "--";
      elements.holdDutyOut.textContent = "--";
      elements.onTimeOut.textContent = "--";
      elements.statusOut.textContent = core.statusKeys.map((key) => t(key)).join(" | ");
      elements.statusOut.style.color = "var(--danger)";
      return;
    }

    elements.iInfOut.textContent = formatCurrent(core.iInf100);
    elements.tauOut.textContent = formatMs(core.tauMs);
    elements.kickOut.textContent = formatMs(core.kickMs);
    elements.holdDutyOut.textContent = formatDuty(core.dHoldMin);
    elements.onTimeOut.textContent = formatUs(core.holdOnSec);

    const uniqueStatuses = [...new Set(core.statusKeys)];
    elements.statusOut.textContent = uniqueStatuses.map((key) => t(key)).join(" | ");

    if (uniqueStatuses.some((key) => key.includes("impossible") || key.includes("invalid"))) {
      elements.statusOut.style.color = "var(--danger)";
    } else if (uniqueStatuses.some((key) => key.includes("override") || key.includes("zero"))) {
      elements.statusOut.style.color = "var(--warn)";
    } else {
      elements.statusOut.style.color = "#1d4ed8";
    }
  }

  function initChart() {
    const ctx = elements.chartCanvas.getContext("2d");
    state.chart = new Chart(ctx, {
      type: "line",
      data: {
        datasets: [
          {
            label: t("chart.current"),
            data: [],
            borderColor: "#0f766e",
            backgroundColor: "rgba(15, 118, 110, 0.18)",
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.25
          },
          {
            label: t("chart.start"),
            data: [],
            borderColor: "#f97316",
            borderWidth: 2,
            borderDash: [7, 6],
            pointRadius: 0
          },
          {
            label: t("chart.hold"),
            data: [],
            borderColor: "#334155",
            borderWidth: 1.6,
            borderDash: [3, 5],
            pointRadius: 0
          },
          {
            label: t("chart.kick"),
            data: [],
            borderColor: "#1e293b",
            borderWidth: 1.3,
            borderDash: [2, 4],
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "top"
          }
        },
        scales: {
          x: {
            type: "linear",
            title: {
              display: true,
              text: t("axis.x")
            },
            grid: {
              color: "rgba(0, 0, 0, 0.07)"
            }
          },
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: t("axis.y")
            },
            grid: {
              color: "rgba(0, 0, 0, 0.07)"
            }
          }
        }
      }
    });
  }

  function updateChartTexts() {
    if (!state.chart) {
      return;
    }

    state.chart.data.datasets[0].label = t("chart.current");
    state.chart.data.datasets[1].label = t("chart.start");
    state.chart.data.datasets[2].label = t("chart.hold");
    state.chart.data.datasets[3].label = t("chart.kick");
    state.chart.options.scales.x.title.text = t("axis.x");
    state.chart.options.scales.y.title.text = t("axis.y");
  }

  function renderChart(core) {
    const wave = buildWaveform(core);
    state.chart.data.datasets[0].data = wave.current;
    state.chart.data.datasets[1].data = wave.start;
    state.chart.data.datasets[2].data = wave.hold;
    state.chart.data.datasets[3].data = wave.kick;
    state.chart.update();
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    elements.langJa.classList.toggle("active", state.lang === "ja");
    elements.langEn.classList.toggle("active", state.lang === "en");
    elements.langJa.setAttribute("aria-pressed", String(state.lang === "ja"));
    elements.langEn.setAttribute("aria-pressed", String(state.lang === "en"));

    updateChartTexts();
  }

  function recompute() {
    const core = computeCore(getInputs());
    renderOutputs(core);
    renderChart(core);
  }

  function setLanguage(lang) {
    state.lang = lang;
    applyTranslations();
    recompute();
  }

  function bindEvents() {
    [
      elements.veff,
      elements.rtot,
      elements.lx0,
      elements.istart,
      elements.ihold,
      elements.fpwm,
      elements.plotMs,
      elements.holdDutyOverride
    ].forEach((el) => {
      el.addEventListener("input", recompute);
    });

    elements.langJa.addEventListener("click", () => setLanguage("ja"));
    elements.langEn.addEventListener("click", () => setLanguage("en"));
  }

  initChart();
  bindEvents();
  applyTranslations();
  recompute();
})();
