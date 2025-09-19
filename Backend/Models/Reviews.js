const mongoose = require('mongoose')

const ReviewsInfo = new mongoose.Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
    name: String,
    point: Number,
    reviews: String
})

const ReviewsModel = mongoose.model("Reviews", ReviewsInfo)
module.exports = ReviewsModel