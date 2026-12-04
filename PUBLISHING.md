# Publishing interviews and essays

This guide explains how to put a new interview or essay on the
[Interviews & Essays](https://safarresearch.github.io/#/essays) page of the SAFAR website.
You do not need to know any programming. **Each piece is one file. Adding the file publishes it.**

---

## In short

1. Go to the repository on GitHub: <https://github.com/safarresearch/safarresearch.github.io>
2. Open the **`content`** folder, then **`essays`** or **`interviews`**.
3. Click **Add file → Create new file** (to type or paste) or **Add file → Upload files** (to upload a file from your computer).
4. Give the file a name ending in **`.md`** or **`.txt`**, and add the text.
5. Click **Commit changes** (twice: once on the page, once in the box that appears).

About **two minutes** later the piece appears on the website, newest first.

---

## Where to put each piece

| What you are publishing | Folder |
|---|---|
| An essay, a reflection, field notes, an opinion piece | `content/essays` |
| An interview or a conversation | `content/interviews` |
| Photographs used in a piece | `content/images` |

The folder decides where the piece is listed: the **Interviews** or **Essays** tab of the Interviews & Essays page.

### Naming the file

- Use lower-case words joined by hyphens, for example `water-diaries-tiljala.md`.
- The file name becomes the piece's web address: `water-diaries-tiljala.md` is published at
  `https://safarresearch.github.io/#/post/water-diaries-tiljala`.
- Avoid renaming a file after it is published, because its web address will change and old links will stop working.
- Files whose names begin with an underscore (`_`) are **not** published. Use this for drafts, for example `_draft-heatwave-essay.md`.

---

## Step by step on GitHub

### Writing a new piece directly on GitHub

1. Open <https://github.com/safarresearch/safarresearch.github.io/tree/main/content/essays>
   (or `…/content/interviews` for an interview).
2. Click **Add file** (top right) → **Create new file**.
3. In the name box, type the file name, for example `the-right-to-rest.md`.
4. Paste the text in the large box (see the formats below). The easiest way is to open
   [`_template.md`](content/essays/_template.md) in the same folder, copy it, and replace the example text.
5. Click the green **Commit changes…** button, then **Commit changes** again in the box that opens.

### Uploading a file from your computer

1. Open the `essays` or `interviews` folder on GitHub.
2. Click **Add file → Upload files**, then drag your `.md` or `.txt` file onto the page.
3. Click **Commit changes**.

> **Tip:** Word documents (`.docx`) and PDFs are not read. In Word, use **File → Save As → Plain Text (.txt)** and upload that file instead.
> When asked about the encoding, choose **Unicode (UTF-8)** so that Bengali, Hindi and curly quotes come out correctly.

---

## Format 1: Markdown files (`.md`) — recommended

A Markdown file has two parts: a short **information block** at the top between two lines of three hyphens (`---`), and then the text.

```markdown
---
title: "The right to rest"
author: "Rina Das"
date: "2026-12-05"
category: "essay"
description: "Why delivery riders are asking for shaded rest points across the city."
place: "Kolkata"
tags: [informal work, climate justice]
---

The text of the essay starts here. Leave an empty line between paragraphs.

## A section heading

More text.
```

### The information block

| Line | Needed? | What it does |
|---|---|---|
| `title` | Recommended | The headline. If you leave it out, the first `# Heading` in the text is used, or else the file name. |
| `author` | Recommended | Shown under the title and on the list. Several people: `author: "Rina Das and Arun Kumar"`. |
| `date` | Recommended | The publication date, written as **year-month-day**: `"2026-12-05"`. Pieces are listed newest first by this date. If you leave it out, the date the file was first added to GitHub is used. |
| `description` | Recommended | One or two sentences shown on the list and at the top of the article. If you leave it out, the first paragraph is used. |
| `category` | Optional | `essay` or `interview`. The folder already decides this, so you can leave it out. |
| `genre` | Optional | Changes the small red label above the title, for example `genre: "Field notes"` or `genre: "Conversation"`. Without it the label is "Essay" or "Interview". |
| `place` | Optional | Where the piece is set, for example `"Tiljala"`. |
| `tags` | Optional | Topics, in square brackets and separated by commas: `[water, gender]`. Each tag links to a page listing everything with that tag. The site already uses: participatory methods, climate justice, water, urban livelihoods, informal work, gender, youth, digital futures, memory and archives. |
| `image` | Optional | A photograph for the top of the article and the list: `image: "images/rest-point.jpg"` (see *Photographs* below). |
| `draft` | Optional | `draft: true` keeps the file on GitHub without publishing it. Delete the line (or write `false`) to publish. |

Put text values inside double quotes `"…"`, especially if they contain a colon (`:`).

### Formatting the text

| To get | Type |
|---|---|
| A new paragraph | Leave an empty line |
| A section heading | `## Heading` on its own line |
| A smaller heading | `### Smaller heading` |
| **Bold** | `**bold**` |
| *Italics* | `*italics*` |
| A link | `[the words to click](https://example.org)` |
| A quotation, set apart | Start the line with `> ` |
| A bulleted list | Start each line with `- ` |
| A numbered list | Start each line with `1. `, `2. `, … |
| A dividing line | `---` on its own line (after the information block) |
| A photo with a caption | `![The caption](images/photo.jpg)` on its own line |

**Interviews:** a clear way to set out questions and answers is to put each speaker's name in bold:

```markdown
**SAFAR:** When does the water come?

**Rina:** At four in the morning, if it comes at all.
```

GitHub shows a **Preview** tab while you edit a `.md` file; what you see there is close to how it will look on the website.

---

## Format 2: plain text files (`.txt`)

Plain text is fine if you don't want to use Markdown. The website works out the details for you:

- **Title:** the first line, if it is short and followed by an empty line. Otherwise the file name is used (`the-right-to-rest.txt` → "The right to rest").
- **Paragraphs:** separated by an empty line. Single line breaks are kept as they are.
- **Links:** web addresses such as `https://example.org` become clickable.
- **Date:** the date the file was added to GitHub. To choose a date, start the file name with it: `2026-12-05-the-right-to-rest.txt`.
- **Description:** the first paragraph.

You can also give the details at the very top of a `.txt` file, one per line, followed by an empty line:

```text
Title: The right to rest
Author: Rina Das
Date: 2026-12-05
Place: Kolkata
Tags: informal work, climate justice
Description: Why delivery riders are asking for shaded rest points across the city.

The text starts here.
```

(The information block with `---` lines described for Markdown also works in `.txt` files.)

---

## Photographs

1. Upload the photo to the **`content/images`** folder (**Add file → Upload files**). Use `.jpg`, `.png` or `.webp`, ideally under 1 MB, and a simple name such as `rest-point.jpg`.
2. To show it as the large photo at the top of the article (and on the list), add to the information block:
   `image: "images/rest-point.jpg"`
3. To show it inside the text, put this on its own line where it should appear:
   `![Riders waiting in the shade, Sector V](images/rest-point.jpg)`
   The words in square brackets appear as the caption and are read aloud by screen readers.

Without a photo, the article shows the usual grey placeholder.

---

## Editing or removing a piece

- **To edit:** open the file on GitHub, click the **pencil icon** (top right of the file), make your changes and click **Commit changes**. The website updates within a couple of minutes.
- **To remove:** open the file, click the **⋯** menu (top right) → **Delete file**, then **Commit changes**. The piece disappears from the website.
- **To unpublish but keep it:** add `draft: true` to the information block, or rename the file to begin with `_`.

---

## How the website updates

You don't need to do anything after committing, but this is what happens:

1. When a file in `content/` changes, an automatic task on GitHub (**Update content index**, under the repository's **Actions** tab) reads every file in `content/essays` and `content/interviews`.
2. It writes the list of published pieces to `data/content-index.json` and saves it to the repository. **Never edit that file by hand**: it is rewritten every time.
3. GitHub Pages republishes the website, as it does for any change.
4. On the website, the Interviews & Essays page and the home page read that list (newest first), and each article page reads its text straight from your file.

Usually the whole process takes one to three minutes. If you don't see the change, wait a minute and refresh the page (on a phone, close and reopen the tab).

### Checking that it worked

Open the **Actions** tab of the repository. The latest **Update content index** run should have a green tick ✓.
Click it to see a summary listing every published piece, plus notes about anything it had to guess (for example "no title given — used the file name").

A red ✗ means the task failed. Nothing already on the website is lost; the list just wasn't updated. Opening the run shows why. You can re-run it from the same page with **Re-run jobs**, or from **Actions → Update content index → Run workflow**.

---

## Limitations

- Only **`.md`**, **`.markdown`** and **`.txt`** files are published. Word, PDF and Google Docs files are not read.
- Files must sit directly inside `content/essays` or `content/interviews`. Files in sub-folders are not published.
- Tables, footnotes and embedded videos are not supported in the text. For a video, link to it instead.
- HTML code inside a piece is shown as text, not run.
- Two files with the same name in the essays and interviews folders would share a web address. The second one gets `-2` added to its address, and a note appears in the Actions summary.
- New pieces need the automatic task to run before they are listed (one to three minutes). Text edits to an existing piece show as soon as GitHub Pages has republished.
- Changes must be made on the **main** branch (the default when you edit on GitHub).

---

## For developers

- `scripts/safar-content.js`: the parser and Markdown renderer. It is shared by the browser and the build script.
- `scripts/build-content-index.js`: builds `data/content-index.json`. Run it with `node scripts/build-content-index.js` (no dependencies to install).
- `.github/workflows/content-index.yml`: runs the build on every push to `main` that touches `content/` and commits the result.
- `index.html`: loads the index at start-up (`setEssays`) and renders each article from its source file (`loadBody`).
