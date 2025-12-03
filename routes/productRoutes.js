const express=require("express")
const { requireSignIn, isAdmin } = require("../middlewares/authMiddleware")
const { createProductController, getAllProductsController, getSingleProductController, getProductPhotoController, deleteProductController, updateProductController, filterProductController, searchProductController } = require("../controllers/productControllers")
const formidable=require("express-formidable")
const router=express.Router()

router.post("/create-product",requireSignIn,isAdmin,formidable(),createProductController)
router.get("/all-products",getAllProductsController)
router.get("/single-product/:slug",getSingleProductController)
router.get("/product-photo/:pid",getProductPhotoController)
router.delete("/delete-product/:pid",requireSignIn,isAdmin,deleteProductController)
router.put("/update-product/:pid",requireSignIn,isAdmin,formidable(),updateProductController)
router.post("/filter-product",filterProductController)
router.get("/search-products/:key",searchProductController)

module.exports=router