# Solenoid Required PWM 100% Time Calculator

Single-page calculator for estimating solenoid movement-start delay from a static force-balance model plus RL current rise.

## What this tool computes
- Start-force decomposition (`F_spring`, `F_gravity`, `F_static`, `F_need_start`)
- Internally calculated `i_start(calc)`
- Minimum kick time at `PWM = 100%`
- Minimum hold duty from `i_hold`
- Hold on-time per PWM cycle
- Kick -> Hold current waveform

## UI notes
- Every input now has an always-visible one-line explanation (meaning + unit + impact).
- Equation panel is always visible (no fold/unfold required).
- Labels, help text, and equation annotations are fully switched by `ja/en` toggle.
- Chart legend is rendered as HTML (not canvas) to avoid text clipping on narrow widths.
- Chart readability is prioritized: wider chart area, larger chart text, and safer axis padding/tick density.

## Core formulas
### 1) Preprocessing
- `L = L_x0 / 1000` (mH -> H)
- `dLdx = dLdx_mH_per_mm` (H/m, same numeric value)
- `k_N_per_m = k_N_per_mm * 1000`
- `x_pre_m = x_pre_mm / 1000`
- `g = 9.80665`

### 2) Electrical constants
- `I_inf_100 = V_eff / R_tot`
- `tau = L / R_tot`

### 3) Start-force balance
- `F_spring = k * x_pre`
- Direction sign: `s = +1 (upward)`, `s = -1 (downward)`
- `F_gravity = s * m * g * cos(theta)`
- `F_need_start = max(0, F_spring + F_static + F_gravity)`

Angle convention:
- `theta = 0 deg` means vertical upward axis.

### 4) Start current
- `F_mag = 0.5 * i^2 * dL/dx`
- `i_start(calc) = sqrt(2 * F_need_start / dLdx)`

### 5) Kick time
- `t_kick = -tau * ln(1 - i_start(calc) / I_inf_100)`
- If `i_start(calc) <= 0`, then `t_kick = 0`
- If `i_start(calc) >= I_inf_100`, kick is impossible

### 6) Hold duty
- `D_hold_min = i_hold / I_inf_100`
- `D_use = holdDutyOverride ? clamp(override/100, 0, 1) : D_hold_min`
- `T_pwm = 1 / f_pwm`
- `t_on_hold = D_use * T_pwm`

### 7) Waveform model
- Kick (`0 <= t <= t_kick`):
  - `i(t) = I_inf_100 * (1 - exp(-t/tau))`
- Hold (`t > t_kick`):
  - `V_hold = D_use * V_eff`
  - `I_inf_hold = V_hold / R_tot`
  - `i(t) = I_inf_hold + (i(t_kick) - I_inf_hold) * exp(-(t - t_kick)/tau)`

## Inputs
Required:
- `V_eff [V]`
- `R_tot [Ohm]`
- `L_x0 [mH]`
- `dL/dx [mH/mm]`
- `m [kg]`
- `theta [deg]`
- `motion direction` (`upward` / `downward`)
- `k [N/mm]`
- `x_pre [mm]`
- `F_static [N]`
- `i_hold [A]`
- `f_pwm [Hz]`

Optional:
- `Plot duration [ms]`
- `Hold duty override [%]`

## Output items
- `I_inf_100`
- `tau`
- `F_spring`
- `F_gravity`
- `F_static`
- `F_need_start`
- `i_start(calc)`
- `Kick time(min)`
- `Hold duty(min)`
- `Hold on-time / cycle`
- `Status`

## Boundary handling
- Invalid required inputs -> calculation stops
- `dL/dx <= 0` -> immediate error
- `F_need_start` is clamped to zero minimum
- `i_start(calc) >= I_inf_100` -> kick impossible (`N/A`)
- `D_hold_min > 1` -> hold impossible warning
- Auto plot duration: `max(5*tau, 1.8*t_kick, 5 ms)`

## Accepted scenarios
1. Baseline (upward resistance): finite `i_start(calc)` and finite `t_kick`
2. Gravity assist (downward): `F_gravity` becomes negative, reducing `i_start(calc)` and `t_kick`
3. No-load limit (`k=0, x_pre=0, F_static=0, m=0`): `F_need_start=0`, `i_start=0`, `t_kick=0`
4. Kick impossible: very small `dL/dx` or large load -> `i_start(calc) >= I_inf_100`
5. Hold impossible: `i_hold > I_inf_100`

## Assumptions
- Static start-balance approximation at initial position
- `dL/dx` is treated as constant at the start point
- Linear spring and constant static friction
- External loads beyond gravity/spring/friction are out of scope

## Developer note
- MathJax equation HTML is managed with `String.raw` in `app.js` to prevent JS escape collisions (`\text`, `\begin`, etc.) that can cause intermittent `Math input error`.

## Run locally
Open `index.html` in a browser.

## Deploy to GitHub Pages
Public URL:
- `https://shori-ki.github.io/solenoid-waveform-calculator/`

Repository settings:
- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/ (root)`

Verification checklist:
1. Open `https://shori-ki.github.io/solenoid-waveform-calculator/` and confirm HTTP `200`.
2. Confirm title and input form are rendered.
3. Confirm `Chart.js` and `MathJax` are loaded from jsDelivr.
4. Confirm responsive layout is stable on narrow width (mobile).

Release operation rule:
1. The version on `main` is the published version.
2. Before publishing, open local `index.html` and smoke-test UI + calculation.
3. Update this README when deployment or usage behavior changes significantly.
