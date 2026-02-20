---
description: Standardized procedure for creating or updating Server Actions with Auth, Validation, and Logging.
---

### Server Action Implementation Workflow

Follow these steps for any new data-mutating action:

1. **Auth Check**: Ensure `auth()` is called to verify the user session. Reject if unauthenticated.
2. **Validation**: Use Zod (or similar) to validate input data before processing.
3. **Database Operation**: Wrap the Prisma call in a try/catch block.
4. **Activity Logging**: 
   - Call the logging utility to record the action in the `activity` table.
   - Include the `userId`, `actionType` (CREATE/UPDATE/DELETE), and `description`.
   - **Constraint**: Ensure this aligns with the `/init` workflow requirements.
5. **Revalidation**: Call `revalidatePath` or `revalidateTag` to update the UI.
6. **Error Handling**: Return a consistent response object `{ success: boolean, message: string }`.
