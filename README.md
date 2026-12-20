# toggleTheme
Main HTML/CSS structure aur unfinished JavaScript flow dekhkar best beginner-friendly implementation batata hoon.

Read 
Completed with input: {
  "path": "I:\\WebDevelopment\\JAVA SCRIPT\\harsh sir - projects making\\part2\\darktheme-toggle\\index.html"
}

Read 
Completed with input: {
  "path": "I:\\WebDevelopment\\JAVA SCRIPT\\harsh sir - projects making\\part2\\darktheme-toggle\\style.css"
}

Read 
Completed with input: {
  "path": "I:\\WebDevelopment\\JAVA SCRIPT\\harsh sir - projects making\\part2\\darktheme-toggle\\script.js"
}

## Project ko kaise complete karein

`HTML` mein outer `.switch` div remove kar sakte ho. Sirf ek button rakho:

```html
<button type="button" class="switch" id="themeToggle">
    Toggle
</button>
```

Isse `.switch` ko JavaScript mein ID se select karna better rahega:

```javascript
const switchTheme = document.querySelector("#themeToggle");
const theme = document.querySelector(".theme");
const body = document.querySelector("body");
```

## 1. Saved theme page load par apply karna

Current code mein `if(saved)` incomplete hai. User ne light theme save kiya ho, to page reload par classes dobara add karni hongi:

```javascript
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "white") {
    theme.classList.add("white");
    body.classList.add("whitee");
}
```

## 2. Button ko complete karna

JavaScript ka click logic yeh ho sakta hai:

```javascript
switchTheme.addEventListener("click", function () {
    theme.classList.toggle("white");
    body.classList.toggle("whitee");

    if (body.classList.contains("whitee")) {
        localStorage.setItem("theme", "white");
    } else {
        localStorage.setItem("theme", "dark");
    }
});
```

Best aur shorter version:

```javascript
switchTheme.addEventListener("click", function () {
    const isLightTheme = body.classList.toggle("whitee");

    theme.classList.toggle("white", isLightTheme);
    localStorage.setItem("theme", isLightTheme ? "white" : "dark");
});
```

## 3. Complete JavaScript

Aap `script.js` ko yeh code se replace kar sakte ho:

```javascript
const switchTheme = document.querySelector("#themeToggle");
const theme = document.querySelector(".theme");
const body = document.querySelector("body");

// Page reload hone par saved theme load karo
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "white") {
    theme.classList.add("white");
    body.classList.add("whitee");
    switchTheme.textContent = "Dark Mode";
} else {
    switchTheme.textContent = "Light Mode";
}

switchTheme.addEventListener("click", function () {
    const isLightTheme = body.classList.toggle("whitee");

    theme.classList.toggle("white", isLightTheme);

    if (isLightTheme) {
        localStorage.setItem("theme", "white");
        switchTheme.textContent = "Dark Mode";
    } else {
        localStorage.setItem("theme", "dark");
        switchTheme.textContent = "Light Mode";
    }
});
```

## 4. CSS polish

Current `style.css` mein `.theme.white` ko red ke bajay text/card ke liye suitable light style dein:

```css
body {
    background-color: #444;
    color: #f5f5f5;
    transition: 0.3s ease;
}

body.whitee {
    background-color: #f4f4f5;
    color: #1a1a1a;
}

.theme {
    background-color: #2d2d2d;
    color: #f5f5f5;
}

.theme.white {
    background-color: #ffffff;
    color: #1a1a1a;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
```

### Important steps

- `localStorage` browser mein theme string save karta hai.
- `theme === "white"` saved theme ko reload par check karta hai.
- `classList.toggle()` class ko add ya remove karta hai.
- **Refresh** karne ke baad theme saved rehni chahiye.
- Browser mein `F12` open karke Console mein `localStorage` check kar sakte ho.
