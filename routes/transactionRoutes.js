import transactionRepository from "./../repositories/transactionRepository.js";
import { InventoryManager } from "./../core/InventoryManager.js";
import bodyParser from "./../utils/bodyParser.js";

export default async function TransactionRoutes(req, res) {
  const manager = new InventoryManager();

  /* Create Transaction */
  if (req.method === "POST" && req.url === "/transactions") {
    const body = await bodyParser(req);

    /* Validation Request */
    let errors = {};
    if (!body.product_id) errors["product_id"] = "field is required";
    if (!body.qty) errors["qty"] = "field is required";
    if (!body.type) errors["type"] = "field is required";
    if (!body.customer_id) errors["customer_id"] = "field is required";

    if (Object.keys(errors).length > 0) {
      res.statusCode = 400;
      return res.end(
        JSON.stringify({
          status: false,
          message: "validation failed",
          errors: errors,
        })
      );
    }

    await manager.createTransaction(
      body.product_id,
      body.qty,
      body.type,
      body.customer_id
    );

    return res.end(
      JSON.stringify({
        status: true,
        message: "Transaction created",
      })
    );
  }

  /* Detail Transaction */
  if (req.method === "GET" && req.url.startsWith("/transactions/")) {
    const id = req.url.split("/")[2];

    const transaction = await transactionRepository.findById(id);
    if (!transaction) throw new Error("Transaction not found");

    return res.end(
      JSON.stringify({
        status: true,
        data: transaction,
      })
    );
  }

  /* Get Transaction */
  if (req.method === "GET" && req.url.startsWith("/transactions")) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const params = {
      offset: url.searchParams.get("offset"),
      limit: url.searchParams.get("limit"),
      current_page: url.searchParams.get("current_page"),
      pagesize: url.searchParams.get("pagesize"),
      search: url.searchParams.get("search"),
    };

    const transactions = await transactionRepository.getAll(params);

    const totalData = await transactionRepository.countData(params);

    return res.end(
      JSON.stringify({
        status: true,
        data: transactions,
        total_data: totalData,
      })
    );
  }
}
