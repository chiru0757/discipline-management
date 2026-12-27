# Discipline Management · RNS First Grade College

[Open the staff portal](https://rnsfgc-discipline.pages.dev/) · [Staff guide (PDF)](docs/RNSFGC_Discipline_User_Guide.pdf)

The current Cloudflare Pages source is in [staff-portal](staff-portal/). The root HTML files are earlier versions. Deploy only the contents of the staff-portal directory. The existing direct-upload site is managed separately from this repository.

## Daily Register

This repository adds a calendar to the version described in the PDF. Open **Daily Register** from the sidebar or the phone menu. Choose a day to see its cases, open their histories, export CSV or print to PDF. Use the arrows to change months, the date field to jump to a date and **Today** to return.

Counts use incident dates in IST. An incident entered on Tuesday for Monday appears on Monday. Monthly figures show current statuses of that month's cases. Only reports returned for the signed-in account are included. Deleted records and unsynced drafts are excluded. Entries are visible after submission. There is no nightly job or separate copy of the register.

## Running the portal

- Open the staff-portal HTML locally for **Faculty demo** or **Try demo** using sample data.
- For real access, configure Cloudflare Pages with the staff-portal folder as its root output, including _worker.js, _routes.json and _headers. No frontend build is required.
- Set SUPABASE_URL (HTTPS project origin) and SUPABASE_PUBLISHABLE_KEY (sb_publishable_ format) in the Pages runtime environment before deployment. Never use a service-role key here.
- The existing Supabase backend provides Auth, dm_access and discitrack RPCs, and the dm-staff Edge Function. Database migrations and staff data are outside this repository. Configure recovery redirects for the deployed origin in Supabase Auth.
- Check the deployed **Check connection** result, then verify access with authorised staff accounts before rollout.

## Tests

Run `node tests/daily.cjs` with Node 22 or newer. The test uses sample data and a minimal DOM stub. It covers navigation, role-specific controls, leap day, month rollover, IST midnight, case details, empty dates and CSV selection.
