# Next update: summary and daily rundown redesign

Status: design only, waiting on founder sign-off. Nothing in the app or website changes until this is built and approved.

Mockup (two tap-through phones, version 5): https://claude.ai/artifact/GRUk6rFEeHTWMyHmJZkkfF

Files it will change when built: `src/components/WebWrapped.jsx` (the summary), `src/components/rundown/RundownStory.jsx`, `src/components/rundown/DataCharts.jsx`, `src/components/story/story.css` and `src/components/rundown/rundown-story.css`.

## The idea
- Feel as polished as Spotify Wrapped, but in ayna's own branding.
- ayna means mirror, so the big reveals (her #1 match, today's pick, the opening and closing lines) happen inside an arched vanity mirror.
- Brand only: espresso #3e2723, butter #ffedac, pink #f7badd (data blue #769ebe only for "your usual" lines), ayna Display + Figtree, outlined cards with the pink offset shadow.
- One idea per screen, plain words, short lines.

## Summary (8 screens)
1. "Your results are in." in the mirror.
2. 257 counts up: "We checked every product for you." (no guessing question)
3. "6 products match you", "For your period and sleep."
4. #1 match rises into the mirror, match % counts up, "Not right for you? Tell us".
5. "Your 5 best matches": brown and pink bars slide in, name inside the bar, photo outside.
6. Shopping-style card to share. Never shows symptoms, cycle or product names.
7. "Get more with ayna Pro": three perks, yearly plan first ($7.50/month, save 16%), "Start 14-day free trial", full terms under the button, "See all plans", "Not now". No trial toggle (Apple rejects those since Feb 2026).
8. "You're all set." with "See all 6 matches" and "Answer a few more questions".

## Daily rundown (9 screens)
1. Big date, "Your day at a glance."
2. Sleep ring: "You slept 40 minutes less than usual."
3. Steps bars with her usual as a dashed line: "You walked less than usual."
4. A pattern: "You sleep less in the days before your period." Dots key: each dot is a night. Small print: ayna can't see things like stress.
5. What helps you: "You sleep better on days you walk more." Free accounts see this blurred behind a Pro lock.
6. Today's pick in the mirror, small "ayna favorite" tag for brand partners.
7. One read.
8. Check-in last, one row: None, Mild, Medium, Bad.
9. Closing ring: "You checked in 5 days this week." plus a one-line teaser for tomorrow.

## Rules for the build
- Every number and sentence comes from her real data. No claims like "best week" unless true.
- Count-ups, ring draws and growing bars run once, with haptics; off under reduced motion.
- Tap left or right, hold to pause, tap the progress bar to jump. Interactive screens wait for her.
- Fix the current "0.91% of usual" sleep label, the repeated title on every card, and the list of daily step numbers.

## Research behind it
Spotify Wrapped 2024-26, Oura daily insights, Bearable, Clue, Flo, Nielsen Norman Group on reading and banner blindness, retention guides (Phiture, Branch), paywall guides (RevenueCat, Superwall, Paywalls.Design). Full notes in the Product Development project: summary-rundown-wrapped-redesign-2026-12-05.
