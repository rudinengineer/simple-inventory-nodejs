import { db } from "../config/db.js";
import parseParamsPaginate from "../utils/params.js";

export default {
  async countData(params) {
    const p = parseParamsPaginate(params);

    const [[{ total }]] = await db.execute(
      "SELECT COUNT(id) as total FROM users WHERE role = 'customer' AND name LIKE ?",
      [`%${p.keyword}%`]
    );
    return total;
  },

  async getAll(params) {
    const p = parseParamsPaginate(params);

    let query = `SELECT * FROM users WHERE role = 'customer' AND name LIKE ?`;

    if (p.limit && p.offset) {
      query += ` LIMIT ${p.limit} OFFSET ${p.offset}`;
    }

    const [rows] = await db.execute(query, [`%${p.keyword}%`]);
    return rows;
  },
};
