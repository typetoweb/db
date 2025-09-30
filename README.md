# Head of Payments Dashboard (Vercel-ready)

This Next.js project uses a local `jobs.json` file for job listings.  
Every morning you can upload a new `jobs.json` (provided by ChatGPT) to your GitHub repo, and Vercel will redeploy automatically.

## Deploy Steps
1. Create a **private GitHub repo**.
2. Upload this project (unzipped) into the repo root.
3. On Vercel, import the repo and click **Deploy**.
4. Replace `jobs.json` in your repo anytime with an updated file → site refreshes.

## Features
- Table view of jobs (Title, Company, Location, Salary, Status, Notes, Link)
- Tabs: Curated Roles / Quickview Roles
- Filter by Status
- Editable Notes (autosave in localStorage)
