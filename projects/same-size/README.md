# Same Size · App and software development

[Try it live](https://winterlabs.srv1165436.hstgr.cloud/same-size/) · [Watch the 43-second demo](https://winterlabs.srv1165436.hstgr.cloud/same-size/watch.html) · [Source and tests](https://github.com/ayushozha/winter-labs-2026/tree/main/projects/same-size)

## The idea

What would convince a learner that one half plus one third cannot be two fifths? Try drawing it. Two fifths stops short of the half you already had. That moment inspired a five-lesson fraction lab for learners moving from counting whole numbers to adding fractions.

## A lesson to try

Pick **2/5** in lesson one. Test the guess. The app points out the contradiction and lets you change the marks on two equal-length strips. Try four, five, then six pieces. The colored lengths stay fixed. When both edges line up with the marks, join the pieces. Three blue sixths and two red sixths make five sixths. Choose the explanation that accounts for their widths.

Try twelve pieces on a second run. Ten twelfths reaches the same point. A teacher can use the notes and the downloaded CSV to discuss the first prediction, how many settings the learner tried and which sums took several explanations.

## The tricky part

Restricting the slider to one expected denominator would punish a valid explanation. The model checks both counts for integrality at every setting from 2 to 24. The exact same numbers drive the strips and decide when to allow joining. Words and counts accompany color. The keys A, B and C select options, and the range accepts arrow keys.

## Evidence and limits

Automated tests check all 115 combinations. The browser test completes five lessons, retries an explanation, reloads saved progress and reads the CSV on a desktop and a phone-sized screen. Progress is local to one browser, with a reset for shared devices. The activities cover sums below one. The five examples have no classroom efficacy data yet. Next I would ask a teacher to observe which explanations students offer aloud and add another whole for sums above one.

## How the project was made

At Ayush Ojha’s request, OpenAI Codex developed the concept, wrote the application, tests, submission and demo, and ran the checks. OpenAI ImageGen supplied a visual reference. The interface uses HTML, CSS, JavaScript and original SVG details with locally served Outfit and Caveat under their included licenses. The film uses Motion Studio, actual app captures and synthetic narration from OpenAI Sound. Winter Labs provides shared testing, camera and deployment tools. No model runs in the learner’s browser.

## Reproduce it

From the repository root, run npm test and npm run build. Serve dist on localhost and open /same-size/. To run the local Chromium flow after installing the test dependencies, use python test/flows.py same-size. The browser stores only lesson choices and counts. Restart clears those local records.
