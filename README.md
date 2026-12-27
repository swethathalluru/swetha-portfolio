# Portfolio
Needs Node.js 18 or later.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/

## Make it yours (src/config.js)
- Add email, GitHub, LinkedIn URLs.
- Put resume.pdf and photo.jpg in public/, then set resume: './resume.pdf', photo: './photo.jpg'.
- For each project: check the description, add stack, github, demo, image.
- Add certifications, coding profiles, achievements and internship highlights (those sections stay hidden until filled).
- Optional: formEndpoint (e.g. Formspree) to receive messages without the visitor's email app.

## Deploy
Vercel or Netlify: build command `npm run build`, output folder `dist`.
