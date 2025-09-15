const { Router } = require("express")
const { getAllBrands, getOneBrand, addBrand, updateBrand, deleteBrand } = require("../controller/brand.ctr")

const brandRouter = Router()

brandRouter.get("/get_all_brands", getAllBrands)
brandRouter.get("/get_one_brand/:id", getOneBrand)
brandRouter.post("/add_brand", addBrand)
brandRouter.put("/update_brand", updateBrand)
brandRouter.get("/delete_brand", deleteBrand)

module.exports = brandRouter