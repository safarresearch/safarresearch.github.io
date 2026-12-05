// SAFAR Research Hub — Firebase connection for the public website.
// Inside Claude the hub uses Claude's own storage and this file is never loaded.
// On safarresearch.github.io/research-hub/ this file gives the page the same
// three services it expects (db, user, assets), backed by Firebase:
//   db     -> Cloud Firestore
//   user   -> Firebase Authentication (Google sign-in) + a "members" list
//   assets -> Cloud Storage for Firebase (PDF and file uploads; optional)
// Only Google accounts whose email is listed in Firestore under /allow/{email}
// can read or write anything (see firestore.rules and storage.rules).

const V = '10.14.1';
const cfg = window.SAFAR_FIREBASE || {};
const $ = s => document.querySelector(s);
const gst = () => $('#gst');

function say(msg, err) {
  const st = gst(); if (!st) return;
  st.textContent = msg; st.classList.toggle('err', !!err);
  const sp = $('#gspin'); if (sp) sp.hidden = !!err || !msg;
}
function button(label, onClick) {
  let b = $('#gbtn');
  if (!b) {
    b = document.createElement('button'); b.id = 'gbtn'; b.type = 'button'; b.className = 'gbtn';
    gst().before(b);
  }
  b.innerHTML = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg><span></span>`;
  b.querySelector('span').textContent = label;
  b.onclick = onClick; b.hidden = false;
  return b;
}
const hideButton = () => { const b = $('#gbtn'); if (b) b.hidden = true; };

const configured = cfg.apiKey && !/^YOUR|PASTE/i.test(cfg.apiKey) && cfg.projectId;
if (!configured) {
  say('The hub is not connected to Firebase yet. Finish the setup steps in research-hub/SETUP.md, then reload.', true);
  window.__safarResolve(null);
} else {
  start().catch(e => { console.error(e); say('Could not start: ' + (e && e.message || e), true); window.__safarResolve(null); });
}

async function start() {
  const [{ initializeApp }, A, F] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`),
  ]);
  const app = initializeApp(cfg);
  const auth = A.getAuth(app);
  // Keep a copy of the data on the device so the installed app opens instantly and works offline.
  let fs;
  try { fs = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) }); }
  catch (_) { fs = F.getFirestore(app); }
  let S = null, storage = null;
  if (cfg.storageBucket && cfg.uploads !== false) {
    try { S = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-storage.js`); storage = S.getStorage(app); } catch (_) { S = null; }
  }

  const user = await new Promise(res => {
    let first = true;
    A.onAuthStateChanged(auth, u => {
      if (u) { res(u); return; }
      if (!first) return; first = false;
      say('');
      button('Sign in with Google', async () => {
        say('Signing in…');
        try { await A.signInWithPopup(auth, new A.GoogleAuthProvider()); }
        catch (e) {
          if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) {
            await A.signInWithRedirect(auth, new A.GoogleAuthProvider());
          } else say(e && e.code === 'auth/popup-closed-by-user' ? '' : 'Sign-in failed: ' + (e && e.message || e), e && e.code !== 'auth/popup-closed-by-user');
        }
      });
    });
  });
  hideButton(); say('Checking your access…');

  const email = String(user.email || '').toLowerCase();
  let allowed = false;
  try { allowed = (await F.getDoc(F.doc(fs, 'allow', email))).exists(); } catch (_) { allowed = false; }
  if (!allowed) {
    say(`${email || 'This account'} is not on the SAFAR team list. Ask the hub's owner to add it, or sign in with another account.`, true);
    button('Use another account', async () => { await A.signOut(auth); location.reload(); });
    window.__safarResolve(null);
    return;
  }

  // keep a member card so names and photos show in chat and votes
  try { await F.setDoc(F.doc(fs, 'members', user.uid), { name: user.displayName || email, email, photo: user.photoURL || '', seen: Date.now() }, { merge: true }); } catch (_) {}
  const members = {};
  F.onSnapshot(F.collection(fs, 'members'), s => { s.docs.forEach(d => { members[d.id] = d.data(); }); });

  const wrapSnap = s => ({ docs: s.docs.map(d => ({ id: d.id, exists: true, data: () => d.data() })), metadata: { fromCache: s.metadata.fromCache, hasPendingWrites: s.metadata.hasPendingWrites }, size: s.size, empty: s.empty });
  const code = e => ({ code: e && e.code === 'permission-denied' ? 'invalid_argument' : e && e.code === 'resource-exhausted' ? 'quota_exceeded' : 'unavailable', message: e && e.message || String(e) });
  const docRef = (path, id) => ({
    id,
    set: d => F.setDoc(F.doc(fs, path, id), d).catch(e => { throw code(e); }),
    update: d => F.updateDoc(F.doc(fs, path, id), d).catch(e => { throw code(e); }),
    delete: () => F.deleteDoc(F.doc(fs, path, id)).catch(e => { throw code(e); }),
    get: async () => { const s = await F.getDoc(F.doc(fs, path, id)); return { id, exists: s.exists(), data: () => s.data() }; },
  });
  const queryRef = (path, cons = []) => ({
    orderBy: (f, dir = 'asc') => queryRef(path, [...cons, F.orderBy(f, dir)]),
    limit: n => queryRef(path, [...cons, F.limit(n)]),
    where: (f, op, v) => queryRef(path, [...cons, F.where(f, op, v)]),
    onSnapshot: (next, err) => F.onSnapshot(F.query(F.collection(fs, path), ...cons), { includeMetadataChanges: true }, s => next(wrapSnap(s)), e => err && err(code(e))),
    get: async () => wrapSnap(await F.getDocs(F.query(F.collection(fs, path), ...cons))),
  });
  const db = {
    collection: path => ({
      ...queryRef(path),
      doc: id => docRef(path, id || F.doc(F.collection(fs, path)).id),
      add: d => F.addDoc(F.collection(fs, path), d).then(r => docRef(path, r.id)).catch(e => { throw code(e); }),
    }),
  };

  const me = { id: user.uid, name: user.displayName || '', avatarUrl: user.photoURL || '', email, isOwner: false, canEdit: true };
  const userNs = {
    id: async () => user.uid,
    me: async () => me,
    can: async () => true,
    isOwner: async () => false,
    canEdit: async () => true,
    profiles: async ids => {
      const out = {};
      for (const id of [].concat(ids)) { const m = members[id]; out[id] = { id, name: (m && m.name) || '', avatarUrl: (m && m.photo) || '', isMe: id === user.uid }; }
      return out;
    },
  };

  const assetsNs = S ? {
    upload: async (file, opts = {}) => {
      if (file.size > 20 * 1024 * 1024) throw { code: 'too_large' };
      const name = Date.now() + '-' + String(file.name || 'file').replace(/[^\w.\-]+/g, '_').slice(-80);
      const r = S.ref(storage, 'files/' + name);
      try {
        await S.uploadBytes(r, file, { contentType: opts.type || file.type || 'application/octet-stream' });
        const url = await S.getDownloadURL(r);
        return { id: url, url, sizeBytes: file.size, contentType: opts.type || file.type };
      } catch (e) { throw { code: e && e.code === 'storage/unauthorized' ? 'not_granted' : e && e.code === 'storage/quota-exceeded' ? 'quota_or_state' : 'upstream_error', message: e && e.message }; }
    },
  } : null;

  // sign-out link in the sidebar
  setTimeout(() => {
    const m = $('#me'); if (!m || $('#signout')) return;
    const b = document.createElement('button'); b.id = 'signout'; b.type = 'button'; b.textContent = 'Sign out';
    b.style.cssText = 'margin-left:auto;background:none;border:1px solid #444;color:#ddd;font:600 12px Archivo,sans-serif;min-height:32px;padding:0 10px;cursor:pointer';
    b.onclick = async () => { await A.signOut(auth); location.reload(); };
    m.appendChild(b);
  }, 1500);

  say('Opening the hub…');
  window.__safarResolve({ db, user: userNs, assets: assetsNs });
}
