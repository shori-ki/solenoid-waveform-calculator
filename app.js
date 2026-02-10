(() => {
  const eqJa = String.raw`<h4>1) 力つり合い（開始時）</h4>
<p>\[F_{spring}=k\,x_{pre}\]</p>
<p>\[s=\begin{cases}+1 & (\text{upward})\\-1 & (\text{downward})\end{cases}\]</p>
<p>\[F_{gravity}=s\,m g\cos\theta\]</p>
<p>\[F_{need,start}=\max\left(0,\,F_{spring}+F_{static}+F_{gravity}\right)\]</p>
<h4>2) 動き始め電流</h4>
<p>\[F_{mag}=\frac{1}{2}i^2\frac{dL}{dx}\]</p>
<p>\[i_{start}=\sqrt{\frac{2F_{need,start}}{dL/dx}}\]</p>
<h4>3) 電流立ち上がりとKick時間</h4>
<p>\[I_{\infty,100}=\frac{V_{eff}}{R_{tot}},\quad \tau=\frac{L}{R_{tot}}\]</p>
<p>\[t_{kick}=-\tau\ln\left(1-\frac{i_{start}}{I_{\infty,100}}\right)\]</p>
<h4>4) 保持Duty</h4>
<p>\[D_{hold,min}=\frac{i_{hold}}{I_{\infty,100}},\quad t_{on}=D\frac{1}{f_{pwm}}\]</p>
<h4>5) 波形</h4>
<p>Kick: \[i(t)=I_{\infty,100}\left(1-e^{-t/\tau}\right)\]</p>
<p>Hold: \[i(t)=I_{\infty,hold}+\left(i(t_{kick})-I_{\infty,hold}\right)e^{-(t-t_{kick})/\tau}\]</p>`;

  const eqEn = String.raw`<h4>1) Force balance at start</h4>
<p>\[F_{spring}=k\,x_{pre}\]</p>
<p>\[s=\begin{cases}+1 & (\text{upward})\\-1 & (\text{downward})\end{cases}\]</p>
<p>\[F_{gravity}=s\,m g\cos\theta\]</p>
<p>\[F_{need,start}=\max\left(0,\,F_{spring}+F_{static}+F_{gravity}\right)\]</p>
<h4>2) Start current</h4>
<p>\[F_{mag}=\frac{1}{2}i^2\frac{dL}{dx}\]</p>
<p>\[i_{start}=\sqrt{\frac{2F_{need,start}}{dL/dx}}\]</p>
<h4>3) RL rise and kick time</h4>
<p>\[I_{\infty,100}=\frac{V_{eff}}{R_{tot}},\quad \tau=\frac{L}{R_{tot}}\]</p>
<p>\[t_{kick}=-\tau\ln\left(1-\frac{i_{start}}{I_{\infty,100}}\right)\]</p>
<h4>4) Hold duty</h4>
<p>\[D_{hold,min}=\frac{i_{hold}}{I_{\infty,100}},\quad t_{on}=D\frac{1}{f_{pwm}}\]</p>
<h4>5) Waveform</h4>
<p>Kick: \[i(t)=I_{\infty,100}\left(1-e^{-t/\tau}\right)\]</p>
<p>Hold: \[i(t)=I_{\infty,hold}+\left(i(t_{kick})-I_{\infty,hold}\right)e^{-(t-t_{kick})/\tau}\]</p>`;

  const translations = {
    ja: {
      "lang.ja": "日本語",
      "lang.en": "English",
      "header.badge": "Force-Balance Model",
      "header.title": "ソレノイド 必要PWM100%時間 計算",
      "header.subtitle": "動き始め条件の力つり合いから i_start を内部算出し、Kick最小時間・保持Duty・波形を可視化します。",
      "inputs.title": "入力",
      "inputs.veff": "V_eff [V]",
      "inputs.rtot": "R_tot [Ohm]",
      "inputs.lx0": "L_x0 [mH]",
      "inputs.dldx": "dL/dx [mH/mm]",
      "inputs.mass": "m [kg]",
      "inputs.theta": "theta [deg] (0=鉛直上向き軸)",
      "inputs.motionDir": "動作方向",
      "inputs.motionUp": "上向き",
      "inputs.motionDown": "下向き",
      "inputs.springK": "k [N/mm]",
      "inputs.springPreload": "x_pre [mm]",
      "inputs.fStatic": "F_static [N]",
      "inputs.ihold": "i_hold [A]",
      "inputs.fpwm": "f_pwm [Hz]",
      "inputs.plotMs": "表示時間 [ms]（任意）",
      "inputs.holdDutyOverride": "保持Duty上書き [%]（任意）",
      "inputs.auto": "auto",
      "help.veff": "コイルに実際に掛かる有効電圧。大きいほど電流立ち上がりが速くなります。",
      "help.rtot": "コイル+配線+素子を含む総抵抗。大きいほど到達電流が下がります。",
      "help.lx0": "開始位置のインダクタンス。大きいほど電流応答時定数が増えます。",
      "help.dldx": "位置変化に対するインダクタンス勾配。大きいほど同電流で磁力が強くなります。",
      "help.mass": "可動部の等価質量。重力項の大きさに効きます。",
      "help.theta": "重力軸との角度。0度は鉛直上向き基準です。",
      "help.motionDir": "動作方向を選択し、重力が抵抗か補助かを自動判定します。",
      "help.springK": "戻りばね定数。大きいほど必要開始力が増えます。",
      "help.springPreload": "開始時のばね圧縮量。ばね初期荷重 F_spring = k*x_pre を決めます。",
      "help.fStatic": "動き始めに必要な静止摩擦力。開始遅れに直接効きます。",
      "help.ihold": "保持に必要な電流しきい値。保持Dutyの計算基準です。",
      "help.fpwm": "PWM周波数。保持オン時間(1周期あたり)の換算に使います。",
      "help.plotMs": "グラフ表示時間。空欄なら時定数とKick時間から自動設定します。",
      "help.holdDutyOverride": "保持Dutyを手動上書き。空欄時は理論最小Dutyを使用します。",
      "outputs.iInf": "100%印加時の定常電流 (I_inf_100)",
      "outputs.tau": "電流時定数 (tau)",
      "outputs.fSpring": "ばね力 (F_spring)",
      "outputs.fGravity": "重力項 (F_gravity)",
      "outputs.fStatic": "静止摩擦力 (F_static)",
      "outputs.fNeed": "始動必要力 (F_need_start)",
      "outputs.iStartCalc": "始動電流 (i_start calc)",
      "outputs.kick": "最小Kick時間",
      "outputs.holdDuty": "最小保持Duty",
      "outputs.onTime": "保持オン時間/周期",
      "outputs.status": "計算状態",
      "output.na": "N/A",
      "notes.model": "Model: static force-balance at start + RL current rise.",
      "notes.scope": "Scope: delay to movement start only (not full strike travel).",
      "chart.title": "波形",
      "chart.info": "実線: コイル電流。破線: i_start(calc) / i_hold。縦線: t_kick。",
      "chart.legendTitle": "凡例",
      "chart.foot": "Kick区間は100%駆動、Hold区間は最小Dutyまたは上書きDutyで計算。",
      "chart.current": "コイル電流 i(t)",
      "chart.start": "i_start(calc)",
      "chart.hold": "i_hold",
      "chart.kick": "t_kick",
      "axis.x": "時間 [ms]",
      "axis.y": "電流 [A]",
      "eq.title": "計算式（常時表示）",
      "eq.note": "以下の式が出力値と波形の直接の根拠です。",
      "eq.content": eqJa,
      "status.ok": "計算OK",
      "status.invalid_required": "必須値を正しく入力してください（V_eff, R_tot, L_x0, m, theta, k, x_pre, F_static, i_hold, f_pwm）",
      "status.invalid_dldx": "dL/dx は 0 より大きい値が必要です",
      "status.invalid_override": "保持Duty上書きは数値で入力してください",
      "status.kick_zero": "必要開始力が0のため Kick時間は 0 ms",
      "status.kick_impossible": "Kick不可能: i_start(calc) >= I_inf_100",
      "status.hold_impossible": "保持不可能: Hold duty(min) > 100%",
      "status.override_used": "保持Duty上書きを使用中",
      "status.override_clamped": "保持Duty上書きを 0-100% に丸めました"
    },
    en: {
      "lang.ja": "Japanese",
      "lang.en": "English",
      "header.badge": "Force-Balance Model",
      "header.title": "Solenoid Required PWM 100% Time Calculator",
      "header.subtitle": "Computes i_start internally from force balance at movement start, then shows minimum kick time, hold duty, and waveform.",
      "inputs.title": "Inputs",
      "inputs.veff": "V_eff [V]",
      "inputs.rtot": "R_tot [Ohm]",
      "inputs.lx0": "L_x0 [mH]",
      "inputs.dldx": "dL/dx [mH/mm]",
      "inputs.mass": "m [kg]",
      "inputs.theta": "theta [deg] (0=vertical upward axis)",
      "inputs.motionDir": "motion direction",
      "inputs.motionUp": "upward",
      "inputs.motionDown": "downward",
      "inputs.springK": "k [N/mm]",
      "inputs.springPreload": "x_pre [mm]",
      "inputs.fStatic": "F_static [N]",
      "inputs.ihold": "i_hold [A]",
      "inputs.fpwm": "f_pwm [Hz]",
      "inputs.plotMs": "Plot duration [ms] (optional)",
      "inputs.holdDutyOverride": "Hold duty override [%] (optional)",
      "inputs.auto": "auto",
      "help.veff": "Effective voltage at the coil. Higher value raises current faster.",
      "help.rtot": "Total resistance including coil, wiring, and switch path. Higher value lowers reachable current.",
      "help.lx0": "Inductance at start position. Higher value increases RL time constant.",
      "help.dldx": "Inductance gradient versus position. Higher value gives more magnetic force per current.",
      "help.mass": "Equivalent moving mass used in gravity term.",
      "help.theta": "Angle from the gravity axis. 0 deg is vertical upward axis.",
      "help.motionDir": "Select motion direction so gravity is treated as resisting or assisting automatically.",
      "help.springK": "Return spring constant. Higher value increases required start force.",
      "help.springPreload": "Initial spring compression. Sets initial spring load F_spring = k*x_pre.",
      "help.fStatic": "Static friction force at breakaway. Directly increases start delay.",
      "help.ihold": "Current threshold required for hold phase duty calculation.",
      "help.fpwm": "PWM frequency used to convert hold duty into on-time per cycle.",
      "help.plotMs": "Waveform time span. Blank uses automatic duration from tau and kick time.",
      "help.holdDutyOverride": "Manual hold-duty override. Blank keeps theoretical minimum duty.",
      "outputs.iInf": "I_inf_100",
      "outputs.tau": "tau",
      "outputs.fSpring": "F_spring",
      "outputs.fGravity": "F_gravity",
      "outputs.fStatic": "F_static",
      "outputs.fNeed": "F_need_start",
      "outputs.iStartCalc": "i_start(calc)",
      "outputs.kick": "Kick time(min)",
      "outputs.holdDuty": "Hold duty(min)",
      "outputs.onTime": "Hold on-time / cycle",
      "outputs.status": "Status",
      "output.na": "N/A",
      "notes.model": "Model: static force-balance at start + RL current rise.",
      "notes.scope": "Scope: delay to movement start only (not full strike travel).",
      "chart.title": "Waveform",
      "chart.info": "Solid: coil current. Dashed: i_start(calc) / i_hold. Vertical: t_kick.",
      "chart.legendTitle": "Legend",
      "chart.foot": "Kick phase uses 100% drive. Hold phase uses minimum duty or override duty.",
      "chart.current": "Coil current i(t)",
      "chart.start": "i_start(calc)",
      "chart.hold": "i_hold",
      "chart.kick": "t_kick",
      "axis.x": "Time [ms]",
      "axis.y": "Current [A]",
      "eq.title": "Equations (Always Visible)",
      "eq.note": "These equations are the direct basis for outputs and waveform.",
      "eq.content": eqEn,
      "status.ok": "Calculation OK",
      "status.invalid_required": "Enter valid required values (V_eff, R_tot, L_x0, m, theta, k, x_pre, F_static, i_hold, f_pwm)",
      "status.invalid_dldx": "dL/dx must be greater than 0",
      "status.invalid_override": "Hold duty override must be numeric",
      "status.kick_zero": "Kick time is 0 ms because required start force is 0",
      "status.kick_impossible": "Kick impossible: i_start(calc) >= I_inf_100",
      "status.hold_impossible": "Hold impossible: Hold duty(min) > 100%",
      "status.override_used": "Hold duty override is applied",
      "status.override_clamped": "Hold duty override was clamped to 0-100%"
    }
  };

  const G = 9.80665;

  const state = {
    lang: "ja",
    chart: null
  };

  const elements = {
    veff: document.getElementById("veff"),
    rtot: document.getElementById("rtot"),
    lx0: document.getElementById("lx0"),
    dldx: document.getElementById("dldx"),
    mass: document.getElementById("mass"),
    theta: document.getElementById("theta"),
    motionDir: document.getElementById("motionDir"),
    springK: document.getElementById("springK"),
    springPreload: document.getElementById("springPreload"),
    fStatic: document.getElementById("fStatic"),
    ihold: document.getElementById("ihold"),
    fpwm: document.getElementById("fpwm"),
    plotMs: document.getElementById("plotMs"),
    holdDutyOverride: document.getElementById("holdDutyOverride"),
    iInfOut: document.getElementById("iInfOut"),
    tauOut: document.getElementById("tauOut"),
    fSpringOut: document.getElementById("fSpringOut"),
    fGravityOut: document.getElementById("fGravityOut"),
    fStaticOut: document.getElementById("fStaticOut"),
    fNeedOut: document.getElementById("fNeedOut"),
    iStartOut: document.getElementById("iStartOut"),
    kickOut: document.getElementById("kickOut"),
    holdDutyOut: document.getElementById("holdDutyOut"),
    onTimeOut: document.getElementById("onTimeOut"),
    statusOut: document.getElementById("status"),
    langJa: document.getElementById("lang-ja"),
    langEn: document.getElementById("lang-en"),
    chartCanvas: document.getElementById("chart"),
    chartLegend: document.getElementById("chartLegend"),
    equationBlock: document.getElementById("equationBlock")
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
      dldx: parseRequired(elements.dldx),
      mass: parseRequired(elements.mass),
      theta: parseRequired(elements.theta),
      motionDir: elements.motionDir.value,
      springK: parseRequired(elements.springK),
      springPreload: parseRequired(elements.springPreload),
      fStatic: parseRequired(elements.fStatic),
      ihold: parseRequired(elements.ihold),
      fpwm: parseRequired(elements.fpwm),
      plotMs: parseOptional(elements.plotMs),
      holdDutyOverridePct: parseOptional(elements.holdDutyOverride)
    };
  }

  function validateInputs(inputs) {
    const requiredFinite = [
      inputs.veff,
      inputs.rtot,
      inputs.lx0,
      inputs.mass,
      inputs.theta,
      inputs.springK,
      inputs.springPreload,
      inputs.fStatic,
      inputs.ihold,
      inputs.fpwm
    ].every((v) => Number.isFinite(v));

    const requiredRanges =
      inputs.veff > 0 &&
      inputs.rtot > 0 &&
      inputs.lx0 > 0 &&
      inputs.mass >= 0 &&
      inputs.springK >= 0 &&
      inputs.springPreload >= 0 &&
      inputs.fStatic >= 0 &&
      inputs.ihold >= 0 &&
      inputs.fpwm > 0;

    if (!requiredFinite || !requiredRanges) {
      return { valid: false, reason: "status.invalid_required" };
    }

    if (!Number.isFinite(inputs.dldx) || inputs.dldx <= 0) {
      return { valid: false, reason: "status.invalid_dldx" };
    }

    if (inputs.holdDutyOverridePct !== null && !Number.isFinite(inputs.holdDutyOverridePct)) {
      return { valid: false, reason: "status.invalid_override" };
    }

    return { valid: true };
  }

  function computeCore(inputs) {
    const validation = validateInputs(inputs);
    if (!validation.valid) {
      return {
        valid: false,
        statusKeys: [validation.reason]
      };
    }

    const L = inputs.lx0 / 1000;
    const dLdx = inputs.dldx;
    const kNPerM = inputs.springK * 1000;
    const xPreM = inputs.springPreload / 1000;
    const thetaRad = (inputs.theta * Math.PI) / 180;
    const dirSign = inputs.motionDir === "downward" ? -1 : 1;

    const fSpring = kNPerM * xPreM;
    const fGravityTerm = dirSign * inputs.mass * G * Math.cos(thetaRad);
    const fNeedRaw = fSpring + inputs.fStatic + fGravityTerm;
    const fNeedStart = Math.max(0, fNeedRaw);

    const iStartCalc = Math.sqrt((2 * fNeedStart) / dLdx);

    const iInf100 = inputs.veff / inputs.rtot;
    const tauSec = L / inputs.rtot;
    const tauMs = tauSec * 1000;

    let kickSec;
    let isKickImpossible = false;
    let isKickZero = false;

    if (iStartCalc <= 0) {
      kickSec = 0;
      isKickZero = true;
    } else if (iStartCalc >= iInf100) {
      kickSec = Infinity;
      isKickImpossible = true;
    } else {
      kickSec = -tauSec * Math.log(1 - iStartCalc / iInf100);
    }

    const dHoldMin = inputs.ihold / iInf100;
    const isHoldImpossible = dHoldMin > 1;

    let dutyUse = dHoldMin;
    let overrideUsed = false;
    let overrideClamped = false;

    if (inputs.holdDutyOverridePct !== null) {
      const dutyRaw = inputs.holdDutyOverridePct / 100;
      const dutyClamped = Math.min(1, Math.max(0, dutyRaw));
      dutyUse = dutyClamped;
      overrideUsed = true;
      overrideClamped = dutyClamped !== dutyRaw;
    }

    const kickMs = kickSec * 1000;
    const tpwmSec = 1 / inputs.fpwm;
    const holdOnSec = Math.max(0, dutyUse) * tpwmSec;

    let tEndMs;
    if (inputs.plotMs !== null && Number.isFinite(inputs.plotMs) && inputs.plotMs > 0) {
      tEndMs = inputs.plotMs;
    } else {
      const kickWindow = Number.isFinite(kickMs) ? 1.8 * kickMs : 0;
      tEndMs = Math.max(5 * tauMs, kickWindow, 5);
    }

    const statusKeys = [];
    if (isKickImpossible) {
      statusKeys.push("status.kick_impossible");
    }
    if (isHoldImpossible) {
      statusKeys.push("status.hold_impossible");
    }
    if (overrideUsed) {
      statusKeys.push("status.override_used");
      if (overrideClamped) {
        statusKeys.push("status.override_clamped");
      }
    }
    if (!isKickImpossible && !isHoldImpossible && !overrideUsed && isKickZero) {
      statusKeys.push("status.kick_zero");
    }
    if (statusKeys.length === 0) {
      statusKeys.push("status.ok");
    }

    return {
      valid: true,
      inputs,
      iInf100,
      tauSec,
      tauMs,
      fSpring,
      fGravityTerm,
      fNeedStart,
      iStartCalc,
      kickSec,
      kickMs,
      dHoldMin,
      dutyUse,
      holdOnSec,
      tEndMs,
      statusKeys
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

    const vHold = core.dutyUse * core.inputs.veff;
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

    const start = core.iStartCalc > 0
      ? [{ x: 0, y: core.iStartCalc }, { x: core.tEndMs, y: core.iStartCalc }]
      : [];

    const hold = core.inputs.ihold >= 0
      ? [{ x: 0, y: core.inputs.ihold }, { x: core.tEndMs, y: core.inputs.ihold }]
      : [];

    const maxY = Math.max(core.iInf100, core.iStartCalc, core.inputs.ihold, iInfHold, 0.1);
    const kick = Number.isFinite(tKickMs)
      ? [{ x: tKickMs, y: 0 }, { x: tKickMs, y: maxY * 1.12 }]
      : [];

    return { current, start, hold, kick };
  }

  function formatFixed(value, digits, suffix = "") {
    if (!Number.isFinite(value)) {
      return t("output.na");
    }
    const normalized = Math.abs(value) < 1e-12 ? 0 : value;
    return `${normalized.toFixed(digits)}${suffix}`;
  }

  function formatA(value) {
    return formatFixed(value, 3, " A");
  }

  function formatN(value) {
    return formatFixed(value, 3, " N");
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

  function statusColor(keys) {
    const k = new Set(keys);
    if (k.has("status.invalid_required") || k.has("status.invalid_dldx") || k.has("status.invalid_override") || k.has("status.kick_impossible")) {
      return "var(--danger)";
    }
    if (k.has("status.hold_impossible") || k.has("status.override_used") || k.has("status.override_clamped") || k.has("status.kick_zero")) {
      return "var(--warn)";
    }
    return "#1d4ed8";
  }

  function renderOutputs(core) {
    if (!core.valid) {
      elements.iInfOut.textContent = "--";
      elements.tauOut.textContent = "--";
      elements.fSpringOut.textContent = "--";
      elements.fGravityOut.textContent = "--";
      elements.fStaticOut.textContent = "--";
      elements.fNeedOut.textContent = "--";
      elements.iStartOut.textContent = "--";
      elements.kickOut.textContent = "--";
      elements.holdDutyOut.textContent = "--";
      elements.onTimeOut.textContent = "--";
      elements.statusOut.textContent = core.statusKeys.map((key) => t(key)).join(" | ");
      elements.statusOut.style.color = statusColor(core.statusKeys);
      return;
    }

    elements.iInfOut.textContent = formatA(core.iInf100);
    elements.tauOut.textContent = formatMs(core.tauMs);
    elements.fSpringOut.textContent = formatN(core.fSpring);
    elements.fGravityOut.textContent = formatN(core.fGravityTerm);
    elements.fStaticOut.textContent = formatN(core.inputs.fStatic);
    elements.fNeedOut.textContent = formatN(core.fNeedStart);
    elements.iStartOut.textContent = formatA(core.iStartCalc);
    elements.kickOut.textContent = formatMs(core.kickMs);
    elements.holdDutyOut.textContent = formatDuty(core.dHoldMin);
    elements.onTimeOut.textContent = formatUs(core.holdOnSec);

    const uniqueKeys = [...new Set(core.statusKeys)];
    elements.statusOut.textContent = uniqueKeys.map((key) => t(key)).join(" | ");
    elements.statusOut.style.color = statusColor(uniqueKeys);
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
        font: {
          family: "\"Noto Sans JP\", \"Segoe UI\", sans-serif",
          lineHeight: 1.25
        },
        layout: {
          padding: {
            top: 14,
            right: 24,
            bottom: 20,
            left: 24
          }
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            titleFont: {
              size: 13,
              weight: "700"
            },
            bodyFont: {
              size: 12
            }
          }
        },
        scales: {
          x: {
            type: "linear",
            title: {
              display: true,
              text: t("axis.x"),
              color: "#16211d",
              font: {
                family: "\"Noto Sans JP\", \"Segoe UI\", sans-serif",
                size: 14,
                weight: "700"
              },
              padding: {
                top: 10
              }
            },
            ticks: {
              color: "#374151",
              font: {
                family: "\"Noto Sans JP\", \"Segoe UI\", sans-serif",
                size: 12,
                weight: "600"
              },
              maxRotation: 0,
              minRotation: 0,
              autoSkip: true,
              autoSkipPadding: 12,
              maxTicksLimit: 8,
              padding: 8
            },
            grid: {
              color: "rgba(0, 0, 0, 0.10)"
            }
          },
          y: {
            beginAtZero: true,
            grace: "8%",
            title: {
              display: true,
              text: t("axis.y"),
              color: "#16211d",
              font: {
                family: "\"Noto Sans JP\", \"Segoe UI\", sans-serif",
                size: 14,
                weight: "700"
              },
              padding: {
                bottom: 8
              }
            },
            ticks: {
              color: "#374151",
              font: {
                family: "\"Noto Sans JP\", \"Segoe UI\", sans-serif",
                size: 12,
                weight: "600"
              },
              maxTicksLimit: 7,
              padding: 8
            },
            grid: {
              color: "rgba(0, 0, 0, 0.10)"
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
    renderHtmlLegend();
  }

  function renderHtmlLegend() {
    if (!elements.chartLegend || !state.chart) {
      return;
    }

    elements.chartLegend.innerHTML = "";

    state.chart.data.datasets.forEach((dataset) => {
      const item = document.createElement("div");
      item.className = "legend-item";

      const sample = document.createElement("span");
      sample.className = "legend-line";
      sample.style.borderTopColor = dataset.borderColor || "#334155";
      if (Array.isArray(dataset.borderDash) && dataset.borderDash.length > 0) {
        sample.style.borderTopStyle = "dashed";
      }

      const label = document.createElement("span");
      label.className = "legend-text";
      label.textContent = dataset.label || "";

      item.appendChild(sample);
      item.appendChild(label);
      elements.chartLegend.appendChild(item);
    });
  }

  function renderChart(core) {
    const wave = buildWaveform(core);
    state.chart.data.datasets[0].data = wave.current;
    state.chart.data.datasets[1].data = wave.start;
    state.chart.data.datasets[2].data = wave.hold;
    state.chart.data.datasets[3].data = wave.kick;
    state.chart.update();
    renderHtmlLegend();
  }

  function renderMath() {
    if (!elements.equationBlock) {
      return;
    }

    const mj = window.MathJax;
    if (!mj || typeof mj.typesetPromise !== "function") {
      return;
    }

    try {
      if (typeof mj.typesetClear === "function") {
        mj.typesetClear([elements.equationBlock]);
      }
    } catch (err) {
      // Ignore clear errors and continue with typeset.
    }

    mj.typesetPromise([elements.equationBlock]).catch(() => {
      // Keep UI responsive even if MathJax parsing fails.
    });
  }

  function scheduleMathRender(attempt = 0) {
    if (window.MathJax && typeof window.MathJax.typesetPromise === "function") {
      renderMath();
      return;
    }
    if (attempt < 25) {
      setTimeout(() => scheduleMathRender(attempt + 1), 120);
    }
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

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      el.innerHTML = t(key);
    });

    elements.langJa.classList.toggle("active", state.lang === "ja");
    elements.langEn.classList.toggle("active", state.lang === "en");
    elements.langJa.setAttribute("aria-pressed", String(state.lang === "ja"));
    elements.langEn.setAttribute("aria-pressed", String(state.lang === "en"));

    updateChartTexts();
    scheduleMathRender();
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
      elements.dldx,
      elements.mass,
      elements.theta,
      elements.motionDir,
      elements.springK,
      elements.springPreload,
      elements.fStatic,
      elements.ihold,
      elements.fpwm,
      elements.plotMs,
      elements.holdDutyOverride
    ].forEach((el) => {
      el.addEventListener("input", recompute);
      el.addEventListener("change", recompute);
    });

    elements.langJa.addEventListener("click", () => setLanguage("ja"));
    elements.langEn.addEventListener("click", () => setLanguage("en"));
  }

  initChart();
  bindEvents();
  applyTranslations();
  recompute();

  window.addEventListener("load", () => {
    scheduleMathRender();
  });
})();
