# Mood Tracker UI Upgrade — Runnable Project

Recreation of the uploaded **“MOOD TRACKER UI UPGRADE — HTML | CSS | JS”** video.

## UI recreated from the video

### Basic Mood Tracker UI
- “How are you feeling?” heading and daily helper text.
- Five mood choices: Very Sad, Sad, Okay, Happy, Very Happy.
- Selected mood shown with a blue filled face.
- Short note field.
- Health, Work, Family, Sleep and Social category chips.
- Blue Log Mood button.

### Premium Mood Tracker UI
- “How are you feeling?” heading and date selector.
- Five custom face mood selectors with active purple/blue gradient styling.
- Labels under each mood.
- “Share what's on your mind...” textarea with 200-character counter.
- Work, Family, Health, Sleep and Social category chips.
- Today's mood summary card.
- Purple-to-blue gradient Log Mood button.

## Functional interactions
- Select a mood in either UI independently.
- Select a category in either UI independently.
- Enter a note; premium counter updates up to 200 characters.
- Select a date in the premium UI.
- Log Mood shows confirmation and updates the Today's mood summary.
- Mood entries are saved in browser localStorage (up to 100 latest entries).

## Readable source code transcribed from the video

### HTML (visible portion)

```html
<div class="mood-card premium-card">
  <div class="premium-mood-section">
    <div class="premium-mood-list">
      <button class="premium-mood active">
        <span class="premium-face face-okay">
          <i class="eye eye-left"></i>
          <i class="eye eye-right"></i>
          <i class="mouth"></i>
        </span>
        <span class="mood-label"></span>
      </button>
    </div>
  </div>
  <div class="premium-note input-box"></div>
  <div class="category-list premium-categories">
    <button class="category-pill">Work</button>
  </div>
  <button class="premium-submit submit-button">Log Mood</button>
  <div class="success-message"></div>
</div>
```

### CSS (readable portions)

```css
.premium-mood.active .premium-face {
  color: #ffffff;
  background: linear-gradient(135deg, #9d52f5, #536dff);
  transform: translateY(-5px) scale(1.08);
  box-shadow: 0 14px 28px rgba(116, 75, 239, 0.28),
    0 0 0 7px rgba(139, 77, 255, 0.09),
    0 0 0 14px rgba(139, 77, 255, 0.035);
}

.premium-mood.active .mood-label { color: #ffffff; }

.input-box:focus-within {
  border-color: #9aaaff;
  box-shadow: 0 0 0 4px rgba(83, 109, 255, 0.07);
}

.premium-submit {
  background: linear-gradient(100deg, #873de2, #7656f4, #4eabff);
  box-shadow: 0 12px 25px rgba(113, 74, 230, 0.22),
    inset 0 1px 1px rgba(255, 255, 255, 0.22);
}
```

### JavaScript (visible interaction)

```js
premiumMoods.forEach(mood => mood.addEventListener("click", () => {
  premiumMoods.forEach(item => item.classList.remove("active"));
  mood.classList.add("active");
}));
```

The source editor in the video shows partial HTML/CSS/JS snippets. The snippets above preserve the readable structure and styling; the rest of the project is reconstructed to provide a complete working UI.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```text
mood-tracker-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation based on the video screen and readable code snippets, not a byte-for-byte extraction of the creator's complete original source project.
