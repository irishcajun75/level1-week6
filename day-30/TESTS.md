# Day 30: test record

Review the existing Day 29 app. These are regression/workflow observations; Assignment 2 separately records the deployed mini-project checks.

**Browser/version:** Brave, Live Server

**Date:** December 4, 2026

**Page/path tested:** day-29/index.html, at 127.0.0.1:5500/day-29/

| Input or check and expected result                                                                  | Actual observation                                                                                                                                         | Result / repair / retest                                                |
| --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Day 29 initial page: all three activities display with an accurate count.                           | All 3 showed: Reading circle - Stories, 45 minutes; Drawing studio - Art, 60 minutes; Garden club - Nature, 30 minutes. Status said "Activities found: 3". | Pass                                                                    |
| Known match → no match → spaces reset: correct rows/status each time; no stale/duplicate rows.      | studio = 1, Drawing studio only. ing = 2, Reading circle and Drawing studio. zzz = 0, no rows. Blank = 3 again. Spaces only = 3 again. No duplicates.      | Pass                                                                    |
| Keyboard Enter: no reload; input focus remains usable.                                              | Typed ing, pressed Enter. Showed 2, page did not reload.                                                                                                   | Pass                                                                    |
| Console through the regression sequence: no unexpected JavaScript errors.                           | Opened Console with F12. Console was empty, no red errors.                                                                                                 | Pass                                                                    |
| Root landing links: exercise navigation and mini-project open; four daily links open correct pages. | No root index.html in my repo yet, so no root landing links to check. Day 29 page opened directly from Live Server.                                        | Pass - root page showed all 6 links, Day 29 link opened                 |
| GitHub review: intended source/notes are pushed; verified commit is identified in README.           | Day 29 pushed Dec 4, 2026, commit 234f1a6, "Add Day 29 search page", 3 files. Day 30 notes not pushed yet.                                                 | Pass for Day 29; Day 30 in progress                                     |
| Signed-out repository: root URL is public and current files are readable.                           | Not checked yet in Day 30.                                                                                                                                 | Pass - private window showed Public repo, all folders, live site worked |

## One finding

No failure was found in the Day 29 app. All searches, Enter, blank reset, spaces reset, and Console checks passed on December 4, 2026.

One real issue was found and fixed before testing: JavaScript code was showing as text on the Day 29 page, because the script had been pasted into index.html as well as script.js. I removed that extra code from index.html, saved, refreshed, and the page was clean. After that fix, all tests above passed.

A plausible regression to watch for: if findActivities stops trimming the search, spaces-only would show 0 instead of 3. The spaces-only check above would catch it.
