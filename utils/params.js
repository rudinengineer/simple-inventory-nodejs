export default function parseParamsPaginate(params) {
  let currentPage = parseInt(params.current_page) || 1;
  let pageLength = parseInt(params.pagesize) || 10;

  if (currentPage < 1) currentPage = 1;
  if (pageLength < 1) pageLength = 10;

  const offset = (currentPage - 1) * pageLength;

  return {
    offset,
    limit: pageLength,
    keyword: params.search || "",
    current_page: currentPage,
    page_length: pageLength,
  };
}
