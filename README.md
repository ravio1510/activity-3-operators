# Activity 03 — Operators

> **🛠️ Stack for this lesson** — Vanilla JavaScript (ES2022) / browser DOM · run via Live Server or open `index.html`.
> 📥 Template: [/learn/w2/template/activity-03-operators](/learn/w2/template/activity-03-operators)

Three calculators that exercise arithmetic operators on real-world inputs: a BMI calculator, an age-in-months converter (a complete reference example you can study), and a seconds-to-time converter that uses the modulo (`%`) operator. The first calculation is wired up; you add the categorisation logic and the modulo math.

**Time:** ~60 minutes · **Concept:** Concept 03 — Operators

---

## What You'll Build

| # | TODO | File |
|---|------|------|
| 1 | After the BMI is shown, alert the BMI category (Underweight / Normal / Overweight / Obese) | `script.js` |
| 2 | After the hours line, calculate minutes and seconds from `totalSeconds` and alert the full breakdown | `script.js` |

The age-in-months exercise is a complete worked example — read it, don't change it. Your TODOs are in Exercise 1 and Exercise 3.

## Run It

Open `index.html` directly, or use Live Server. The page kicks off prompts on load — open DevTools (F12) → Console first so you can watch the values flow through your calculations.

## Verify

- [ ] BMI prompt accepts weight (kg) and height (m) and alerts the rounded BMI.
- [ ] After the BMI alert, a *second* alert shows the category for the user's BMI.
- [ ] Time prompt accepts total seconds and alerts the full breakdown — e.g. `52000 seconds is 14 hours, 27 minutes, 20 seconds.`
- [ ] All three rounded values use `Math.round()`.
- [ ] No red errors in the console.

## Stretch

- Use `.toFixed(2)` instead of `Math.round()` on the BMI and explain why two decimals is more useful for borderline cases.
- Add a `Math.PI`-based circle-area calculator below Exercise 3.
- Add a check: if the user enters `0` or a negative value, alert an error before calculating.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in this README under your TODO commits. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — a quirk of `%`, a precedence trip-up, a `toFixed` vs `Math.round` difference.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific test case you ran (input + expected vs actual output).

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## Submit

When the Verify checklist is green, head to **[/learn/w2/certification](/learn/w2/certification)** and submit your activity link.

<!-- claude-template-fix: readme-v3 -->
