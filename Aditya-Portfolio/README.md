# Aditya Raj Shrivastava — Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Edit your content
Everything personal (name, intro, skills, projects, experience, links, contact) lives in **`src/data.js`**.
Photo: `public/aditya.jpeg` · Resume: `public/Aditya_Raj_Shrivastava_Resume.pdf` (replace the file, keep the name).

## Contact form
By default "Send Message" opens the visitor's email app with a pre-filled draft to your address.
To send directly instead, create a free [EmailJS](https://www.emailjs.com) account, copy `.env.example` to `.env`
and fill in the three keys.

## Deploy
Push to GitHub and import the repo on Vercel or Netlify (build: `npm run build`, output: `dist`).
