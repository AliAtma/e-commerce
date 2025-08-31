import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import '../Css/ShopCategory.css'
import { Link } from 'react-router-dom';

const ShopCategory = () => {

    const[items, setItems] = useState([])
    const { category } = useParams()
  
    useEffect(() => {
        axios.get('http://localhost:3001/getItem')
        .then(response => setItems(response.data))
        .catch(error => console.error('Hata:', error))
    }, [])

    const filteredItems = items.filter(item => item.category === category)

    const cartAdd = (_id) => {
        axios.post(`http://localhost:3001/addCart/${_id}`)
        .then(res => {
        console.log(res.data)
        })
        .catch(err => console.log(err))
    }

    return (
    <div className='item-box'>
        <h2 className='category-header'>{category.toUpperCase()} Kategorisi</h2>
        <div className='item-container'>
            {filteredItems.map((item) => (
                <div key={item._id} className='item-card'>
                    <Link to={`/product/${item._id}`}><img src={item.image} alt={item.name} className="item-image" /></Link>
                    <h3>{item.name}</h3>
                    <p>{item.price} TL</p>
                    <button onClick={() => cartAdd(item._id)}>Satın Al</button>
                </div>
            ))}
        </div>
    </div>
  )
}

export default ShopCategory