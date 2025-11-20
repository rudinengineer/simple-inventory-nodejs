import http from "http";
import { InventoryManager } from "./core/InventoryManager.js";
import productRoutes from "./routes/productRoutes.js";
import TransactionRoutes from "./routes/transactionRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";

const manager = new InventoryManager();
const PORT = 3000;

/* Event emitter warning */
manager.on("lowStock", (p) =>
  console.log(`⚠️  LOW STOCK ALERT → ${p.name} : ${p.stock}`)
);

const server = http.createServer(async (req, res) => {
  /* Header CORS */
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  /* Handle preflight request */
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  res.setHeader("Content-Type", "application/json");

  try {
    /* Product Routes */
    await productRoutes(req, res);
    if (res.writableEnded) return;

    /* Transaction Routes */
    await TransactionRoutes(req, res);
    if (res.writableEnded) return;

    /* Customer Routes */
    await customerRoutes(req, res);
    if (res.writableEnded) return;

    /* Report Routes */
    await reportRoutes(req, res);
    if (res.writableEnded) return;

    /* Handle Not Found */
    res.statusCode = 404;
    res.end(
      JSON.stringify({
        status: false,
        message: "Not Found",
      })
    );
  } catch (err) {
    /* Handle Error */
    res.statusCode = err.status || 500;
    res.end(
      JSON.stringify({
        status: false,
        message: err.message,
      })
    );
  }
});

server.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
