const mongoose = require("mongoose")

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true
    }).then(() => console.log("Connected to DB"))

  } catch (error) {
    console.log(error.message);
  }
}

module.exports = connectDB