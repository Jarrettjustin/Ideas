# Idea Canvas V3
Before updating, export your board from your existing desktop browser. Deploy to the existing Netlify site, not a new site. This package requires Netlify Functions and Blobs; static drag-and-drop alone is not sufficient.

1. Unzip and open Terminal in this folder.
2. Run `npm install`, then `npx netlify-cli login` and `npx netlify-cli link` (select existing gleeful-pastelito-0da172).
3. In Netlify project configuration, Environment variables, add CANVAS_PASSWORD with your chosen password, available to Functions in production. Do not put the password in source code.
4. Run `npx netlify-cli deploy --build --prod`.
5. Open the site on your desktop FIRST and sign in. Wait for Cloud saved. If needed import the previously exported JSON. Then sign in on your phone using the same password.

Single private shared board, not a multi-user account system. Password is held in memory until page reload. Browser local copies remain for recovery; do not use on shared devices. Cloud changes poll every four seconds; concurrent edits trigger a conflict prompt, not automatic merging. Export local edits before accepting a remote board. A longer unique password is recommended. Syntax checked; production and iPhone interaction not tested.
