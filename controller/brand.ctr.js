const BrandSchema = require("../schema/brand.schema")

const getAllBrands = async (req, res) => {
  try {
    const brands = await BrandSchema.find()
    res.status(201).json(brands)
  } catch (error) {
    console.log(error.message);
  }
}

const addBrand = async (req, res) => {
  try {
    const {
      brand_name, price, tanning, motor, year, color, distance, gearbook, description, photo
    } = req.body

    await BrandSchema.create({ brand_name, price, tanning, motor, year, color, distance, gearbook, description, photo })
    res.status(201).json({
      message: "Added new brand"
    })
  } catch (error) {
    console.log(error.message);
  }
}

const getOneBrand = async (req, res) => {
  try {

  } catch (error) {
    console.log(error.message);
  }
}

const updateBrand = async (req, res) => {
  try {

  } catch (error) {
    console.log(error.message);
  }
}

const deleteBrand = async (req, res) => {
  try {

  } catch (error) {
    console.log(error.message);
  }
}

module.exports = {
  getAllBrands,
  addBrand,
  getOneBrand,
  updateBrand,
  deleteBrand
}