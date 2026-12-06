# Verification — November 14, 2026

- Production TypeScript/Vite build passes. The lazy Three.js chunk is about 508 kB / 130 kB gzip and triggers Vite's size advisory.
- Browser visually checked desktop hero, reading pose, project chapter, full-color wardrobe and mobile hero/playground/contact.
- All 17 gesture controls and Take a nap reached their corresponding rendered pose, verified on the restored portrait via the renderer's completion attribute. Reading and the closed eyes behind the glasses were visually checked. Keyboard input woke the mascot. Reduced-motion mode freezes continuous movement.
- Automatic drowsiness and sleeping were observed. Sleep overrides the gesture, closes the eyes and adds breathing and Z letters. Pointer, keyboard and scroll activity reset the idle timer; a wake reaction blends back into the selected pose.
- H on a fresh zero qubit: 50% zero / 50% one. X: 100% one. Z: 100% zero. Step navigation updates explanatory text and character cue.
- QubitLab story opens as a native modal; Escape closes it. Focus returns to the opener.
- Email copy resolves and shows success. Browser tool clipboard readback uses a separate clipboard and did not confirm contents.
- 390 × 844 mobile viewport: no horizontal overflow. Playground avatar moved to an inline sticky stage after detecting overlap with gesture buttons. Contact avatar reduced after detecting overlap with social links.
- No browser console errors were observed during these checks.
- Optional browser voice toggle is implemented; audible playback and installed voice availability were not independently verified. WebGL creation/context-loss fallback was reviewed in code, not fault-injected.
- No remote service, GitHub profile, or QubitLab source was modified.

## Hand and leg refinement

- Mirrored finger lengths, three-joint finger curls, a separate articulated thumb and a flattened palm replace overlapping finger ovals.
- Wave keeps a stable open hand and uses slower wrist motion; each pose resets every finger and thumb joint.
- Continuous skinned trouser geometry bends across the knee. Tapered calves, shaped shoes and laces replace disconnected leg blocks.
- Production build passed. Wave, dance, reading, magnifier, phone, punch, peekaboo and return-to-wave were exercised in the browser. Ink and color renderings were inspected; no console errors were reported.

## Coordinated motion refinement

- Wave uses a two-bone arm solver, elbow pole and upright palm orientation with damped wrist sway. Arm lengths are preserved and the elbow stays bent.
- All articulated joints ease between target poses at distinct response rates; head and wrist follow through rather than snapping.
- Knees flex with the dance/celebration rhythm; ankles compensate body tilt and follow turn heading. Root-height damping keeps the lowest foot near the shared ground level.
- This is procedural constrained animation, not a full rigid-body biomechanics simulation.
- `node --experimental-strip-types --test tests/motion.test.mjs`: 2 tests passed (101 reachable wave targets, joint/length checks, 30/60/120 Hz spring convergence and interruption).
- Production build passed. Browser checked wave, read-to-wave, dance, celebration, punch, spin, sleep/wake. No console errors observed.

## Grace walkthrough

- Build and motion tests passed. Confirmed that the eight narration cues map to bundled MP3 files.
- Exercised the seven demo panels, including the board work limit, sprint scope, standup preview, draft restoration, saved views, admin metrics, sandbox isolation, and simulated assignment.
- Verified initial narration playback, mute, and the mobile width at 390 pixels. Grace's external demo returned HTTP 200.
## Project showcase and Grace story
- `npm run build` passed (typecheck included). Preview served from `dist/` and inspected in Edge at 1440x900 and 390x844.
- QubitLab and Grace sections show the letter-reveal heading, ambient art, meta row, count-up stats, feature cards, architecture layers and stack ticker. Workbench cards invert on hover.
- The Grace "The story" dialog opens, Esc closes it, body scroll lock is released and focus returns to the trigger button. The workbench "Read the story" button opens the QubitLab story.
- No horizontal overflow at 390px. With `prefers-reduced-motion`, stats show final values, letters are visible and the ticker wraps as static text.
- No browser console errors. New copy is not narrated, so no narration clips were added or changed.
