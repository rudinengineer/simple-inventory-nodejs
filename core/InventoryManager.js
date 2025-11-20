import EventEmitter from "events";
import { InventoryError } from "./InventoryError.js";
import productRepo from "../repositories/productRepository.js";
import trxRepo from "../repositories/transactionRepository.js";

export class InventoryManager extends EventEmitter {
  constructor() {
    super();
    this.lowStockLimit = 5;
  }

  log(msg) {
    console.log(`[LOG ${new Date().toISOString()}] ${msg}`);
  }

  /* Products */
  async addProduct(name, price, stock, category) {
    await productRepo.insert({ name, price, stock, category });
    this.log(`Added product: ${name}`);
  }

  async editProduct(id, name, price, category) {
    await productRepo.update({ id, name, price, category });
    this.log(`Updated product: ${name}`);
  }

  async updateStock(productId, quantity, transactionType) {
    const product = await productRepo.findById(productId);
    if (!product) throw new InventoryError("Product not found", 404);

    let newStock = product.stock;

    if (transactionType === "purchase") newStock += quantity;
    else if (transactionType === "sale") newStock -= quantity;

    if (newStock < 0) throw new InventoryError("Insufficient stock");

    await productRepo.updateStock(productId, newStock);

    if (newStock <= this.lowStockLimit) {
      this.emit("lowStock", product);
    }

    this.log(`Stock updated for ${product.name}: ${newStock}`);
    return newStock;
  }

  /* Transaction */
  async createTransaction(productId, qty, type, customerId) {
    const product = await productRepo.findById(productId);
    if (!product) throw new InventoryError("Product not found", 404);

    /* Validation QTY */
    if (type === "sale" && Number(product.stock) < Number(qty)) {
      throw new InventoryError("Insufficient stock", 400);
    }

    let discount = 0;
    if (qty >= 10) discount = 0.1;

    const subtotal = product.price * qty * (1 - discount);

    const trx = {
      product_id: productId,
      qty: qty,
      type: type,
      customer_id: customerId,
      subtotal: subtotal,
      date: new Date(),
    };

    await trxRepo.insert(trx);
    await this.updateStock(productId, qty, type);

    this.log(`Transaction created: ${subtotal}`);
    return trx;
  }

  async getProductsByCategory(category) {
    return await productRepo.findByCategory(category);
  }

  async getProductHistory(productId) {
    return await trxRepo.findByProduct(productId);
  }
}
