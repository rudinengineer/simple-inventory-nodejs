import customerRepository from "./../repositories/customerRepository.js";

export default async function customerRoutes(req, res) {
  /* Get Products */
  if (req.method === "GET" && req.url.startsWith("/customers")) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const params = {
      offset: url.searchParams.get("offset"),
      limit: url.searchParams.get("limit"),
      current_page: url.searchParams.get("current_page"),
      pagesize: url.searchParams.get("pagesize"),
      search: url.searchParams.get("search"),
    };

    const products = await customerRepository.getAll(params);

    const totalData = await customerRepository.countData(params);

    return res.end(
      JSON.stringify({
        status: true,
        data: products,
        total_data: totalData,
      })
    );
  }
}
