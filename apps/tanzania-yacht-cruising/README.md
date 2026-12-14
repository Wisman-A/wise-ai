# Tanzania Yacht Cruising — first web MVP

A separate, mobile-first static booking enquiry site inspired by the Instagram profile screenshot. It does not change the existing WISE AI app. The page is prepared for Firebase Hosting and can be previewed locally or with Arena's live preview.

## What is in this first pass

- Responsive landing page for half-day, full-day and sunset cruise enquiries.
- Mbudya, Bongoyo and Slipway Beach details taken from the supplied profile screenshot.
- English / Kiswahili copy toggle.
- Booking enquiry form that prepares a message for WhatsApp. It does **not** store customer details, accept payment or confirm a reservation; the customer must copy the request into WhatsApp and the crew must confirm availability.
- Firebase Hosting configuration in `firebase.json`.

The yacht hero photograph is generated artwork, not a photograph of the actual Tanzania Yacht Cruising vessel. Prices, capacity, inclusions, safety details, schedules and route conditions are intentionally not invented.

## Run a local preview

From this directory:

```sh
python3 -m http.server 4173 --bind 0.0.0.0
```

Then open `http://localhost:4173`. In Arena, a preview server can be exposed as a browser link without deploying the app.

## Deploy to Firebase Hosting

This folder is already configured for static Firebase Hosting. A Firebase project and an authenticated Firebase CLI session are still required. From this directory, on a machine signed in to the intended Firebase account:

```sh
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only hosting
```

Choose the dedicated Firebase project for this app when prompted. No Firebase credentials or project identifiers should be committed to Git. Firebase integration/deployment is not connected from this Arena session yet, so this repository change does not itself create a Firebase project or public Firebase URL.

## Database choice — important

Firebase Hosting can host the website, but **Firebase Firestore is NoSQL and does not execute SQL migrations**. This first pass has no database connection. If SQL is a requirement, use Firebase Hosting for the website and a dedicated Supabase PostgreSQL project for the relational booking database; alternatively choose Firestore and its security rules instead of SQL. Confirm the database choice and booking requirements before creating tables or changing a live database.
