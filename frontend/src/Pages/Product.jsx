import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import '../Css/Product.css'
import star from '../Assets/star.png'
import Select from 'react-select'

const Product = () => {

  const[items, setItems] = useState([])
  const { productId } = useParams()
  const [color, setColor] = useState("white")
  const click = color => {
    setColor("green")
  }
  const sizes = [
    { value: "S", label: "S"},
    { value: "M", label: "M"},
    { value: "L", label: "L"},
    { value: "XL", label: "XL"},
  ]
    useEffect(() => {
        axios.get('http://localhost:3001/getItem')
        .then(response => setItems(response.data))
        .catch(error => console.error('Hata:', error))
    }, [])
    
    const cartAdd = (_id) => {
        axios.post(`http://localhost:3001/addCart/${_id}`)
        .then(res => {
        console.log(res.data)
        })
        .catch(err => console.log(err))
    }

    const filteredItems = items.filter(item => item._id === productId)

  return (
    <>
     {filteredItems.length > 0 && (
      <div className='breadcrum'>
        Home {'>'} SHOP {'>'} {filteredItems[0].category} {'>'} {filteredItems[0].name}
      </div>
    )}
    <div className='productdisplay'>
      {filteredItems.map((item) => (
        <React.Fragment key={item._id}>
          <div className='productdisplay-left'>
            <div className='productdisplay-img-list'>
              <img src={item.image1} alt=''></img>
              <img src={item.image2} alt=''></img>
              <img src={item.image3} alt=''></img>
              <img src={item.image4} alt=''></img>
            </div>
            <div className='productdisplay-img'>
              <img className='productdisplay-main-img' src={item.image} alt=''></img>
            </div>
          </div>
          <div className='productdisplay-right'>
            <h1>{item.name}</h1>
            <div className='productdisplay-right-stars'>
              <img src={star} alt=''></img>
              <img src={star} alt=''></img>
              <img src={star} alt=''></img>
              <img src={star} alt=''></img>
              <img src={star} alt=''></img>
              <p>(122)</p>
            </div>
            <div className='productdisplay-right-description'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa asperiores doloremque illum consequatur, ratione quaerat esse debitis nam, modi architecto excepturi exercitationem nostrum consectetur rerum ducimus harum, quia eaque dolores!
            </div>
            <div className='productdisplay-right-prices'>
              <div className='productdisplay-right-price-old'>Fiyat: 5₺</div>
              <div className='productdisplay-right-price-new'>Fiyat:{item.price}₺</div>
            </div>
            <div className='productdisplay-right-size'>
              <h1>Select Size</h1>
              <div className='productdisplay-right-sizes'>
                <select className='select-size'>
                  <option value={"S"}>S</option>
                  <option value={"M"}>M</option>
                  <option value={"L"}>L</option>
                  <option value={"XL"}>XL</option>
                </select>
              </div>
            </div>
            <button className='add-to-cart-btn' onClick={() => cartAdd(item._id)}>Add to Cart</button>
            <p className='product-display-category'><span>Category :</span>{item.category}, T-Shirt, Crop Top</p>
            <p className='product-display-category'><span>Tags :</span> Modern, Latest</p>
          </div>
        </React.Fragment>
      ))}
    </div>
    <div className='descriptionbox'>
      <div className='descriptionbox-navigator'>
        <div className='descriptionbox-nav-box'>Description</div>
        <div className='descriptionbox-nav-box fade'>Reviews (122)</div>
      </div>
      <div className='descriptionbox-description'>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit...
      </div>
    </div>
  </>
  )
}

export default Product