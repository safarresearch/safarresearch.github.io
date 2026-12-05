# SAFAR Research Hub

Live at **https://safarresearch.github.io/research-hub/** — team members sign in with Google.
The website version stores its data in the team's Firebase project; see [SETUP.md](SETUP.md) to connect it (one-time).
The same page also runs inside Claude as an artifact, with Claude's own storage. The two keep separate data.


This folder is a **backup of the source code** of the SAFAR Research Hub, the team's private workspace:
projects and progress, tasks, teams, chat, brainstorms, the shared library (Zotero import and PDFs), documents and outputs.

**The hub itself runs inside Claude, not on this website:**
<https://claude.ai/artifact/Y7CC6b7D6KPBk3LL7Upvtg>

Its chat, uploaded PDFs and shared data are stored by Claude and only work at that link,
for team members who have been given access from the hub's Share menu.
If you open `research-hub/index.html` on GitHub Pages it will load, but it will say that shared data is not available — that is expected.
None of the team's data (messages, tasks, files) is kept in this repository; only the page's code.

To change the hub, edit it in Claude and copy the new `index.html` back here, so this backup stays current.

## Icon

`icon/` holds the hub's seal and app icon: an open book with a road running from its spine to a rising sun (*safar*, a journey), in SAFAR ink and labour red.

- `safar-hub-seal.svg` / `-1024.png`: the round seal with "SAFAR · Research Hub", for the welcome screen, slides and print.
- `safar-hub-icon.svg`, `safar-hub-icon-rounded.svg` and the PNG sizes (1024, 512, 192, 180, 64): the app icon without lettering, for phone home screens, favicons and profile pictures.
