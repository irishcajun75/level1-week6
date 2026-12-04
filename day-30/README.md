# Day 30: Regression and repository review

**Class:** Friday, December 4, 2026.

**Value:** Up to 1 point within Assignment 1's 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST.

Today's source under review is Day 29, the search page in day-29/. Do not create another app in Day 30. Day 30 has only this README and TESTS.md.

## Your review notes

- Browser/date and exact Day 29 file or preview path: Brave, Live Server, December 4, 2026, day-29/index.html at 127.0.0.1:5500/day-29/
- Regression sequence and actual result summary: Initial page showed all 3 activities, "Activities found: 3". studio = 1, ing = 2, zzz = 0, blank = 3, spaces only = 3. Enter with ing = 2, no reload. Console was empty, no red errors. No duplicates.
- Actual failure/repair/retest, OR plausible regression with a specific detecting test: One real issue was found and fixed before testing: JavaScript code was showing as text on the Day 29 page, because the script had been pasted into index.html as well as script.js. I removed that extra code from index.html, saved, refreshed, and the page was clean. After that fix, all tests passed. A plausible regression: if findActivities stops trimming the search, spaces-only would show 0 instead of 3. The spaces-only check would catch it.
- Root and exercise navigation checks: No root index.html in my repo yet, so no root landing links to check. Day 29 page opened directly from Live Server.
- Pages branch/folder selected: main and / (root), verified Dec 4, 2026. Site is live at irishcajun75.github.io/level1-week6/
- Commands or GitHub UI used to inspect/commit/push: Git Bash, git status, git add day-30/, git commit, git push.
- Remote source commit hash/URL actually verified: Day 29 commit 234f1a6, https://github.com/irishcajun75/level1-week6
- What confirms the GitHub files match your intended saved work? git status showed only day-30/ as untracked before adding, and the push showed main -> main with the new commit.
- Signed-out public repository check: Pass — private Brave window showed Public repo, all folders, commit 8986d07.
- Remaining issue/next step, or "no known remaining issue": Make a root index.html with links to the exercises and mini-project, verify Pages settings, and do a signed-out public check. Root index.html made, Pages verified, signed-out check passed. Next step: submit the root repository URL to Moodle Assignment 1.

## Ready for review

- [x] Existing Day 29 app has been retested and findings recorded honestly.
- [x] No duplicate Day 30 HTML/JavaScript app was made.
- [x] Root navigation and public/current repository checks are documented.
- [x] TESTS.md is complete and the notes are visibly pushed.
