# Notice Board

A Notice Board application built with Next.js (Pages Router), Prisma, and Tailwind CSS. Features full Create, Read, Update, and Delete operations for notices. Notices can be prioritized, categorized, and have optional images. "Urgent" notices are sorted to the top.

## Requirements Checklist
- [x] End-to-end CRUD
- [x] Next.js Pages Router API Routes with correct HTTP methods
- [x] Server-side validation
- [x] Persistence via Prisma in a hosted database
- [x] Database-level ordering (Urgent first)
- [x] Delete confirmation
- [x] Responsive list page (Tailwind CSS)

## How to run the project locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup your environment variables:**
   Create a `.env` file in the root of your project and add your hosted database connection string:
   ```env
   DATABASE_URL="mysql://zEAHLT7oBkQFXaf.root:AYkMxFXVr0qEYXSx@gateway01.ap-southeast-1.prod.aws.tidbcloud.com:4000/test?sslaccept=strict"
   ```

3. **Push the schema to your database:**
   ```bash
   npx prisma db push
   ```
   *(Note: This creates the tables in your database based on the schema in `prisma/schema.prisma`)*

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open the app:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## One thing I would improve with more time

With more time, I would implement **pagination or infinite scrolling** on the notices list. Currently, the `GET /api/notices` route fetches all notices at once. As the number of notices grows, this will impact performance and load times. Implementing cursor-based pagination with Prisma would ensure the app remains scalable and performant.

## Where and how AI was used

AI (specifically Gemini as a coding assistant) was used to bootstrap the project efficiently and implement the core requirements step-by-step:
1. **Planning:** AI was used to read the assignment requirements from a PDF and generate an implementation plan.
2. **Setup:** AI executed commands to initialize the Next.js project with Tailwind CSS and install Prisma.
3. **Database & API:** AI wrote the `schema.prisma` file and the CRUD API routes (`pages/api/notices/index.js` and `pages/api/notices/[id].js`), ensuring the `orderBy` constraint for Urgent notices was handled correctly in the database query.
4. **Frontend:** AI generated the responsive React components (`NoticeCard.js`, `NoticeForm.js`, and `pages/index.js`), using Tailwind CSS for a premium aesthetic, and handling local component state for the forms and delete confirmation modal.
