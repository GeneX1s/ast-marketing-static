---
description: Guidelines for building beautiful, consistent, and responsive UI components.
---

### UI/UX Consistency Workflow

1. **Component Selection**: Always check `components/ui` first. Reuse existing Modal, Button, and Input components.
2. **Design Language**: 
   - Use the established color palette in `tailwind.config.ts`.
   - Ensure "Glassmorphism" or subtle gradients are used where appropriate for a premium feel.
3. **Responsiveness**: Verify the layout works on mobile and desktop.
4. **Form Handling**: Use standard `react-hook-form` and Shadcn-like data flow if applicable.
5. **Loading States**: Always implement a skeleton or spinner state for async operations to avoid layout shifts.
