import React from 'react'
import { useEffect, useState} from 'react'
import '../Css/Item.css'
import axios from 'axios'
import { Link } from 'react-router-dom';

const Item = () => {
  const[items, setItems] = useState([])
  useEffect(() => {
        axios.get('http://localhost:3001/getItem')
        .then(response => setItems(response.data))
        .catch(error => console.error('Hata:', error));
  }, []);

  const cartAdd = (_id) => {
    axios.post(`http://localhost:3001/addCart/${_id}`)
    .then(res => {
      console.log(res.data)
    })
    .catch(err => console.log(err))
  }

  return (
    <div>
        <h2 className='item-header'>Ürün Listesi</h2>
        <div className="item-container">
            {items.map((item) => (
                  <div key={item._id} className="item-card">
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

export default Item