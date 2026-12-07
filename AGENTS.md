# Architecture rules

- Use `src/lib/payroll.ts` for weekly paid-hour calculations, separate from scheduled shifts, so pay guarantees never alter staffing coverage.
- Store unconfirmed shift days in staff `pending_days`, separate from timed slots, so TBD shifts display without adding hours or coverage.
- Staff slot entries end at the next half-hour boundary; use `dayHours` for duration totals and retain exact arrival times when expanding shifts, so off-grid arrivals are never rounded or overpaid.