import { InventoryManager } from "./../core/InventoryManager.js";
import productRepository from "./../repositories/productRepository.js";
import bodyParser from "./../utils/bodyParser.js";

export default async function productRoutes(req, res) {
  const manager = new InventoryManager();

  /* Create Products */
  if (req.method === "POST" && req.url === "/products") {
    const body = await bodyParser(req);

    /* Validation Request */
    let errors = {};
    if (!body.name) errors["name"] = "field is required";
    if (!body.price) errors["price"] = "field is required";
    if (!body.stock) errors["stock"] = "field is required";
    if (!body.category) errors["category"] = "field is required";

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

    await manager.addProduct(body.name, body.price, body.stock, body.category);

    return res.end(
      JSON.stringify({
        status: true,
        message: "Product added",
      })
    );
  }

  /* Get Categories */
  if (req.method === "GET" && req.url.startsWith("/products/categories")) {
    const categories = await productRepository.getAllCategories();

    return res.end(
      JSON.stringify({
        status: true,
        data: categories,
      })
    );
  }

  /* Get Products */
  if (req.method === "GET" && req.url.startsWith("/products")) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const category = url.searchParams.get("category");

    const params = {
      offset: url.searchParams.get("offset"),
      limit: url.searchParams.get("limit"),
      current_page: url.searchParams.get("current_page"),
      pagesize: url.searchParams.get("pagesize"),
      search: url.searchParams.get("search"),
    };

    const products = category
      ? await manager.getProductsByCategory(params, category)
      : await productRepository.getAll(params);

    const totalData = await productRepository.countData(params);

    return res.end(
      JSON.stringify({
        status: true,
        data: products,
        total_data: totalData,
      })
    );
  }

  /* Update Product */
  if (req.method === "PUT" && req.url.startsWith("/products/")) {
    const id = req.url.split("/")[2];
    const body = await bodyParser(req);

    /* Find Product */
    const exists = await productRepository.findById(id);
    if (!exists) throw new Error("Product not found");

    /* Validation Request */
    let errors = {};
    if (!body.name) errors["name"] = "field is required";
    if (!body.price) errors["price"] = "field is required";
    if (!body.category) errors["category"] = "field is required";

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

    await manager.editProduct(id, body.name, body.price, body.category);

    return res.end(
      JSON.stringify({
        status: true,
        message: "Product updated",
      })
    );
  }
}
