# Known Errors & Solutions Knowledge Base

Use `CTRL+F` to search for error messages or keywords. 
This document serves as a historical record of bugs encountered and fixed in this project.

---

### [Next.js] Async/Await in Client Components
**Error Message:**
`Error: async/await is not yet supported in Client Components, only Server Components.`

**Context:**
Occurs when an `async` function or `await` keyword is used directly inside a component marked with `"use client"`.

**Solution:**
- Transition the logic to a **Server Component** if possible.
- If it must stay as a Client Component, move the async logic to a `useEffect` hook or a `useSWR`/`react-query` call.
- Alternatively, fetch the data in a parent Server Component and pass it down as props.

---

### [Prisma] Seeding Initialization Error
**Error Message:**
`PrismaClientInitializationError: PrismaClient needs to be constructed with valid PrismaClientOptions.`

**Context:**
Typically occurs during `npx prisma db seed` when the Prisma client in the seed script isn't properly configured or the environment variables (`DATABASE_URL`) are missing/invalid in the terminal session.

**Solution:**
- Ensure `.env` or `.env.local` contains the correct `DATABASE_URL`.
- Check `prisma/seed.ts` or `prisma/seed.js` for proper Prisma client instantiation.
- Run `npx prisma generate` before seeding to ensure the client is up to date with the current schema.

---

### [Next.js] Build/Compilation Error (next-flight-client-entry-loader)
**Error Message:**
`Failed to compile ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js? ...`

**Context:**
Often caused by circular dependencies between client and server components, or referencing server-only modules (like `fs`, `path`, or `auth.ts`) within a `"use client"` file.

**Solution:**
- Audit imports in the failing file. Move any server-only logic to a separate file or a Server Action.
- Ensure no Client Component is importing a file that uses `auth()` from `auth.ts` directly (use `useSession` or pass session as props instead).

---

### [Feature] Audit Trail Export Download Failure
**Error Message:**
`Popup appears but nothing is downloaded.`

**Context:**
Common when using `window.open` or complex Blob responses where the browser blocks the download or the stream isn't correctly closed.

**Solution:**
- Use an `<a>` tag with a `download` attribute and a temporary URL created via `URL.createObjectURL(blob)`.
- Ensure the server response headers include proper `Content-Type` for Excel (e.g., `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`) and `Content-Disposition`.

---

### [Prisma] Missing Permissions in Seeder
**Error Message:**
UI elements or routes returning 403/Unauthorized even for SuperAdmins.

**Context:**
New features were added but the associated permissions were not registered in the `permission` or `permission_group` tables.

**Solution:**
- Run the `/init` workflow.
- Update `prisma/seed.js` with the new permission strings.
- Run `npx prisma db seed` to populate the database.
