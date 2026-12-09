This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



# Midterm Assignment No. 4
## Dynamic Routes, Loading and Error
### Russell Saniel

### 1. Why do we await params in Next.js 16?

We use await params because Next.js 16 handles route parameters asynchronously. Awaiting params allows us to access the slug before searching for the requested project.

### 2. When does loading.tsx show, and when does error.tsx show?

The loading.tsx file appears while the page is waiting for its content to load. The error.tsx file appears when an error happens while rendering the page.

### 3. Why must error.tsx start with "use client"?

It must start with "use client" because error boundaries need client-side functionality. This allows users to interact with elements such as the Try Again button.


## Performance Task - Searchable Projects Page

### 1. Which of your files are Client Components, and why?

My `searchable-projects.tsx` and `favorite-button.tsx` files are Client Components because they use React state and interactive user actions. The error boundary file also uses `"use client"` because Next.js error boundaries require client-side functionality.

### 2. Why is your `/projects` page not a Client Component?

The Projects page does not need browser-side state or event handling. It can retrieve the project data on the server and pass it to the interactive search component.

### 3. How does the list get from the server page to the search box?

The server page imports the projects array from `lib/projects.ts` and passes it to `SearchableProjects` through a prop named `projects`. The Client Component then filters the received data based on the search input.