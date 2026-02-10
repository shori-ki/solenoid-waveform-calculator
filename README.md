# Solenoid Required PWM 100% Time Calculator

Single-page calculator for estimating movement-start delay of a solenoid, based on a fixed-`L_x0` RL model.

## What this tool computes
- Minimum kick time at `PWM = 100%` to reach `i_start`
- Minimum hold duty from `i_hold` (average-voltage approximation)
- Hold on-time per PWM cycle
- Kick -> Hold current waveform

## Core formulas
- `L = L_x0 / 1000` (mH -> H)
- `I_inf_100 = V_eff / R_tot`
- `tau = L / R_tot`
- `t_kick = -tau * ln(1 - i_start / I_inf_100)`
- `D_hold_min = i_hold / I_inf_100`
- `T_pwm = 1 / f_pwm`
- `t_on_hold = D_hold * T_pwm`

Waveform model:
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
- `i_start [A]`
- `i_hold [A]`
- `f_pwm [Hz]`

Optional:
- `Plot duration [ms]`
- `Hold duty override [%]`

## Output items
- `I_inf_100`
- `tau`
- `Kick time(min)`
- `Hold duty(min)`
- `Hold on-time / cycle`
- `Status`

## Boundary handling
- Stop calculation if `V_eff <= 0`, `R_tot <= 0`, `L_x0 <= 0`, or `f_pwm <= 0`
- `i_start <= 0` -> `t_kick = 0`
- `i_start >= I_inf_100` -> kick impossible (`N/A`)
- `i_hold < 0` -> invalid
- `D_hold_min > 1` -> hold impossible warning
- Auto plot duration: `max(5*tau, 1.8*t_kick, 5 ms)`

## Accepted reference case
Input:
- `V_eff=12`
- `R_tot=4`
- `L_x0=12`
- `i_start=2`
- `i_hold=0.8`
- `f_pwm=20000`

Expected:
- `I_inf_100 = 3.000 A`
- `tau = 3.00 ms`
- `t_kick ~= 3.30 ms`
- `D_hold ~= 26.7 %`
- `t_on_hold ~= 13.3 us`

## Assumptions
- First-order approximation with fixed `L_x0`
- Delay definition is only `power-on -> i_start reach`
- `i_start` is a direct input (no force-to-current inversion)
- Hold duty uses average-voltage approximation (ripple is not modeled)

## Future extension ideas
- Compute `i_start` from force model with `F_need` and `dL/dx`
- Add ripple-aware hold duty model
- Add strike-arrival estimation after movement start

## Run locally
Open `index.html` in a browser.

## Deploy to GitHub Pages
After pushing, enable GitHub Pages:
- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/ (root)`
