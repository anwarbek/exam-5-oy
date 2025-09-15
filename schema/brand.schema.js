const { Schema, model } = require("mongoose");

const Brand = new Schema({
  brand_name: {
    type: String,
    allowNull: false
  },
  price: {
    type: Number,
    allowNull: false
  },
  tanning: {
    type: Number,
    allowNull: false
  },
  motor: {
    type: Number,
    allowNull: false
  },
  year: {
    type: Number,
    allowNull: false
  },
  color: {
    type: Number,
    allowNull: false
  },
  distance: {
    type: Number,
    allowNull: false
  },
  gearbook: {
    type: Number,
    allowNull: false
  },
  description: {
    type: Number,
    allowNull: false
  },
  photo: {
    type: String,
    allowNull: false
  },
}, {
  versionKey: false
}
)

const BrandSchema = model("Brand", Brand)
module.exports = BrandSchema