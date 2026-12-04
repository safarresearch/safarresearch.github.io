/*
 * SAFAR content engine
 * --------------------
 * Reads the Markdown (.md) and plain-text (.txt) files in /content and turns
 * them into published pieces for the "Interviews & Essays" section.
 *
 * The same file runs in two places:
 *   1. In the browser (loaded by index.html) — to render an article's text.
 *   2. In Node (scripts/build-content-index.js, run by GitHub Actions) — to
 *      build data/content-index.json, the list of everything published.
 *
 * Nothing in here needs to be edited to publish a piece. See PUBLISHING.md.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SafarContent = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* Folders inside /content and the category each one publishes to. */
  var CATEGORIES = {
    essays: { key: 'essay', label: 'Essay' },
    interviews: { key: 'interview', label: 'Interview' }
  };
  var EXTENSIONS = ['.md', '.markdown', '.txt'];
  var INDEX_URL = 'data/content-index.json';
  var KNOWN_KEYS = ['title', 'author', 'authors', 'date', 'category', 'description', 'summary', 'place', 'location', 'tags', 'genre', 'type', 'image', 'draft'];

  /* ---------- small helpers ---------- */

  function normalise(text) {
    return String(text == null ? '' : text).replace(/^﻿/, '').replace(/\r\n?/g, '\n');
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function slugify(s) {
    return String(s || '')
      .normalize('NFKD').replace(/[̀-ͯ]/g, '')
      .toLowerCase().replace(/&/g, ' and ').replace(/['’]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80).replace(/-+$/, '');
  }

  function hash(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* Accepts 2026-12-05, 2026/12/05, 5 December 2026, December 5, 2026 … → "2026-12-05" or "". */
  function normaliseDate(value) {
    if (value == null || value === '') return '';
    if (value instanceof Date && !isNaN(value)) return value.getFullYear() + '-' + pad(value.getMonth() + 1) + '-' + pad(value.getDate());
    var s = String(value).trim();
    var m = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/);
    if (m) return m[1] + '-' + pad(+m[2]) + '-' + pad(+m[3]);
    m = s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/); // 05/12/2026 → day/month/year
    if (m) return m[3] + '-' + pad(+m[2]) + '-' + pad(+m[1]);
    var d = new Date(s.replace(/(\d+)(st|nd|rd|th)\b/i, '$1'));
    if (!isNaN(d)) return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    return '';
  }

  /* ---------- front matter ---------- */

  function unquote(v) {
    v = v.trim();
    if (v.length >= 2 && ((v[0] === '"' && v[v.length - 1] === '"') || (v[0] === "'" && v[v.length - 1] === "'"))) {
      var inner = v.slice(1, -1);
      return v[0] === '"' ? inner.replace(/\\"/g, '"').replace(/\\n/g, '\n') : inner.replace(/''/g, "'");
    }
    return v;
  }

  function parseValue(v) {
    v = v.trim();
    if (/^\[.*\]$/.test(v)) {
      return v.slice(1, -1).split(',').map(unquote).map(function (x) { return x.trim(); }).filter(Boolean);
    }
    var u = unquote(v);
    if (u === v) {
      if (/^(true|yes)$/i.test(v)) return true;
      if (/^(false|no)$/i.test(v)) return false;
    }
    return u;
  }

  /* Reads a simple YAML block: key: value, quoted strings, [a, b] lists and "- item" lists. */
  function parseYaml(block) {
    var data = {};
    var lines = block.split('\n');
    var lastKey = null;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (!line.trim() || /^\s*#/.test(line)) continue;
      var item = line.match(/^\s*-\s+(.*)$/);
      if (item && lastKey) {
        if (!Array.isArray(data[lastKey])) data[lastKey] = data[lastKey] ? [data[lastKey]] : [];
        data[lastKey].push(unquote(item[1]));
        continue;
      }
      var kv = line.match(/^\s*([A-Za-z][\w -]*?)\s*:\s?(.*)$/);
      if (kv) {
        lastKey = kv[1].trim().toLowerCase().replace(/\s+/g, '_');
        var raw = kv[2];
        if (raw.trim() === '|' || raw.trim() === '>') { // multi-line text
          var buf = [];
          while (i + 1 < lines.length && (/^\s+/.test(lines[i + 1]) || !lines[i + 1].trim())) buf.push(lines[++i].trim());
          data[lastKey] = buf.join(raw.trim() === '|' ? '\n' : ' ').trim();
        } else {
          data[lastKey] = raw.trim() === '' ? '' : parseValue(raw);
        }
      } else if (lastKey && typeof data[lastKey] === 'string' && /^\s+\S/.test(line)) {
        data[lastKey] = (data[lastKey] + ' ' + line.trim()).trim(); // wrapped long value
      }
    }
    return data;
  }

  /* Splits "---\nkey: value\n---\nbody" into { data, body }. */
  function splitFrontMatter(text) {
    text = normalise(text);
    var m = text.match(/^\s*---[ \t]*\n([\s\S]*?)\n(?:---|\.\.\.)[ \t]*(?:\n|$)/);
    if (!m) return { data: {}, body: text, hadFrontMatter: false };
    return { data: parseYaml(m[1]), body: text.slice(m[0].length), hadFrontMatter: true };
  }

  /* For .txt files without front matter: "Title: …" style lines at the very top. */
  function splitTextHeader(text) {
    var lines = text.split('\n');
    var data = {};
    var i = 0;
    while (i < lines.length && !lines[i].trim()) i++;
    var start = i;
    for (; i < lines.length; i++) {
      var kv = lines[i].match(/^\s*([A-Za-z]+)\s*:\s*(.+)$/);
      if (!kv || KNOWN_KEYS.indexOf(kv[1].toLowerCase()) < 0) break;
      data[kv[1].toLowerCase()] = parseValue(kv[2]);
    }
    if (i === start) return { data: {}, body: text };
    return { data: data, body: lines.slice(i).join('\n') };
  }

  /* ---------- inline Markdown ---------- */

  function safeUrl(url, baseDir) {
    url = String(url || '').trim().replace(/^<|>$/g, '');
    if (/^(javascript|vbscript|data):/i.test(url)) return '#';
    if (/^([a-z][a-z0-9+.-]*:|\/\/|#|\/)/i.test(url)) return url;
    if (!baseDir) return url;
    if (/^(content|uploads|assets)\//i.test(url)) return url; // already a path from the top of the site
    if (/^images\//i.test(url) && /^content\//.test(baseDir)) return 'content/' + url; // the shared content/images folder
    var parts = (baseDir.replace(/\/?$/, '/') + url).split('/');
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] === '..') out.pop();
      else if (parts[i] !== '.') out.push(parts[i]);
    }
    return out.join('/');
  }

  function inline(text, baseDir) {
    var stash = [];
    var keep = function (html) { stash.push(html); return '\u0000' + (stash.length - 1) + '\u0000'; };

    // code spans and backslash escapes first, so nothing inside them is touched
    text = text.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, function (_, t, code) { return keep('<code>' + escapeHtml(code.trim()) + '</code>'); });
    text = text.replace(/\\([\\`*_{}\[\]()#+\-.!>~|])/g, function (_, c) { return keep(escapeHtml(c)); });

    // images and links (before escaping, so URLs stay intact)
    text = text.replace(/!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"([^"]*)")?\s*\)/g, function (_, alt, src, title) {
      return keep('<img src="' + escapeHtml(safeUrl(src, baseDir)) + '" alt="' + escapeHtml(alt) + '"' + (title ? ' title="' + escapeHtml(title) + '"' : '') + ' loading="lazy">');
    });
    text = text.replace(/\[([^\]]+)\]\(\s*<?([^)\s>]+)>?(?:\s+"([^"]*)")?\s*\)/g, function (_, label, href, title) {
      var url = safeUrl(href, baseDir);
      var ext = /^https?:\/\//i.test(url);
      return keep('<a href="' + escapeHtml(url) + '"' + (title ? ' title="' + escapeHtml(title) + '"' : '') + (ext ? ' target="_blank" rel="noopener"' : '') + '>') + label + keep('</a>');
    });
    text = text.replace(/<((?:https?:\/\/|mailto:)[^>\s]+)>/g, function (_, url) {
      return keep('<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' + escapeHtml(url.replace(/^mailto:/, '')) + '</a>');
    });
    text = text.replace(/(^|[\s(])(https?:\/\/[^\s<]+[^\s<.,:;"')\]])/g, function (_, pre, url) {
      return pre + keep('<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' + escapeHtml(url) + '</a>');
    });

    text = escapeHtml(text);

    text = text
      .replace(/(\*\*|__)(?=\S)([\s\S]*?\S)\1/g, '<strong>$2</strong>')
      .replace(/(^|[^\w*])\*(?=\S)([\s\S]*?\S)\*(?!\*)/g, '$1<em>$2</em>')
      .replace(/(^|[^\w])_(?=\S)([\s\S]*?\S)_(?!\w)/g, '$1<em>$2</em>')
      .replace(/~~(?=\S)([\s\S]*?\S)~~/g, '<del>$1</del>')
      .replace(/( {2,}|\\)\n/g, '<br>\n');

    return text.replace(/\u0000(\d+)\u0000/g, function (_, n) { return stash[+n]; }).replace(/\u0000(\d+)\u0000/g, function (_, n) { return stash[+n]; });
  }

  /* ---------- block Markdown ---------- */

  var RE = {
    fence: /^\s*(```|~~~)\s*([\w-]*)\s*$/,
    heading: /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/,
    hr: /^\s{0,3}([-*_])(\s*\1){2,}\s*$/,
    quote: /^\s{0,3}>\s?(.*)$/,
    ul: /^(\s*)[-*+]\s+(.*)$/,
    ol: /^(\s*)(\d{1,9})[.)]\s+(.*)$/,
    setext: /^\s{0,3}(=+|-+)\s*$/,
    image: /^\s*!\[[^\]]*\]\([^)]*\)\s*$/
  };

  function renderMarkdown(src, opts) {
    opts = opts || {};
    var base = opts.baseDir || '';
    var lines = normalise(src).split('\n');
    var html = [];
    var i = 0;

    function headingTag(level) { return 'h' + Math.min(4, Math.max(2, level)); } // the page title is the h1, so # and ## are section headings

    function isBlockStart(line) {
      return RE.fence.test(line) || RE.heading.test(line) || RE.hr.test(line) || RE.quote.test(line) || RE.ul.test(line) || RE.ol.test(line);
    }

    while (i < lines.length) {
      var line = lines[i];
      var m;

      if (!line.trim()) { i++; continue; }

      if ((m = line.match(RE.fence))) {
        var code = [];
        i++;
        while (i < lines.length && !new RegExp('^\\s*' + m[1] + '\\s*$').test(lines[i])) code.push(lines[i++]);
        i++;
        html.push('<pre><code>' + escapeHtml(code.join('\n')) + '</code></pre>');
        continue;
      }

      if ((m = line.match(RE.heading))) {
        var tag = headingTag(m[1].length);
        html.push('<' + tag + '>' + inline(m[2], base) + '</' + tag + '>');
        i++;
        continue;
      }

      if (RE.hr.test(line)) { html.push('<hr>'); i++; continue; }

      if (RE.quote.test(line)) {
        var q = [];
        while (i < lines.length && lines[i].trim() && (m = lines[i].match(RE.quote) || [null, lines[i]])) { q.push(m[1]); i++; }
        html.push('<blockquote>' + renderMarkdown(q.join('\n'), opts) + '</blockquote>');
        continue;
      }

      if (RE.ul.test(line) || RE.ol.test(line)) {
        var ordered = !RE.ul.test(line);
        var startNo = ordered ? +line.match(RE.ol)[2] : 1;
        var items = [];
        var cur = null;
        while (i < lines.length) {
          var l = lines[i];
          var um = l.match(RE.ul), om = l.match(RE.ol);
          var hit = ordered ? om : um;
          if (hit && hit[1].length < 2) { cur = [ordered ? om[3] : um[2]]; items.push(cur); i++; continue; }
          if (!l.trim()) {
            // a blank line ends the list unless the next line is still part of it
            var next = lines[i + 1] || '';
            if ((ordered ? RE.ol : RE.ul).test(next) || /^\s{2,}\S/.test(next)) { if (cur) cur.push(''); i++; continue; }
            break;
          }
          if (cur && (/^\s+/.test(l) || !isBlockStart(l))) { cur.push(l.replace(/^\s{1,4}/, '')); i++; continue; }
          break;
        }
        var tagL = ordered ? 'ol' : 'ul';
        html.push('<' + tagL + (ordered && startNo !== 1 ? ' start="' + startNo + '"' : '') + '>' + items.map(function (it) {
          var body = it.join('\n');
          var simple = it.indexOf('') < 0 && !/^\s*([-*+]|\d+[.)])\s/m.test(it.slice(1).join('\n'));
          return '<li>' + (simple ? inline(body, base) : renderMarkdown(body, opts)) + '</li>';
        }).join('') + '</' + tagL + '>');
        continue;
      }

      // a picture on its own line becomes a captioned figure
      if (RE.image.test(line) && (!lines[i + 1] || !lines[i + 1].trim())) {
        var im = line.match(/!\[([^\]]*)\]/);
        html.push('<figure>' + inline(line.trim(), base) + (im && im[1] ? '<figcaption>' + escapeHtml(im[1]) + '</figcaption>' : '') + '</figure>');
        i++;
        continue;
      }

      // paragraph (or a setext heading: text underlined with === or ---)
      var para = [line];
      i++;
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i]) && !RE.setext.test(lines[i])) para.push(lines[i++]);
      if (i < lines.length && RE.setext.test(lines[i]) && lines[i].trim()) {
        var st = headingTag(lines[i].trim()[0] === '=' ? 1 : 2);
        html.push('<' + st + '>' + inline(para.join(' '), base) + '</' + st + '>');
        i++;
        continue;
      }
      html.push('<p>' + inline(para.join('\n'), base) + '</p>');
    }
    return html.join('\n');
  }

  /* Plain text: blank lines separate paragraphs, single line breaks are kept, web addresses become links. */
  function renderText(src) {
    return normalise(src).split(/\n\s*\n/).map(function (p) { return p.replace(/^\n+|\s+$/g, ''); }).filter(function (p) { return p.trim(); }).map(function (p) {
      var stash = [];
      var t = p.replace(/(^|[\s(])(https?:\/\/[^\s<]+[^\s<.,:;"')\]])/g, function (_, pre, url) {
        stash.push('<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' + escapeHtml(url) + '</a>');
        return pre + '\u0000' + (stash.length - 1) + '\u0000';
      });
      t = escapeHtml(t).replace(/\n/g, '<br>\n').replace(/\u0000(\d+)\u0000/g, function (_, n) { return stash[+n]; });
      return '<p>' + t + '</p>';
    }).join('\n');
  }

  /* Markdown → plain text (for summaries and word counts). */
  function toPlain(md) {
    return normalise(md)
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+[.)])\s+/gm, '')
      .replace(/[*~`]+|(^|\W)_+|_+(?=\W|$)/g, '$1')
      .replace(/[ \t]+/g, ' ')
      .trim();
  }

  function excerpt(text, max) {
    max = max || 220;
    var paras = text.split(/\n\s*\n/).map(function (p) { return p.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
    var first = paras[0] || '';
    if (first.length <= max) return first;
    var cut = first.slice(0, max);
    return cut.slice(0, Math.max(cut.lastIndexOf(' '), max * 0.6)).replace(/[\s,;:.–—-]+$/, '') + '…';
  }

  /* ---------- one file → one published piece ---------- */

  function fileParts(path) {
    var clean = String(path).replace(/\\/g, '/');
    var name = clean.split('/').pop();
    var dot = name.lastIndexOf('.');
    var ext = dot > 0 ? name.slice(dot).toLowerCase() : '';
    var stem = dot > 0 ? name.slice(0, dot) : name;
    var dm = stem.match(/^(\d{4}-\d{1,2}-\d{1,2})[-_ ]+(.*)$/);
    return {
      path: clean,
      dir: clean.slice(0, clean.length - name.length),
      name: name,
      ext: ext,
      folder: (clean.split('/').slice(-2, -1)[0] || '').toLowerCase(),
      stem: dm ? dm[2] : stem,
      fileDate: dm ? normaliseDate(dm[1]) : ''
    };
  }

  function titleFromName(stem) {
    var t = stem.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
    return t ? t.charAt(0).toUpperCase() + t.slice(1) : 'Untitled';
  }

  function asList(v) {
    if (v == null || v === '') return [];
    if (!Array.isArray(v)) v = String(v).split(',');
    return v.map(function (x) { return String(x).trim().replace(/^#/, '').toLowerCase(); }).filter(Boolean);
  }

  function str(v) { return v == null || v === true || v === false ? '' : (Array.isArray(v) ? v.join(', ') : String(v)).trim(); }

  /*
   * Parses one content file.
   *   path      – e.g. "content/essays/my-essay.md"
   *   text      – the file's contents
   *   fallback  – { date } used when the file has no date (the build uses the date the file was first committed)
   * Returns { meta, body, format, warnings }.
   */
  function parseFile(path, text, fallback) {
    fallback = fallback || {};
    var f = fileParts(path);
    var isText = f.ext === '.txt';
    var warnings = [];

    var split = splitFrontMatter(text);
    var data = split.data;
    var body = split.body;
    if (isText && !split.hadFrontMatter) {
      var th = splitTextHeader(body);
      data = th.data;
      body = th.body;
    }

    var title = str(data.title);
    if (!title) {
      var lines = body.split('\n');
      var k = 0;
      while (k < lines.length && !lines[k].trim()) k++;
      var first = (lines[k] || '').trim();
      var hm = !isText && first.match(RE.heading);
      if (hm && hm[1].length === 1) { // "# Title" at the top of a Markdown file
        title = hm[2];
        body = lines.slice(k + 1).join('\n');
      } else if (isText && first && first.length <= 140 && !(lines[k + 1] || '').trim()) { // short first line followed by a blank line
        title = first;
        body = lines.slice(k + 1).join('\n');
      } else {
        title = titleFromName(f.stem);
        warnings.push('no title given — used the file name');
      }
    }

    var cat = CATEGORIES[f.folder];
    var declared = str(data.category).toLowerCase().replace(/s$/, '');
    if (cat && declared && declared !== cat.key) warnings.push('category "' + data.category + '" ignored — the file is in the ' + f.folder + ' folder, so it is published as ' + cat.label.toLowerCase());

    var date = normaliseDate(data.date);
    if (data.date && !date) warnings.push('could not read the date "' + data.date + '"');
    if (!date) date = f.fileDate || normaliseDate(fallback.date) || normaliseDate(new Date());

    var plain = isText ? normalise(body).trim() : toPlain(body);
    var words = plain ? plain.split(/\s+/).length : 0;
    var firstPara = isText ? plain : toPlain(normalise(body).split(/\n\s*\n/).filter(function (b) {
      return b.trim() && !RE.heading.test(b.trim()) && !RE.hr.test(b.trim()) && !RE.image.test(b.trim()) && !RE.fence.test(b.split('\n')[0]);
    })[0] || '');
    var description = str(data.description) || str(data.summary) || excerpt(firstPara);

    var image = str(data.image);
    if (image) image = safeUrl(image, f.dir);

    return {
      meta: {
        id: slugify(str(data.slug) || f.stem) || slugify(title) || ((cat ? cat.key : 'piece') + '-' + hash(f.path)),
        category: cat ? cat.key : (declared || 'essay'),
        genre: str(data.genre) || str(data.type) || (cat ? cat.label : 'Essay'),
        title: title,
        author: str(data.author) || str(data.authors),
        date: date,
        description: description,
        place: str(data.place) || str(data.location),
        tags: asList(data.tags),
        image: image,
        draft: data.draft === true,
        words: words,
        minutes: Math.max(1, Math.round(words / 220)),
        file: f.path,
        format: isText ? 'text' : 'markdown'
      },
      body: body,
      warnings: warnings
    };
  }

  function renderBody(parsed) {
    var dir = fileParts(parsed.meta.file).dir;
    return parsed.meta.format === 'text' ? renderText(parsed.body) : renderMarkdown(parsed.body, { baseDir: dir });
  }

  /* ---------- browser helpers ---------- */

  function encodePath(p) { return p.split('/').map(encodeURIComponent).join('/'); }

  function fetchText(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' → HTTP ' + r.status);
      return r.text();
    });
  }

  /* Loads the list of published pieces. */
  function loadIndex(url) {
    return fetchText(url || INDEX_URL).then(function (t) {
      var j = JSON.parse(t);
      return (j.items || []).filter(function (x) { return !x.draft; });
    });
  }

  /* Loads one piece and returns its article HTML. Uses the live file, so text edits show as soon as GitHub Pages updates. */
  function loadArticle(item) {
    return fetchText(encodePath(item.file)).then(function (t) {
      var parsed = parseFile(item.file, t, { date: item.date });
      return { html: renderBody(parsed), meta: parsed.meta };
    });
  }

  return {
    CATEGORIES: CATEGORIES,
    EXTENSIONS: EXTENSIONS,
    INDEX_URL: INDEX_URL,
    slugify: slugify,
    normaliseDate: normaliseDate,
    splitFrontMatter: splitFrontMatter,
    parseFile: parseFile,
    renderBody: renderBody,
    renderMarkdown: renderMarkdown,
    renderText: renderText,
    loadIndex: loadIndex,
    loadArticle: loadArticle
  };
});
