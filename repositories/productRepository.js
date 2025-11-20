import { db } from "../config/db.js";
import parseParamsPaginate from "../utils/params.js";

export default {
  async insert(p) {
    await db.execute(
      "INSERT INTO products (name,price,stock,category) VALUES (?,?,?,?)",
      [p.name, p.price, p.stock, p.category]
    );
  },

  async update(p) {
    await db.execute(
      "UPDATE products SET name = ?, price = ?, category = ? WHERE id = ?",
      [p.name, p.price, p.category, p.id]
    );
  },

  async countData(params) {
    const p = parseParamsPaginate(params);

    const [[{ total }]] = await db.execute(
      "SELECT COUNT(id) as total FROM products WHERE name LIKE ?",
      [`%${p.keyword}%`]
    );
    return total;
  },

  async countInventory() {
    const [[{ total }]] = await db.execute(
      "SELECT SUM(price * stock) as total FROM products"
    );
    return total;
  },

  async getAll(params) {
    const p = parseParamsPaginate(params);

    let query = `SELECT * FROM products WHERE name LIKE ?`;

    if (p.limit && p.offset) {
      query += ` LIMIT ${p.limit} OFFSET ${p.offset}`;
    }

    const [rows] = await db.execute(query, [`%${p.keyword}%`]);
    return rows;
  },

  async getLowStock(min_stock) {
    const [rows] = await db.execute(`SELECT * FROM products WHERE stock <= ?`, [
      min_stock,
    ]);
    return rows;
  },

  async findById(id) {
    const [rows] = await db.execute("SELECT * FROM products WHERE id=?", [id]);
    return rows[0];
  },

  async updateStock(id, stock) {
    await db.execute("UPDATE products SET stock=? WHERE id=?", [stock, id]);
  },

  async findByCategory(params, category) {
    const p = parseParamsPaginate(params);

    let query = `SELECT * FROM products WHERE category=? AND name LIKE ?`;

    if (p.limit && p.offset) {
      query = +` LIMIT ${p.limit} OFFSET ${p.offset}`;
    }

    const [rows] = await db.execute(query, [category, `%${p.keyword}%`]);
    return rows;
  },

  async getAllCategories() {
    const [rows] = await db.execute(
      "SELECT category FROM products GROUP BY category"
    );
    return rows;
  },
};
