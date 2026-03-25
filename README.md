# Ridah E Fatima Portfolio (Next.js + Tailwind)

Production-ready portfolio website built with Next.js App Router and Tailwind CSS.

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS

## Routes

- `/` Home
- `/about` About
- `/work` Projects listing
- `/work/[slug]` Dynamic project detail page

## Project Structure

```txt
app/
components/
data/
public/
```

## Run Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

## Notes

- Smooth scrolling is enabled globally.
- Project data is managed in `data/projects.ts`.
- Reusable components include Navbar, Footer, ProjectCard, and section components.
