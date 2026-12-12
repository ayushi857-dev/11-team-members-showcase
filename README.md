# 👥 Team Members Showcase

A team page with department filters, animated avatar rings, social icons and a details modal.

![Team Showcase screenshot](screenshot.png)

## ✨ Features
- Filter team by Design, Engineering or Product
- Rotating gradient ring around every avatar
- Hover lift and avatar zoom effects
- Click a card to open a popup with details
- Responsive grid that adapts to screen size

## 🛠 Tech Stack
- HTML5, CSS3 (conic gradients, grid, keyframes)
- Vanilla JavaScript (array filtering, template rendering)

## 🚀 How to Run
Open `index.html` in your browser.

## ✏️ Customise
Edit the `team` array at the top of the script to add your own people:
```js
{ name: "Your Name", role: "Role", dept: "design", initial: "Y", bio: "Short bio." }
```

## 📂 Structure
```
11-team-members-showcase/
├── index.html
├── README.md
└── screenshot.png
```

## 🧠 What You Learn
- Rendering lists from data
- Filtering without re-rendering the whole page
- Conic gradient rings with pure CSS
- Modal open/close with backdrop click
