# Vocabulary Quiz — Business Requirements Document (BRD)

**Document Version:** 1.0  
**Date:** June 26, 2025  
**Project Name:** Vocabulary Quiz  
**Status:** Draft  

---

## 1. Executive Summary

**Vocabulary Quiz** သည် အသက် ၁၂–၁၅ နှစ် beginner အင်္ဂလိပ်ကျောင်းသားများ (မြန်မာနိုင်ငံ) အတွက် ရိုးရှင်းသော vocabulary လေ့ကျင့်ရေး web app တစ်ခု ဖြစ်သည်။ စကားလုံးသစ်များ သင်ယူရန်၊ လေ့ကျင့်ရန်၊ quiz ဖြင့် စမ်းသပ်ရန် နေ့စဉ်ဘဝနှင့် ဆက်စပ်သော topic များဖြင့် ပံ့ပိုးပေးမည်။

**ရည်ရွယ်ချက်:** စာအုပ်အခြေခံ သင်ကြားမှုကို digital လေ့ကျင့်ခွင့်ဖြင့် ဖြည့်ဆည်းပြီး ကျောင်းသားများ စကားလုံးကို ပျော်ရွှင်စွာ မှတ်မိစေရန်။

---

## 2. Project Background

### 2.1 Context

- သင်ကြားသူသည် first-time English teacher ဖြစ်သည်
- ကျောင်းသားများ beginner အဆင့်ဖြစ်ပြီး အင်္ဂလိပ်စကားလုံး အခြေခံကနေ စတင်သင်ယူရမည်
- မြန်မာကျောင်းသားများ နေ့စဉ်ဘဝ၊ ကျောင်း၊ မိသားစု စသည့် အကြောင်းအရာများနှင့် ဆက်စပ်သော vocabulary များကို ဦးစားပေး သင်ကြားရမည်

### 2.2 Problem Statement

- စာအုပ်တွင်သာ လေ့ကျင့်ခြင်းသည် ထပ်ခါတလဲလဲ လေ့ကျင့်ခွင့် နည်းပါးသည်
- ကျောင်းသားများ မိမိ တိုးတက်မှုကို မြင်ရခြင်း မရှိပါ
- Quiz ပုံစံ လေ့ကျင့်ခွင့်များ လွယ်ကူစွာ မရရှိနိုင်ပါ

### 2.3 Proposed Solution

ရိုးရှင်းသော web-based vocabulary app တစ်ခု တည်ဆောက်ပြီး flashcard သင်ယူမှု၊ လေ့ကျင့်မှု၊ quiz နှင့် ရမှတ် ပြသမှုဖြင့် beginner ကျောင်းသားများ ကိုယ်တိုင် လေ့ကျင့်နိုင်စေရန်။

---

## 3. Goals & Objectives

### 3.1 Primary Goals

| Goal | Description |
|------|-------------|
| G1 | Beginner အတွက် ရိုးရှင်းသော vocabulary လေ့ကျင့်ခွင့် ပေးရန် |
| G2 | နေ့စဉ်ဘဝနှင့် ဆက်စပ်သော topic များဖြင့် စကားလုံး သင်ကြားရန် |
| G3 | Quiz ဖြင့် မှတ်မိမှု စစ်ဆေးပြီး အားပေးမှု ပေးရန် |

### 3.2 Success Criteria

- ကျောင်းသား တစ်ဦးသည် topic တစ်ခုကို ၁၀ မိနစ်အတွင်း လေ့ကျင့်ပြီး quiz ပြီးမြောက်နိုင်ရမည်
- Quiz တစ်ခုတွင် မေးခွန်း ၅–၁၀ ခု ပါဝင်ရမည်
- UI သည် beginner များအတွက် နားလည်ရလွယ်ပြီး navigation ရှုပ်ထွေးမှု မရှိရ

### 3.3 Out of Scope (Phase 1)

- User login / account system
- Leaderboard / social features
- In-app purchase
- AI chatbot
- Advanced grammar lessons
- Audio recording / speech recognition

---

## 4. Target Users

### 4.1 Primary Users

| User | Age | Level | Needs |
|------|-----|-------|-------|
| Myanmar students | 12–15 | Beginner | ရိုးရှင်းသော UI၊ မြန်မာအဓိပ္ပာယ်၊ နေ့စဉ်ဘဝ vocabulary |

### 4.2 Secondary Users

| User | Role | Needs |
|------|------|-------|
| Teacher (project owner) | First-time teacher | Topic ရွေးချယ်ခြင်း၊ content ထည့်သွင်းရလွယ်မှု |

### 4.3 User Persona (Example)

**Name:** Ma Hnin  
**Age:** 13  
**Level:** Beginner — အင်္ဂလိပ်စကားလုံး ၅၀ လောက်သာ သိသည်  
**Goal:** ကျောင်းမှာ အင်္ဂလိပ်စာကို ပိုကောင်းအောင် လေ့ကျင့်ချင်သည်  
**Pain point:** စာအုပ်ဖတ်ရတာ ငြီးငွေ့သည်၊ မှန်တာ/မှားတာ ချက်ချင်း မသိရ  

---

## 5. Functional Requirements

### 5.1 Home (ပင်မစာမျက်နှာ)

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-01 | Topic စာရင်းကို ပြသရမည် | Must |
| FR-02 | ယနေ့ လေ့ကျင့်ရန် topic ကို highlight ပြရမည် | Should |
| FR-03 | Learn / Quiz သို့ navigation ရရမည် | Must |

### 5.2 Learn (သင်ယူခြင်း)

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-04 | စကားလုံး + မြန်မာအဓိပ္ပာယ် + ဥပမာဝါကျ တစ်ကြောင်း ပြရမည် | Must |
| FR-05 | Flashcard ပုံစံ — တစ်ခုချင်း စကားလုံး ပြရမည် | Must |
| FR-06 | Next / Previous ဖြင့် စကားလုံး ရွှေ့နိုင်ရမည် | Must |
| FR-07 | Topic တစ်ခုလျှင် စကားလုံး ၅–၁၅ လုံး ပါဝင်ရမည် | Must |

### 5.3 Practice (လေ့ကျင့်ခြင်း) — Optional Phase 1

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-08 | Multiple choice (အဖြေ ၄ ခု) မေးခွန်း | Should |
| FR-09 | မှားပါက မှန်သော အဖြေ ပြရမည် | Must |
| FR-10 | Fill-in-the-blank ရိုးရှင်းသော မေးခွန်း | Could |

### 5.4 Quiz (စမ်းသပ်ခြင်း)

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-11 | Topic တစ်ခုလျှင် မေးခွန်း ၅–၁၀ ခု | Must |
| FR-12 | Multiple choice မေးခွန်း ပုံစံ | Must |
| FR-13 | Quiz ပြီးပါက ရမှတ် (ဥပမာ ၇/၁၀) ပြရမည် | Must |
| FR-14 | အောင်မြင်မှု message (ဥပမာ "ကောင်းပါတယ်!") | Should |
| FR-15 | Quiz ပြန်လည် စတင်နိုင်ရမည် | Must |

### 5.5 Progress (တိုးတက်မှု) — Phase 2

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-16 | လေ့ကျင့်ပြီးသော topic များ မှတ်သားရမည် | Could |
| FR-17 | ရမှတ် မှတ်တမ်း သိမ်းဆည်းရမည် (local storage) | Could |

---

## 6. Non-Functional Requirements

| ID | Category | Requirement |
|----|----------|-------------|
| NFR-01 | Usability | Beginner များ ၅ မိနစ်အတွင်း app သုံးနည်းကို နားလည်နိုင်ရမည် |
| NFR-02 | Performance | Page load ၃ စက္ကန့်အောက် |
| NFR-03 | Accessibility | စာလုံးအရွယ် ဖတ်ရလွယ်ရမည်၊ contrast လုံလောက်ရမည် |
| NFR-04 | Compatibility | Mobile browser နှင့် desktop browser နှစ်မျိုးလုံး အလုပ်လုပ်ရမည် |
| NFR-05 | Language | UI label များကို မြန်မာ/အင်္ဂလိပ် ရောနှော အသုံးပြုနိုင်ရမည် |
| NFR-06 | Simplicity | Login မလိုအပ်ရ — ဖွင့်ပြီး တိုက်ရိုက် သုံးနိုင်ရမည် |

---

## 7. Content Requirements

### 7.1 Vocabulary Topics (Phase 1)

| Priority | Topic | Sample Words | Word Count |
|----------|-------|--------------|------------|
| P1 | Greetings & Introductions | hello, goodbye, thank you, my name is | 8–10 |
| P1 | Numbers | one, two, three … twenty | 10–15 |
| P1 | Colors | red, blue, green, yellow, white, black | 8–10 |
| P2 | Family | mother, father, sister, brother | 8–10 |
| P2 | School | classroom, teacher, student, book, pen | 10–12 |
| P2 | Food & Drinks | rice, water, tea, banana, egg | 10–12 |
| P3 | Animals | cat, dog, bird, fish | 8–10 |
| P3 | Body Parts | head, hand, eye, ear | 8–10 |
| P3 | Days & Time | Monday, today, morning, night | 8–10 |
| P3 | Weather | hot, cold, rainy, sunny | 8–10 |

### 7.2 Content Format (per word)

```
English word
Myanmar meaning (မြန်မာအဓိပ္ပာယ်)
Example sentence (ဥပမာဝါကျ တစ်ကြောင်း)
Optional: image
```

### 7.3 Content NOT to Include

- Idioms / phrasal verbs
- Slang / informal English
- Advanced grammar explanations
- Topic တစ်ခုလျှင် စကားလုံး ၅၀ ကျော်
- Homophones ရှုပ်ထွေးသော စကားလုံးများ (too/two/to)

---

## 8. User Flows

### 8.1 Main Flow — Learn & Quiz

```
Home → Topic ရွေးချယ် → Learn (Flashcards) → Quiz → ရမှတ် ပြခြင်း → Home သို့ ပြန်
```

### 8.2 Quiz Flow

```
Quiz စတင် → မေးခွန်း ၁ ပြခြင်း → အဖြေ ရွေးချယ် → နောက်မေးခွန်း → … → ရမှတ် + message
```

---

## 9. Assumptions & Constraints

### 9.1 Assumptions

- ကျောင်းသားများ smartphone သို့ computer ရှိသည်
- Internet connection ရရှိနိုင်သည် (သို့) offline-capable ဖြစ်နိုင်သည်
- Teacher သည် content (စကားလုံး၊ အဓိပ္ပာယ်) ကို ကိုယ်တိုင် ထည့်သွင်းနိုင်သည်

### 9.2 Constraints

- Budget: free / open-source tools ဖြင့် တည်ဆောက်ရန်
- Timeline: MVP အတွက် ရှောင်ရှားနိုင်သော scope
- Team: solo developer / first-time teacher

---

## 10. Risks & Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| Content အရေအတွက် မလုံလောက် | High | Phase 1 topic ၃ ခုသာ စတင် (Greetings, Numbers, Colors) |
| UI ရှုပ်ထွေး | Medium | Section ၅ ခုထက် မပိုရ — wireframe ဦးစွာ ရေးပါ |
| ကျောင်းသား ငြီးငွေ့ | Medium | Quiz မေးခွန်း ၅–၁၀ ခု၊ အားပေးမှု message |
| Technical skill မလုံလောက် | Medium | Simple static web app (HTML/CSS/JS) ဖြင့် စတင်ပါ |

---

## 11. Phased Delivery Plan

### Phase 1 — MVP (Minimum Viable Product)

- Home + Topic list (topic ၃ ခု)
- Learn (Flashcard)
- Quiz (Multiple choice, ၅–၁၀ မေးခွန်း)
- Score display
- **Timeline:** ၂–၄ ပတ် (estimate)

### Phase 2 — Enhancement

- Topic ထပ်ထည့် (Family, School, Food)
- Practice mode
- Progress tracking (local storage)
- Images per word

### Phase 3 — Future (Optional)

- Audio pronunciation
- Teacher admin panel (content ထည့်သွင်းခြင်း)
- More topics

---

## 12. Appendix

### 12.1 Glossary

| Term | Definition |
|------|------------|
| Flashcard | စကားလုံးတစ်ခုချင်းစီ ပြသော သင်ယူမှု ပုံစံ |
| Multiple choice | အဖြေ ၄ ခုထဲက တစ်ခု ရွေးချယ်ရသော မေးခွန်း |
| Topic | စကားလုံးအုပ်စု (ဥပမာ Greetings, School) |
| MVP | အနည်းဆုံး လုပ်ဆောင်ချက်များ ပါဝင်သော ပထမဆုံး version |

### 12.2 References

- Previous discussion: Vocabulary Quiz project overview for 12–15 beginner Myanmar students

### 12.3 Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-06-26 | — | Initial draft |
