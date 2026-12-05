# Put the SAFAR Research Hub live on the website

The hub runs at **https://safarresearch.github.io/research-hub/** once it is connected to a free Firebase project.
Firebase stores the hub's data and handles Google sign-in. Only the Google accounts you list can get in.
About 15 minutes, done once, by whoever will own the hub.

## 1. Create the Firebase project
1. Go to <https://console.firebase.google.com>, sign in with the SAFAR Google account, and click **Create a project**. Name it e.g. `safar-research-hub`. Google Analytics is not needed.
2. In the project, click the **Web** icon (`</>`) to add a web app. Name it `Research Hub`. Skip Firebase Hosting.
3. Copy the `firebaseConfig` values it shows into `research-hub/firebase-config.js` in this repo, replacing each `PASTE_…` value. Or send them to Claude and it will do this for you.

## 2. Turn on Google sign-in
1. **Build → Authentication → Get started → Sign-in method → Google → Enable**, choose a support email, **Save**.
2. **Authentication → Settings → Authorized domains → Add domain:** `safarresearch.github.io`.

## 3. Create the database
1. **Build → Firestore Database → Create database**. Pick a location near you (e.g. `asia-south1`, Mumbai), start in **production mode**.
2. Open the **Rules** tab, replace everything with the contents of `research-hub/firestore.rules`, and **Publish**.

## 4. Add the team
In **Firestore Database → Data**:
1. **Start collection** → Collection ID `allow`.
2. Add one document per person. **Document ID = their Google email in lower case** (e.g. `dipsita.dhar@gmail.com`), with any one field, e.g. `name` = `Dipsita Dhar`.

To remove someone, delete their document. They lose access immediately.

## 5. File uploads (optional)
PDF and file uploads use Cloud Storage. New Firebase projects need the **Blaze (pay-as-you-go)** plan to turn Storage on. It has a free allowance of 5 GB, which is plenty for a team library, but a card is required.
- **With uploads:** **Build → Storage → Get started**, same location as the database. Then on the **Rules** tab paste `research-hub/storage.rules` and **Publish**.
- **Without uploads:** set `uploads: false` in `firebase-config.js`. Documents and PDFs are then added as links, for example to Google Drive.

Note: a link to an uploaded file contains a private token. Anyone who is given that exact link can open the file, so don't paste file links outside the team.

## 6. Open it
Go to <https://safarresearch.github.io/research-hub/>, click **Sign in with Google**, and you're in.

## Good to know
- The Firebase hub is **separate from the Claude version of the hub**. Data added in one does not appear in the other. Choose one for the team and stick to it.
- Firebase's free tier covers a team of 8 comfortably: 50,000 reads and 20,000 writes a day, 1 GB of data.
