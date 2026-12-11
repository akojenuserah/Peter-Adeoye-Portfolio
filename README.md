# Peter Adeoye Portfolio

The public portfolio is a static Next.js site. Its content is stored in
`frontend/lib/site-content.json`, and its images are served from
`frontend/public/assets`. The public site does not require the backend or a
MongoDB connection. The admin editor is disabled in this static deployment.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
cd frontend
npm run build
```

The static site is exported to `frontend/out`.

## Deploy on Vercel

Set the Vercel project's **Root Directory** to `frontend` and deploy it as a
Next.js project. No backend URL or database environment variables are needed
for the public portfolio.

## Update content or images

Edit `frontend/lib/site-content.json` for portfolio text and image paths. Put
new local images under `frontend/public/assets` and reference them with paths
such as `/assets/projects/example.png`. Rebuild and redeploy to publish updates.
