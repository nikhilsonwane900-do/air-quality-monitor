# Air Quality Monitor Website

Responsive frontend for a Smart Air Pollution Detection System. It includes an AQI gauge, PM2.5, CO, MQ135, temperature, humidity, a live graph and pause/resume control.

## Run in Visual Studio Code

1. Extract the ZIP file.
2. Open the extracted folder in VS Code.
3. Install the **Live Server** extension by Ritwick Dey.
4. Open `index.html` and click **Go Live** at the bottom-right.
5. The website opens in your browser.

## Deploy using Vercel

1. Create an account at https://vercel.com using GitHub.
2. Install Git and Node.js if they are not already installed.
3. Open this folder in VS Code and open **Terminal > New Terminal**.
4. Run:

```bash
npm install -g vercel
vercel login
vercel
```

5. Answer the prompts: Set up and deploy = `Y`, scope = your account, link existing project = `N`, project name = press Enter, directory = `./`, modify settings = `N`.
6. For the final public deployment, run:

```bash
vercel --prod
```

Vercel prints the public website URL.

## Deploy using GitHub Pages (no terminal deployment command)

1. Create a new public GitHub repository.
2. In VS Code Source Control, publish this folder to that repository.
3. On GitHub open **Settings > Pages**.
4. Under Build and deployment choose **Deploy from a branch**.
5. Select `main`, folder `/root`, and click **Save**.
6. Wait 1–3 minutes. GitHub displays the public URL.

## Connect real ESP32 data later

At present `script.js` generates demo sensor readings. Replace the `update()` function with a `fetch()` call to your ESP32/server API. Do not expose secret API keys inside frontend JavaScript.
