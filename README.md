# Priyanka Goti — Portfolio

Personal portfolio built with Next.js, Tailwind CSS and Sanity CMS. Projects, skills and experience are managed in Sanity Studio, and the contact form sends email to my inbox.

## Run the project

1. Install dependencies

   ```bash
   npm install
   ```

2. Create `.env.local` and add:

   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_TOKEN=your_token

   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_gmail_app_password
   CONTACT_TO_EMAIL=your_email@gmail.com
   ```

3. Start the dev server
   ```bash
   npm run dev
   ```

Open http://localhost:3000. The CMS is at http://localhost:3000/studio.

## Scripts

- `npm run build` creates a production build
- `npm run seed` loads About, Skills and Experience into Sanity
