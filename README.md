# Setup Cards — Pearl & Pine

A shared website for procedure setups that staff can bookmark. Anyone can view it, and saving changes takes an office edit code.

## Deploy on Vercel (about 10 minutes, free)

1. **Put the files on GitHub.** Create a new repository, such as `setup-cards`, then upload everything in this folder: `index.html`, `package.json` and the `api` folder.
2. **Import it into Vercel.** Go to vercel.com, then **Add New → Project**, and pick the repository. Leave every setting as it is and click **Deploy**.
3. **Add the database.** In the project, open the **Storage** tab, choose **Upstash → Redis** (free plan) and connect it to the project.
4. **Set the edit code.** Go to **Settings → Environment Variables**, add `EDIT_CODE`, and give it the code staff will type to save changes (for example `4821`).
5. **Redeploy.** Open **Deployments**, click the menu on the latest one and choose **Redeploy**, so the code and database settings take effect.
6. Open your `something.vercel.app` link. The two starter setups load on first visit. Bookmark the link on every computer.

## Notes
- Setups can have photos with arrow labels. Use **Edit labels** under a photo to add, move or rename labels. Tap the photo to add one, and drag a dot to move it. New photos are added as files in the `photos` folder, so send them to Claude to put in.
- If the site was already running before photos were added, delete the `setups` key in Upstash (Data Browser) once so the updated starter setups load.
- Each computer asks for the edit code once and then remembers it.
- The checkboxes are only for the person setting up a room. They aren't shared, and **Clear checks** resets them.
- Don't put patient information in setups. The site is public to anyone who has the link.
