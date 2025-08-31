const mongoose = require('mongoose')

const AccountInfo = new mongoose.Schema({
    name: String,
    mail: String,
    password: String
})

const AccountModel = mongoose.model("account", AccountInfo)
module.exports = AccountModel