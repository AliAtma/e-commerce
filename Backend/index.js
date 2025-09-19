const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express();
const AccountModel = require('./Models/Account.js')
const ItemModel = require('./Models/Item.js');
const CartModel = require('./Models/Cart.js');
const ReviewsModel = require('./Models/Reviews.js');

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/commerce', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

app.post('/add' , (req, res) => {
    const {name, mail, password} = req.body
    AccountModel.create({
        name: name,
        mail: mail,
        password: password
    })
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.post('/addCart/:id', async(req, res) => {
    const {id} = req.params;
    const {size}= req.body;
    try {
        const product = await ItemModel.findById(id)
        if(!product){
            return res.status(404).json({error: 'ürün bulunamadı'});
        }

        const cartItem = await CartModel.create({
        productId: id,
        image: product.image,
        name: product.name,
        price: product.price,
        piece: 1,
        size: size
    });
    
    res.json(cartItem)

    } catch(err){
        res.status(505).json({error: err.mesage})
    }
});

/* app.post('/addItem', (req, res) => {
    const {image,image1,image2,image3,image4, name, price, category, item} = req.body
    ItemModel.create({
        image: image,
        image1: image1,
        image2: image2,
        image3: image3,
        image4: image4,
        name: name,
        price: price,
        category: category,
        item
    })
    .then(result => {
        const piece = 0;
        if(result){
            if(result.name === name && result.item.size === item.size){
                piece += 1;
                result.item.value = piece;
                res.json(result)
            }
        }})
    .catch(err => res.json(err))
})
 */
app.post('/addReviews/:id', (req,res) =>{
    const {id} = req.params
    const {name, point, reviews} = req.body
    ReviewsModel.create({
        productId: id,
        name,
        point,
        reviews
    })
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.post('/addItem', async (req, res) => {
    try{
    const {image,image1,image2,image3,image4, name, price, category, item} = req.body
    const size = item[0].size
    let product = await ItemModel.findOne({name: name})

    if(product){
        const sizeFind =product.item.find(i => i.size === size)
        
        if(sizeFind){
            product = await ItemModel.findOneAndUpdate(
                {_id: product._id, "item.size": size},
                {$inc: {"item.$.value": 1} },
                {new: true}
            )
        }else{
            product = await ItemModel.findByIdAndUpdate(
                product._id,
                {$push: {item: {size: size, value:1}}},
                {new: true}
            )
        }
        return res.json(product)
    }else{
        const newItem = await ItemModel.create({
            image,
            image1,
            image2,
            image3,
            image4,
            name,
            price,
            category,
            item
        })
        return res.json(newItem)
    }
    }catch (err) {
        console.error(err)
    }
})

app.post('/login', (req, res) => {
    const {mail, password} = req.body
    AccountModel.findOne({mail: mail})
    .then(user => {
        if(user) {
               if(user.password === password){
                res.json("success")
               } else {
                res.json("password incorrect")
               } 
            } else {
                res.json("Mail incorrect")
        }
    })
})

app.get('/get', async (req, res) => {
    const accs = await AccountModel.find();
    res.json(accs)
})

app.get('/getItem', async (req, res)=>{
    const items = await ItemModel.find();
    res.json(items)
})

app.get('/getCart', async (req, res) => {
    const carts = await CartModel.find();
    res.json(carts)
})

app.get('/getReviews/:id', async (req, res) => {
    const {id} = req.params
    const rev = await ReviewsModel.find({productId: id});
    res.json(rev)
})

app.put('/updateCart/:id', (req, res) =>{
    const {id} = req.params
    const {piece} = req.body
    CartModel.findByIdAndUpdate(id, {piece}, {new:true})
    .then(updatedItem => res.json(updatedItem))
    .catch(err => res.json(err))
})

app.put('/update/:id', (req, res) =>{
    const {id} = req.params
    const {image, image1, image2, image3, image4, name, price, category, size} = req.body
    ItemModel.findByIdAndUpdate(id, {image, image1, image2, image3, image4, name, price, category, size}, {new:true})
    .then(updatedItem => res.json(updatedItem))
    .catch(err => res.json(err))
})

app.delete('/delete/:id', (req, res) =>{
    const {id} = req.params
    ItemModel.findByIdAndDelete(id)
    .then(deletedItem => res.json(deletedItem))
    .catch(err => res.json(err))
})

app.delete('/deleteCart/:id', (req, res) =>{
    const {id} = req.params
    CartModel.findByIdAndDelete(id)
    .then(deletedItem => res.json(deletedItem))
    .catch(err => res.json(err))
})

app.listen(3001, () => {
    console.log("Server is Running")
})