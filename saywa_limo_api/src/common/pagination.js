/**
 * Pagination helper for list endpoints that already accept query/body params.
 * Does not require new client params — only applies when page/limit present.
 */
function getPagination(input = {}) {
  const page = Math.max(1, parseInt(input.page || input.Page || 1, 10) || 1);
  const limit = Math.min(
    100,
    Math.max(1, parseInt(input.limit || input.Limit || input.pageSize || 20, 10) || 20)
  );
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}

function getSort(input = {}, defaultSort = { createdAt: -1 }) {
  if (!input.sort && !input.sortBy) return defaultSort;
  const field = input.sortBy || input.sort;
  const dir = String(input.sortDir || input.order || "desc").toLowerCase() === "asc" ? 1 : -1;
  if (typeof field === "string" && field.trim()) {
    return { [field.trim()]: dir };
  }
  return defaultSort;
}

module.exports = { getPagination, getSort };
