import { InventoryManager } from "./../core/InventoryManager.js";
import productRepository from "./../repositories/productRepository.js";

export default async function reportRoutes(req, res) {
  const manager = new InventoryManager();

  /* Report Inventory */
  if (req.method === "GET" && req.url === "/reports/inventory") {
    const total = await productRepository.countInventory();

    return res.end(
      JSON.stringify({
        status: true,
        data: total,
      })
    );
  }

  /* Report Low Stock */
  if (req.method === "GET" && req.url === "/reports/low-stock") {
    const products = await productRepository.getLowStock(manager.lowStockLimit);

    return res.end(
      JSON.stringify({
        status: true,
        data: products,
      })
    );
  }
}
