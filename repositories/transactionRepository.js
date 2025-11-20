import { db } from "./../config/db.js";
import parseParamsPaginate from "./../utils/params.js";

export default {
  async insert(trx) {
    await db.execute(
      "INSERT INTO transactions (product_id, qty, type, customer_id, subtotal, date) VALUES (?,?,?,?,?,?)",
      [
        trx.product_id,
        trx.qty,
        trx.type,
        trx.customer_id,
        trx.subtotal,
        trx.date,
      ]
    );
  },

  async countData(params) {
    const p = parseParamsPaginate(params);

    const [[{ total }]] = await db.execute(
      "SELECT COUNT(id) as total FROM transactions WHERE type LIKE ?",
      [`%${p.keyword}%`]
    );
    return total;
  },

  async findById(id) {
    const [rows] = await db.execute(
      "SELECT t.*, p.name as product_name, u.name as customer_name FROM transactions t INNER JOIN products p ON p.id = t.product_id INNER JOIN users u ON u.id = t.customer_id WHERE id=?",
      [id]
    );
    return rows[0];
  },

  async getAll(params) {
    const p = parseParamsPaginate(params);

    let query = `SELECT t.*, p.name as product_name, u.name as customer_name FROM transactions t INNER JOIN products p ON p.id = t.product_id INNER JOIN users u ON u.id = t.customer_id`;

    if (p.limit && p.offset) {
      query += ` LIMIT ${p.limit} OFFSET ${p.offset}`;
    }

    const [rows] = await db.execute(query, [
      `%${p.keyword}%`,
      `%${p.keyword}%`,
    ]);
    return rows;
  },

  async findByProduct(productId) {
    const [rows] = await db.execute(
      "SELECT * FROM transactions WHERE product_id=?",
      [productId]
    );
    return rows;
  },
};
