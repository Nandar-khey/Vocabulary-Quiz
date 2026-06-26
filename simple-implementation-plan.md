# Vocabulary Quiz — Simple Implementation Plan

**Document Version:** 1.0  
**Date:** June 26, 2025  
**Based on:** `brd.md` v1.0  
**Approach:** Frontend only — 3 files, one page, no backend  

---

## 1. ဒီ Plan က ဘာလဲ?

ဒီ plan သည် **Vocabulary Quiz** app ကို file **၃ ခုပဲ** သုံးပြီး တည်ဆောက်မယ့် ရိုးရှင်းသော လမ်းညွှန်ချက် ဖြစ်သည်။

| File | တာဝန် |
|------|--------|
| `index.html` | App ရဲ့ ပုံစံ (title, button, card အားလုံး) |
| `style.css` | အရောင်၊ font၊ mobile layout |
| `script.js` | Quiz လုပ်ဆောင်ချက် (မေးခွန်း၊ အဖြေ၊ ရမှတ်) |

**မပါဝင်ပါ:** Login, database, backend, server, framework

**ရည်ရွယ်ချက်:** အသက် ၁၂–၁၅ နှစ် beginner ကျောင်းသားများ **class တစ်ချိန် (၄၀–၄၅ မိနစ်)** အတွင်း quiz ပြီးမြောက်နိုင်အောင် ရိုးရှင်းသော app တစ်ခု တည်ဆောက်ရန်။

---

## 2. App က ဘယ်လို အလုပ်လုပ်မလဲ?

App တစ်ခုလုံးကို **စာမျက်နှာ တစ်ခု** (`index.html`) ထဲမှာပဲ လုပ်မည်။  
Screen **၃ ခု** ရှိပြီး JavaScript ဖြင့် ပြသခြင်း / ဝှက်ခြင်း လုပ်မည်။

```
┌─────────────────────────────────────────┐
│  Screen 1: Welcome (ကြိုဆိုခြင်း)        │
│     ↓  "Quiz စတင်မည်" နှိပ်သည်           │
│  Screen 2: Quiz (မေးခွန်းဖြေခြင်း)        │
│     ↓  မေးခွန်း ၁၀ ခု ပြီးသည်            │
│  Screen 3: Results (ရလဒ်)                │
└─────────────────────────────────────────┘
```

ကျောင်းသား တစ်ဦးအတွက် အချိန်ခန့်:

| အဆင့် | အချိန် |
|--------|--------|
| Welcome ဖတ်ခြင်း | ၁–၂ မိနစ် |
| Quiz မေးခွန်း ၁၀ ခု | ၁၀–၁၅ မိနစ် |
| ရလဒ် ကြည့်ခြင်း | ၂–၃ မိနစ် |
| **စုစုပေါင်း** | **၁၅–၂၀ မိနစ်** (class အတွင်း အချိန်ကျန်သည်) |

---

## 3. App ထဲမှာ ပါရမည့် အပိုင်းများ

သင် တောင်းထားသော အပိုင်း တစ်ခုချင်းစီကို အောက်တွင် ရှင်းပြထားသည်။

### 3.1 Title (ခေါင်းစဉ်)

- App အပေါ်ဆုံးတွင် **"Vocabulary Quiz"** ပြမည်
- မြန်မာခေါင်းစဉ် လေးလေး ထည့်နိုင်သည် — ဥပမာ "အင်္ဂလိပ်စကားလုံး Quiz"

### 3.2 Welcome Message (ကြိုဆိုစာ)

- Screen 1 မှာ ရိုးရှင်းသော စာသား
- ဥပမာ: *"မင်္ဂလာပါ! အင်္ဂလိပ်စကားလုံး ၁၀ ခု ဖြေကြည့်ပါ။ ကြိုးစားပါ!"*
- **"Quiz စတင်မည်"** ခလုတ် — နှိပ်ရင် Quiz screen သို့ သွားမည်

### 3.3 Quiz Card (မေးခွန်းကတ်)

- Screen 2 မှာ အလယ်တွင် card တစ်ခု
- Card ထဲမှာ မေးခွန်း၊ အဖြေ button များ၊ feedback နေရာ ပါမည်
- Card သည် screen ပေါ်တွင် ထင်ရှားစွာ ပေါ်ရမည် (shadow / border)

### 3.4 တစ်ကြိမ်မှာ မေးခွန်း တစ်ခု

- တစ်ချိန်လျှင် မေးခွန်း **၁ ခုပဲ** ပြမည်
- မေးခွန်း ပုံစံ (BRD အရ beginner-friendly):

| ပုံစံ | ဥပမာ |
|--------|--------|
| မြန်မာအဓိပ္ပာယ် → အင်္ဂလိပ်ရွေးပါ | `"မင်္ဂလာပါ" ဆိုတာ ဘာလဲ?` |
| အင်္ဂလိပ် → မြန်မာရွေးပါ | `"hello" ဆိုတာ ဘာလဲ?` |

### 3.5 Answer Button ၄ ခု

- မေးခွန်း အောက်တွင် button **၄ ခု**
- တစ်ခုကို ရွေးပြီးမှ နောက်တစ်ခု ရွေးလို့ မရ (တစ်ခါတည်း အဖြေ တစ်ခု)
- မှန်ရင် အစိမ်းရောင်၊ မှားရင် အနီရောင် ပြနိုင်သည်

### 3.6 Correct / Wrong Feedback

- အဖြေ ရွေးပြီးချိန်တွင် ချက်ချင်း ပြမည်
- **မှန်ရင်:** "မှန်ပါတယ်! ✓" (အစိမ်းရောင်)
- **မှားရင်:** "မှားပါတယ်။ မှန်တဲ့အဖြေ: hello" (အနီရောင် + မှန်တဲ့အဖြေ ပြသည်)

### 3.7 Score Counter (ရမှတ်)

- Screen 2 အပေါ်တွင် သို့မဟုတ် card အပေါ်တွင်
- ဥပမာ: **"ရမှတ်: ၃ / ၁၀"**
- မေးခွန်းတိုင်း မှန်ရင် ရမှတ် တိုးမည်

### 3.8 Next Question Button

- အဖြေ ရွေးပြီးမှ **"နောက်မေးခွန်း"** ခလုတ် ပေါ်လာမည်
- နှိပ်ရင် မေးခွန်း နောက်တစ်ခု ပြမည်
- နောက်ဆုံး မေးခွန်းပြီးရင် Results screen သို့ သွားမည်

### 3.9 Final Result Message (နောက်ဆုံး ရလဒ်)

- Screen 3 မှာ စုစုပေါင်း ရမှတ် ပြမည် — ဥပမာ **"၈ / ၁၀ — ကောင်းပါတယ်!"**
- ရမှတ်အလိုက် message:

| ရမှတ် | Message |
|--------|---------|
| ၈–၁၀ | ကောင်းပါတယ်! ဆက်လက် လေ့ကျင့်ပါ! |
| ၅–၇ | ကောင်းပါတယ်! နောက်တစ်ခါ ထပ်ကြိုးစားပါ! |
| ၀–၄ | စိတ်မပျက်ပါနဲ့! ထပ်လေ့ကျင့်ကြည့်ပါ! |

- **"ပြန် စမည်"** ခလုတ် — Quiz အစက ပြန် စတင်နိုင်သည်

### 3.10 Color လှပြီး Mobile-Friendly Layout

- အရောင် ရွေးချယ်မှု (ဥပမာ):

| အသုံးပြုမှု | အရောင် |
|-------------|--------|
| Background | အဖြူ သို့မဟုတ် အပြာ/ခရမ်းရောင် အလွန် |
| Quiz card | အဖြူ + shadow |
| Primary button | အပြာ သို့မဟုတ် ခရမ်း |
| Correct | အစိမ်း |
| Wrong | အနီ |

- **Mobile-friendly:**
  - ဖုန်းပေါ်မှာ button များ ကြီးကြီး (လက်ချောင်းနဲ့ နှိပ်လွယ်)
  - စာလုံး ဖတ်ရလွယ် (အနည်းဆုံး 16px)
  - အလျားလိုက် / ဒေါင်လိုက် နှစ်မျိုးလုံး မပျက်ပါ

---

## 4. File ၃ ခု — တာဝန် ခွဲခြမ်းစိတ်ဖြာချက်

### 4.1 `index.html` — ပုံစံ

ထည့်ရမည့် အပိုင်းများ:

```
┌─ <head>
│    title, style.css ချိတ်ဆက်ခြင်း
├─ <body>
│    ├─ Screen 1: Welcome (title + message + Start button)
│    ├─ Screen 2: Quiz (score + card + question + 4 buttons + feedback + Next)
│    └─ Screen 3: Results (final score + message + Restart button)
└─ script.js ချိတ်ဆက်ခြင်း (body အဆုံး)
```

- HTML သည် **ဖွဲ့စည်းပုံပဲ** — logic မရေးပါ
- Screen ၂ ခု (Quiz, Results) ကို အစမှာ ဝှက်ထားမည် (`hidden` class)

### 4.2 `style.css` — အလှအပ

ထည့်ရမည့် styles:

| Section | ဘာလုပ်မလဲ |
|---------|-------------|
| Global | font, background color, box sizing |
| Layout | screen ဗဟို ချထားခြင်း, max-width (mobile + desktop) |
| Quiz card | padding, border-radius, shadow |
| Buttons | size, color, hover, disabled state |
| Feedback | correct (green), wrong (red) |
| Hidden | `.hidden { display: none; }` |
| Responsive | `@media` — ဖုန်းအတွက် button ပိုကြီး |

### 4.3 `script.js` — လုပ်ဆောင်ချက်

JavaScript မှာ လုပ်ရမည့် အရာများ (logic အကျဉ်း — code မပါ):

| အဆင့် | လုပ်ဆောင်ချက် |
|--------|----------------|
| 1 | မေးခွန်း စာရင်း ထားခြင်း (array — file ထဲမှာပဲ) |
| 2 | လက်ရှိ မေးခွန်း နံပါတ် မှတ်ခြင်း (0 မှ 9) |
| 3 | ရမှတ် မှတ်ခြင်း (0 မှ စ) |
| 4 | Start နှိပ်ရင် Welcome ဝှက်၊ Quiz ပြမည် |
| 5 | မေးခွန်း + အဖြေ ၄ ခု screen ပေါ် ပြမည် |
| 6 | Button နှိပ်ရင် မှန်/မှား စစ်ပြီး feedback ပြမည် |
| 7 | မှန်ရင် ရမှတ် +1 |
| 8 | Next နှိပ်ရင် နောက်မေးခွန်း (သို့) Results |
| 9 | Results မှာ final message + Restart |

**အရေးကြီး:** မေးခွန်း data ကို `script.js` ထဲမှာပဲ array အဖြစ် ထားမည် — database မလို။

---

## 5. မေးခွန်း Content (BRD အရ)

BRD မှာ Phase 1 topic ၃ ခု ရှိသည်။ Quiz တစ်ခုလုံးအတွက် **မေးခွန်း ၁၀ ခု** လောက်သုံးပါ။

| # | Topic (BRD) | မေးခွန်း ဥပမာ |
|---|-------------|----------------|
| 1–3 | Greetings | hello, goodbye, thank you |
| 4–6 | Numbers | one, two, three |
| 7–10 | Colors | red, blue, green, yellow |

မေးခွန်း တစ်ခုလျှင် ပါရမည်:

- `question` — မေးခွန်းစာသား
- `options` — အဖြေ ၄ ခု
- `correctIndex` — မှန်တဲ့အဖြေ နံပါတ် (0–3)

**မထည့်ရ:** idiom, slang, ခက်သော grammar, homophones (too/two/to)

---

## 6. တည်ဆောက်မှု အဆင့်လိုက် (Teacher အတွက်)

Code မရေးသေးဘဲ — ဘာကို ဘယ်အရင် လုပ်မလဲ ဆိုတာ အစီအစဉ် ဖြစ်သည်။

### အဆင့် ၁ — HTML ဖွဲ့စည်းပုံ (နေ့ ၁)

1. `index.html` ဖန်တီးပါ
2. Screen ၃ ခု ထည့်ပါ (Welcome, Quiz, Results)
3. သင် တောင်းထားသော element အားလုံး HTML ဖြင့် ထည့်ပါ
4. `style.css`, `script.js` ချိတ်ဆက်ပါ
5. Browser ဖွင့်ကြည့်ပါ — ပုံစံ ပေါ်ရင် အောင်မြင်

### အဆင့် ၂ — CSS အလှအပ (နေ့ ၂)

1. Background color, font ထားပါ
2. Quiz card style လုပ်ပါ
3. Button ၄ ခု လှပောင် လုပ်ပါ
4. Correct / wrong အရောင် သတ်မှတ်ပါ
5. ဖုန်းမှာ ဖွင့်ကြည့်ပြီး button ကြီးကြီး ဖြစ်ရဲ့လား စစ်ပါ

### အဆင့် ၃ — JavaScript အခြေခံ (နေ့ ၃)

1. မေးခွန်း ၁၀ ခု array ထဲ ထည့်ပါ
2. Start button — Welcome ဝှက်၊ Quiz ပြပါ
3. ပထမ မေးခွန်း screen ပေါ် ပြပါ

### အဆင့် ၄ — Quiz Logic (နေ့ ၄)

1. Answer button နှိပ်ရင် မှန်/မှား စစ်ပါ
2. Feedback ပြပါ
3. ရမှတ် update လုပ်ပါ
4. Next button — နောက်မေးခွန်း သို့မဟုတ် Results

### အဆင့် ၅ — Results + Polish (နေ့ ၅)

1. Final score + message ပြပါ
2. Restart button — အစက ပြန် စပါ
3. Class တွင် စမ်းသပ်ပါ — ကျောင်းသား ၁ ဦးနှင့် ၁၀ မိနစ် အတွင်း ပြီးမြောက်နိုင်ရဲ့လား

---

## 7. Class တစ်ချိန် အတွင်း အသုံးပြုနည်း

Teacher သည် class မှာ အောက်ပါအတိုင်း သုံးနိုင်သည်။

| အချိန် | လုပ်ဆောင်ချက် |
|--------|----------------|
| ၀–၅ မိ | App ဖွင့်ပြီး Welcome ရှင်းပြခြင်း |
| ၅–၂၀ မိ | ကျောင်းသားများ Quiz ဖြေခြင်း (မိမိစာဖက်) |
| ၂၀–၂၅ မိ | ရလဒ် ကြည့်ခြင်း၊ မှားခဲ့တဲ့ စကားလုံး ပြန်ရှင်းပြခြင်း |
| ၂၅–၄၀ မိ | ကျန်အချိန် — စကားလုံး ထပ်လေ့ကျင့်ခြင်း သို့မဟုတ် ဒုတိယ round |

**ဖွင့်နည်း:** `index.html` ကို browser မှာ double-click — server မလို။

---

## 8. မထည့်ရသော အရာများ (BRD + သင် တောင်းချက်)

| မထည့်ရ | ဘာကြောင့်လဲ |
|---------|--------------|
| Login | Beginner အတွက် ရှုပ်ထွေး |
| Database | File ၃ ခုပဲ သုံးမည် |
| Backend / server | Frontend only |
| Flashcard Learn page | ဒီ version မှာ Quiz ပဲ — ရိုးရှင်းအောင် |
| Timer | စိတ်ဖိစီးစေနိုင်သည် |
| Leaderboard | မလို |
| Audio | Phase 3 (BRD) |
| File ၃ ခုထက် ပိုများ | Plan scope အပြင်ဘက် |

---

## 9. အောင်မြင်မှု စစ်ဆေးချက် (Checklist)

App ပြီးရင် အောက်ပါတို့ စစ်ပါ:

- [ ] Title + Welcome message ပေါ်သည်
- [ ] Quiz စတင်မည် နှိပ်ရင် quiz စသည်
- [ ] မေးခွန်း တစ်ကြိမ်လျှင် ၁ ခုပဲ ပြသည်
- [ ] အဖြေ button ၄ ခု ရှိသည်
- [ ] မှန်/မှား feedback ချက်ချင်း ပေါ်သည်
- [ ] ရမှတ် မှန်ကန်စွာ တွက်သည်
- [ ] နောက်မေးခွန်း ခလုတ် အလုပ်လုပ်သည်
- [ ] ၁၀ မေးခွန်း ပြီးရင် final result ပေါ်သည်
- [ ] ပြန် စမည် ခလုတ် အလုပ်လုပ်သည်
- [ ] ဖုန်းမှာ layout မပျက်၊ button နှိပ်လွယ်
- [ ] Login / internet မလိုဘဲ သုံးနိုင်သည်

---

## 10. Project Folder (နောက်ဆုံး ပုံစံ)

```
Vocabulary Quiz/
├── index.html      ← app ပုံစံ
├── style.css       ← အရောင် + layout
├── script.js       ← quiz logic + မေးခွန်း data
├── brd.md
├── implementation-plan.md
└── simple-implementation-plan.md   ← ဒီ file
```

---

## 11. အကျဉ်းချုပ်

| မေးခွန်း | အဖြေ |
|----------|------|
| File ဘယ်လောက်လဲ? | ၃ ခု — `index.html`, `style.css`, `script.js` |
| Backend လိုလား? | မလို |
| Screen ဘယ်လောက်လဲ? | ၃ ခု — Welcome, Quiz, Results (စာမျက်နှာ တစ်ခု) |
| မေးခွန်း ဘယ်လောက်လဲ? | ၁၀ ခု (class တစ်ချိန် အတွင်း ပြီးနိုင်) |
| ကျောင်းသား ဘာတွေ မြင်မလဲ? | Title, welcome, quiz card, ၄ buttons, feedback, score, next, final result |
| နောက်တစ်ဆင့်? | ဒီ plan အတိုင်း code ရေးခြင်း — Agent mode မှာ "code ရေးပေးပါ" လို့ ပြောနိုင်သည် |

---

## 12. Document History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-06-26 | Initial simple plan — 3 files, single page, class-period scope |
