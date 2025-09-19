const mongoose = require('mongoose')

const ItemInfo = new mongoose.Schema({
    image: String,
    image1: String,
    image2: String,
    image3: String,
    image4: String,
    name: String,
    oldprice: Number,
    price: Number,
    category: String,
    item : [{size: String, value: Number}]
})

const ItemModel = mongoose.model("item", ItemInfo)
module.exports = ItemModel