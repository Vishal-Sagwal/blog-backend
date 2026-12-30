export const offset = (q: { page: number; limit: number }) => (q.page - 1) * q.limit;
export const paged = <T>(items: T[], total: number, q: { page: number; limit: number }) =>
  ({ items, total, page: q.page, pages: Math.max(1, Math.ceil(total / q.limit)) });
