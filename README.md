# ソレノイド 必要PWM100%時間 計算ツール

静的な力のつり合いモデルと RL 電流立ち上がりモデルを使って、ソレノイドが動き始めるまでの遅れ時間を見積もるシングルページ計算ツールです。

## このツールで計算するもの
- 始動時の力の内訳（`F_spring`, `F_gravity`, `F_static`, `F_need_start`）
- 内部算出される `i_start(calc)`
- `PWM = 100%` 時の最小キック時間
- `i_hold` から求める最小保持 Duty
- PWM 1周期あたりの保持 ON 時間
- Kick -> Hold の電流波形

## UIメモ
- 各入力欄に、意味・単位・影響を示す 1 行説明を常時表示しています。
- 数式パネルは常時表示です（折りたたみなし）。
- ラベル、ヘルプ文、数式注釈は `ja/en` トグルで完全に切り替わります。
- 凡例は Canvas ではなく HTML で描画し、狭い幅での文字欠けを回避しています。
- グラフは、表示幅・文字サイズ・軸余白と目盛密度を調整し、可読性を優先しています。

## 主要な式
### 1) 前処理
- `L = L_x0 / 1000`（mH -> H）
- `dLdx = dLdx_mH_per_mm`（H/m、数値は同一）
- `k_N_per_m = k_N_per_mm * 1000`
- `x_pre_m = x_pre_mm / 1000`
- `g = 9.80665`

### 2) 電気定数
- `I_inf_100 = V_eff / R_tot`
- `tau = L / R_tot`

### 3) 始動力のつり合い
- `F_spring = k * x_pre`
- 方向符号: `s = +1 (upward)`, `s = -1 (downward)`
- `F_gravity = s * m * g * cos(theta)`
- `F_need_start = max(0, F_spring + F_static + F_gravity)`

角度の定義:
- `theta = 0 deg` は鉛直上向き軸です。

### 4) 始動電流
- `F_mag = 0.5 * i^2 * dL/dx`
- `i_start(calc) = sqrt(2 * F_need_start / dLdx)`

### 5) キック時間
- `t_kick = -tau * ln(1 - i_start(calc) / I_inf_100)`
- `i_start(calc) <= 0` の場合は `t_kick = 0`
- `i_start(calc) >= I_inf_100` の場合はキック不可能

### 6) 保持 Duty
- `D_hold_min = i_hold / I_inf_100`
- `D_use = holdDutyOverride ? clamp(override/100, 0, 1) : D_hold_min`
- `T_pwm = 1 / f_pwm`
- `t_on_hold = D_use * T_pwm`

### 7) 波形モデル
- Kick（`0 <= t <= t_kick`）:
  - `i(t) = I_inf_100 * (1 - exp(-t/tau))`
- Hold（`t > t_kick`）:
  - `V_hold = D_use * V_eff`
  - `I_inf_hold = V_hold / R_tot`
  - `i(t) = I_inf_hold + (i(t_kick) - I_inf_hold) * exp(-(t - t_kick)/tau)`

## 入力項目
必須:
- `V_eff [V]`
- `R_tot [Ohm]`
- `L_x0 [mH]`
- `dL/dx [mH/mm]`
- `m [kg]`
- `theta [deg]`
- `motion direction`（`upward` / `downward`）
- `k [N/mm]`
- `x_pre [mm]`
- `F_static [N]`
- `i_hold [A]`
- `f_pwm [Hz]`

任意:
- `Plot duration [ms]`
- `Hold duty override [%]`

## 出力項目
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

## 境界条件の扱い
- 必須入力が無効な場合は計算を停止
- `dL/dx <= 0` は即エラー
- `F_need_start` は最小 0 にクランプ
- `i_start(calc) >= I_inf_100` はキック不可能（`N/A`）
- `D_hold_min > 1` は保持不可能警告
- プロット時間自動設定: `max(5*tau, 1.8*t_kick, 5 ms)`

## 想定シナリオ
1. ベースライン（上向き抵抗）: `i_start(calc)` と `t_kick` が有限値
2. 重力補助（下向き）: `F_gravity` が負となり、`i_start(calc)` と `t_kick` が低下
3. 無負荷極限（`k=0, x_pre=0, F_static=0, m=0`）: `F_need_start=0`, `i_start=0`, `t_kick=0`
4. キック不可能: `dL/dx` が極小、または負荷が大きく `i_start(calc) >= I_inf_100`
5. 保持不可能: `i_hold > I_inf_100`

## 前提
- 初期位置での静的つり合いによる始動近似
- `dL/dx` は始動点で一定として扱う
- ばねは線形、静止摩擦は一定
- 重力・ばね・摩擦以外の外力は対象外

## 開発メモ
- `app.js` 内の MathJax 用 HTML は `String.raw` で管理しています。`\\text`, `\\begin` などのエスケープ衝突による断続的な `Math input error` を防ぐためです。

## ローカル実行
ブラウザで `index.html` を開いてください。

## GitHub Pages 公開
公開URL:
- `https://shori-ki.github.io/solenoid-waveform-calculator/`

リポジトリ設定:
- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/ (root)`

確認チェックリスト:
1. `https://shori-ki.github.io/solenoid-waveform-calculator/` にアクセスし、HTTP `200` を確認する。
2. タイトルと入力フォームが表示されることを確認する。
3. `Chart.js` と `MathJax` が jsDelivr から読み込まれていることを確認する。
4. 狭い画面幅（モバイル相当）でレイアウト崩れがないことを確認する。

公開運用ルール:
1. `main` ブランチの内容を公開版とする。
2. 公開前にローカル `index.html` を開き、UI と計算のスモークテストを行う。
3. デプロイ手順や利用仕様に大きな変更がある場合は README を更新する。
