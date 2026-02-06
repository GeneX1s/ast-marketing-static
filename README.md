"# ast-marketing-new" 

<!-- Prisma -->
<!-- Run migrations -->
npx prisma migrate dev --name init
<!-- buat seeder di schema.prisma -->
npx prisma db seed


D:\Documents\Personal\Asitatech-Dashboard\ast-marketing-new>npx prisma generate
D:\Documents\Personal\Asitatech-Dashboard\ast-marketing-new>npx prisma migrate dev
Loaded Prisma config from prisma.config.ts.

<!-- untuk modifikasi COLUMN -->
npx prisma migrate dev --name rename_name_to_fullName

<!-- Ini kayak php artisan migrate:fresh --seed -->
npx prisma migrate reset


////////////////////////////////////////////////////////////////////

b. Rolling back a migration

Prisma doesn’t have a single “undo last migration” command, but you can do this safely:

Reset your database (useful in development):

npx prisma migrate reset


This will drop the database, reapply all migrations from scratch, and optionally run seed scripts.

⚠️ This deletes all data, so only use in development!

Revert the last migration manually:

Go to prisma/migrations/ and remove the folder of the last migration.

Update your schema.prisma to the previous state.

Run:

npx prisma migrate dev


This will apply the schema to match your updated model.

✅ Tip: Always version control your migrations/ folder, so you can roll back changes easily.


<!-- untuk generate model -->
npx prisma generate
<!-- untuk reset -->
npx prisma migrate dev
npx prisma migrate reset
<!-- di setiap project baru install ini untuk model user, field password -->
npm install bcrypt
