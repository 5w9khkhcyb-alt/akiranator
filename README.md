# Akiranator Work Edition
Mobile-first static web app. Upload all files to a public GitHub repository and import into Vercel to publish.

## Files
- index.html: game UI, adaptive follow-up questions, analysis and share/export
- genie_animated.gif: six-frame animated genie artwork based on the selected Akiranator visual
- manifest.webmanifest / sw.js: PWA install and offline cache

## Privacy
Answers are processed in the browser only. No backend, database, analytics, or automatic upload. The participant reviews the report and chooses whether to share it.

## Notes
- The selected full-screen visual is a six-frame looping GIF with subtle expression changes, plus CSS float/tilt effects. It is still a stylized image animation rather than full 3D or live lip-sync.
- Speech uses the browser's Japanese speech synthesis when available. Background music and answer tones are generated locally with Web Audio; tap the music button to start due to mobile browser autoplay restrictions.
- The report's numerical bars are illustrative response-pattern indicators, not validated psychometric scores or diagnoses. Use the report for a collaborative development conversation, not employment decisions.
