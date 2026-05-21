# ⚡ Goated Glass New Tab Extension

A premium, high-performance Chrome New Tab override built from scratch using pure **HTML, CSS, and JavaScript**. This extension implements modern **Glassmorphism** design principles to deliver a clean, moody, aesthetic dashboard every time you open a new tab.

![Preview Placeholder](background5.png) *(Tip: Replace this with a screenshot of your finished tab later!)*

---

## ✨ Features

* **Premium Glassmorphic UI:** Uses advanced CSS `backdrop-filter` effects to create stunning translucent glass panels with customizable ambient red highlights.
* **Live Clock & Date Widget:** A high-contrast, real-time clock that updates every second alongside a clean, localized date display.
* **Minimalist To-Do List:** Keep track of your daily grind. Add tasks instantly by hitting `Enter` and clear them off with a single click.
* **Quick Access Hub:** Clean, localized navigation grid for your most-frequented development tools (GitHub, ChatGPT, YouTube, Reddit).
* **Zero Bloat:** Pure client-side code. Lightweight, ultra-fast loading times, and completely tracker-free.

---

## 🚀 Installation & Setup

You don't need the Chrome Web Store to run this. You can load it locally as a developer in under 60 seconds:

1. **Clone or Download** this repository to your local machine.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. In the top-right corner, toggle **Developer mode** to **ON**.
4. Click the **Load unpacked** button in the top-left corner.
5. Select the project folder containing the files (`manifest.json`, `index.html`, etc.).
6. Open a new tab (`Ctrl + T` / `Cmd + T`) and hit **Keep it** when Chrome prompts you.

---

## 🎨 How to Customize

### Changing the Wallpaper
1. Drop your preferred wallpaper image into the root folder.
2. Open `style.css` and locate the `body` selector.
3. Change the file name in the `background-image` property to match your new image file:
   ```css
   background-image: url('your-image.png');
