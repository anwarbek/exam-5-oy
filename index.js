const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db.config")
const brandRouter = require("./router/brand.routes")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 3000
app.use(cors())
app.use(express.json())

connectDB()

// router
app.use(brandRouter)

app.listen(PORT, () => {
  console.log("Server is running at: " + PORT);
})