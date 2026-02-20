---
description: A systematic approach to troubleshooting, fixing, and verifying bugs.
---

### Systematic Bug Fixing Workflow

1. **Log Analysis**: Check terminal output or browser console for exact error messages.
2. **Consult Knowledge Base**: Check `KNOWN_ERRORS.md` in the root directory to see if this error has occurred before.
3. **Environment Check**: Verify `.env` and database connection if the error is data-related.
4. **Reproduction**: Try to reproduce the error and describe the steps.
5. **Isolate**: Determine if the issue is Client-side, Server-side, or Database/Schema related.
6. **Fix & Verify**: 
   - Implement the fix.
   - Run a manual test to verify the fix.
   - **Audit**: Run the `/init` workflow to ensure the fix didn't break permissions or logging.
7. **Document**: If this is a new recurring issue, add it to `KNOWN_ERRORS.md`.
