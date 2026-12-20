import {
  createProduct,
  deleteProduct,
  getAllApprovedProducts,
  getAllProducts,
  getPendingProducts,
  getProductByCategoryName,
  getProductById,
} from "../models/products.Model.js";

export const createProductController = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      stock,
      image_url,
      category_id,
    } = req.body;

    const created_by = req.user.id
    let status = "pending";
    const role = req.user.role;
    if (role === "admin") {
      status = "approved";
    }
    const product = await createProduct({
      name,
      description,
      price,
      stock,
      image_url,
      category_id,
      created_by,
      status,
    });

    if (!product) {
      return res
        .status(500)
        .json({ message: "could not create product, try again later" });
    }
    return res
      .status(201)
      .json({ message: "product created successfully", product });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};
export const getAllProductsController = async (req, res) => {
  try {
    const products = await getAllProducts();
    if (products.length === 0) {
      return res
        .status(200)
        .json({ message: "no products yet. ", products: [] });
    }
    return res.status(200).json({ message: " products get. ", products });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};
export const getAllApprovedProductsController = async (req, res) => {
  try {
    const products = await getAllApprovedProducts();
    if (products.length === 0) {
      return res
        .status(200)
        .json({ message: "no products yet. ", products: [] });
    }
    return res.status(200).json({ message: " products get. ", products });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};
export const getProductByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await getProductById(id);
    if (!product) {
      return res.status(404).json({ message: "product is not found!" });
    }
    return res.status(200).json({ message: " products found. ", product });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};
export const getProductByCategoryNameController = async (req, res) => {
  try {
    const { name } = req.params;
    console.log(name);

    const products = await getProductByCategoryName(name);
    console.log(products);

    if (products.length === 0) {
      return res.status(200).json({ message: "no products forthis category" });
    }
    return res.status(200).json({ message: " products found. ", products });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};
export const deleteProductController = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);

    const product = await getProductById(id);
    if (!product) {
      return res.status(404).json({ message: "product is not found!" });
    }
    const deleted = await deleteProduct(id);
    if (!deleted) {
      return res
        .status(500)
        .json({ message: "something went wrong while deleteing poducts" });
    }
    return res.status(200).json({ message: " product deleted " });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};
export const getPendingProductsController = async (req, res) => {
  try {
    const products = await getPendingProducts()
    if (products.length === 0) {
      return res.status(200).json({ message: "no pending productrs", products: [] })
    }
    return res.status(200).json({ message: "there are", products })
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: "internal server error" })
  }
}