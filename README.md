# Solenoid 100% Pulse Time Calculator

Single-page web app for estimating the minimum 100% drive time using a simple RL coil model. This is a placeholder model until the final optimization criteria and parameters are defined.

## How it works (current placeholder)
- Model: `I(t) = (V/R) * (1 - exp(-tR/L))`
- The 100% on-time is the time required to reach the target current.

## Run locally
Open `index.html` in a browser.

## Deploy to GitHub Pages
After pushing, enable GitHub Pages in the repository settings with:
- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/ (root)`

The page will be available at:
`https://<your-username>.github.io/solenoid-waveform-calculator/`
