const mongoose = require('mongoose')

const CartInfo = new mongoose.Schema({
    image: String,
    name: String,
    price: Number,
    totalPay: String,
    piece: Number,
    size: String
})

const CartModel = mongoose.model("Cart", CartInfo)
module.exports = CartModel