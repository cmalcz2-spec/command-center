# Strong base

A 14-day glutes, back and shoulders plan with a set log, rest timer and protein tracker.

- `plan.js`: exercises, workouts, foods, videos and sources. Edit this to change the plan.
- `index.html`: the app. Hosted as a Claude artifact, it saves to that artifact's private database; opened anywhere else, it saves in the browser.
- `get-photos.sh`: downloads the demo photos from free-exercise-db. Run it once before opening the page locally. The photos are not committed because their copyright is unclear.
- `android/`: the phone app, a small wrapper around the same page. `build.sh` builds it without Gradle.
- `hub/strong.py`: shares the app's protein log with the Command Center hub's food log, and serves `/strong`, the install and connect page.
