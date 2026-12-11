# Firebase functions

These first-generation functions require Node.js 22. Run `npm ci`, `npm test`, and `npm run lint` in this directory. The tests mock Firestore and do not require credentials.

The `@firebase/database-compat` and `@firebase/database-types` overrides keep the Admin SDK dependencies compatible with Node.js 22; review them when updating the runtime or Firebase SDK.
