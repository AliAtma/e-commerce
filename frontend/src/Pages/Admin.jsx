import React, { useEffect, useState } from 'react'
import '../Css/Admin.css'
import axios from 'axios'

const Admin = () => {
  const[image, setImage]= useState()
  const[image1, setImage1]= useState()
  const[image2, setImage2]= useState()
  const[image3, setImage3]= useState()
  const[image4, setImage4]= useState()
  const[name, setName]= useState()
  const[price, setPrice]= useState()
  const[category, setCategory]= useState()
  const[size, setSize]= useState()

  const[items, setItems]= useState([])
  const[editItemId, setEditItemId]= useState(null)
  const[editForm, setEditForm]= useState({
    image: '',
    image1: '',
    image2: '',
    image3: '',
    image4: '',
    name: '',
    oldprice: price,
    price: '',
    category: '',
    size: ''
  })

  
  const itemAdd = () =>{
    axios.post('http://localhost:3001/addItem', {image, image1, image2, image3, image4, name, price, category, size})
    .then(result => console.log(result))
    .catch(err => console.log(err))
  }

  useEffect(() => {
    axios.get('http://localhost:3001/getItem')
    .then(response => setItems(response.data))
    .catch(error => console.log(error))
  })

  const handleEditClick = (item) => {
    if(editItemId === item._id) {
      setEditItemId(null)
    }else{
      setEditItemId(item._id)
      setEditForm({
        image: item.image,
        image1: item.image1,
        image2: item.image2,
        image3: item.image3,
        image4: item.image4,
        name: item.name,
        oldprice: price,
        price: item.price,
        category: item.category,
        size: item.size
      })
    }
  }

  const handleSave = (_id) => {
    axios.put(`http://localhost:3001/update/${_id}`, {
      image: editForm.image,
      image1: editForm.image1,
      image2: editForm.image2,
      image3: editForm.image3,
      image4: editForm.image4,
      name: editForm.name,
      price: editForm.price,
      category: editForm.category,
      size: editForm.size
    })
    .then(res => {
      const updatedItem = res.data
      setItems(items.map(item => item._id === _id ? updatedItem: item))
      setEditItemId(null)
    })
    .catch(err => console.log(err))
  }

  const handleDelete = (_id) => {
    axios.delete(`http://localhost:3001/delete/${_id}`, {
      image: editForm.image,
      image1: editForm.image1,
      image2: editForm.image2,
      image3: editForm.image3,
      image4: editForm.image4,
      name: editForm.name,
      price: editForm.price,
      category: editForm.category,
      size: editForm.size
    })
    .then(res => {
      const deletedItem = res.data
      setItems(items.map(item => item._id === _id ? deletedItem: item))
      setEditItemId(null)
    })
    .catch(err => console.log(err))
  }

  return (
    <div>
      <div className='add-form-inline'>
        <input type='text' placeholder='Ana Resim URL' onChange={(e) => setImage(e.target.value)}></input>
        <input type='text' placeholder='2. Resim URL' onChange={(e) => setImage1(e.target.value)}></input>
        <input type='text' placeholder='3. Resim URL' onChange={(e) => setImage2(e.target.value)}></input>
        <input type='text' placeholder='4. Resim URL' onChange={(e) => setImage3(e.target.value)}></input>
        <input type='text' placeholder='5. Resim URL' onChange={(e) => setImage4(e.target.value)}></input>
        <input type='text' placeholder='Ürün Adı' onChange={(e) => setName(e.target.value)}></input>
        <input type='text' placeholder='Ürün Fiyatı' onChange={(e) => setPrice(e.target.value)}></input>
        <input type='text' placeholder='Kategori' onChange={(e) => setCategory(e.target.value)}></input>
        <input type='text' placeholder='Beden' onChange={(e) => setSize(e.target.value)}></input>
        <button onClick={itemAdd}>Ekle</button>
      </div>
      <div className='product-container'>
        {items.map((item) => (
          <React.Fragment key={item._id}>
            <div className='item-line'>
              <div className='item-details'>
                <img src={item.image}></img>
                <h3>{item.name}</h3>
                <p>{item.price}TL</p>
                <p>{item.category}</p>
              </div>
              <div className='item-actions'>
                <button onClick={() => handleEditClick(item)}>Düzenle</button>
                <button onClick={() => handleDelete(item._id)}>Sil</button>
              </div>
            </div>
            {editItemId === item._id && (
              <div className='edit-form'>
                <input type='text' placeholder={editForm.image} onChange={e => setEditForm({ ...editForm, image: e.target.value})}></input>
                <input type='text' placeholder={editForm.image1} onChange={e => setEditForm({ ...editForm, image1: e.target.value})}></input>
                <input type='text' placeholder={editForm.image2} onChange={e => setEditForm({ ...editForm, image2: e.target.value})}></input>
                <input type='text' placeholder={editForm.image3} onChange={e => setEditForm({ ...editForm, image3: e.target.value})}></input>
                <input type='text' placeholder={editForm.image4} onChange={e => setEditForm({ ...editForm, image4: e.target.value})}></input>
                <input type='text' placeholder={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value})}></input>
                <input type='text' placeholder={editForm.price} onChange={e => setEditForm({ ...editForm, price: e.target.value})}></input>
                <input type='text' placeholder={editForm.category} onChange={e => setEditForm({ ...editForm, category: e.target.value})}></input>
                <input type='text' placeholder={editForm.size} onChange={e => setEditForm({ ...editForm, size: e.target.value})}></input>
                <button onClick={() => handleSave(item._id)}>Kaydet</button>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default Admin