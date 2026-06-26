# Vocabulary Quiz

A simple, mobile-friendly English–Myanmar vocabulary quiz for classroom use. Built with plain HTML, CSS, and JavaScript — no build tools or server required.

## Overview

Students answer 10 multiple-choice questions. Each question asks for a translation between English and Myanmar (e.g. `"hello" ဆိုတာ မြန်မာလို ဘာလဲ?`). The app shows instant feedback, tracks score, and displays a final result at the end.

**Target audience:** Ages 12–15, beginner English learners in Myanmar.

## Features

- Welcome, quiz, and results screens
- 10 vocabulary questions with 4 answer choices (A–B–C–D)
- Instant correct / wrong feedback
- Live score counter and progress bar
- Colorful, readable UI designed for phones and tablets
- Works offline after the page loads (except Google Fonts)

## Topics Covered

| Category   | Words                                      |
| ---------- | ------------------------------------------ |
| Greetings  | hello, goodbye, thank you                  |
| Numbers    | one, two, three                            |
| Colors     | red, blue, green, yellow                   |

## Getting Started

1. Clone or download this folder.
2. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari).
3. Click **Quiz စတင်မည်** to start.

No `npm install`, no server, and no database needed.

### Optional: Local Server

If you prefer serving files over HTTP:

```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000
```

## Project Structure

```
Vocabulary Quiz/
├── index.html   # Page layout and screens
├── style.css    # Visual design and responsive layout
├── script.js    # Quiz logic and question data
└── README.md    # This file
```

## How to Add or Edit Questions

Questions live in the `questions` array at the top of `script.js`. Each entry has three fields:

```javascript
{
  question: '"hello" ဆိုတာ မြန်မာလို ဘာလဲ?',
  options: ['မင်္ဂလာပါ', 'နှုတ်ခွန်းဆက်ပါတယ်', 'ကျေးဇူးတင်ပါတယ်', 'ကောင်းပါတယ်'],
  correctIndex: 0,  // 0 = first option, 1 = second, etc.
}
```

- Keep **4 options** per question.
- Set `correctIndex` to the position of the right answer (0–3).
- `TOTAL_QUESTIONS` updates automatically from the array length.

## Scoring

| Score  | Message                                              |
| ------ | ---------------------------------------------------- |
| 8–10   | ကောင်းပါတယ်! ဆက်လက် လေ့ကျင့်ပါ!                      |
| 5–7    | ကောင်းပါတယ်! နောက်တစ်ခါ ထပ်ကြိုးစားပါ!               |
| 0–4    | စိတ်မပျက်ပါနဲ့! ထပ်လေ့ကျင့်ကြည့်ပါ!                  |

## Tech Stack

- HTML5
- CSS3 (custom properties, flexbox, responsive design)
- Vanilla JavaScript (ES6+)
- [Nunito](https://fonts.google.com/specimen/Nunito) via Google Fonts

## Browser Support

Works in all modern browsers that support ES6 and CSS flexbox. Tested for mobile viewports (320px and up).

## License

Personal / educational use. Add a license here if you plan to share or publish the project.
