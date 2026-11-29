# Architecture rules

- Use `src/lib/payroll.ts` for weekly paid-hour calculations, separate from scheduled shifts, so pay guarantees never alter staffing coverage.