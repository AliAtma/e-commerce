import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../Css/Reviews.css'
import { useParams } from 'react-router-dom'

const Reviews = () => {
  const [activeTab, setActiveTab] = useState("description")
  const {productId} = useParams()
  const[reviews,setReviews]= useState([])
  const[name, setName] = useState()
  const[point,setPoint] = useState()
  const[reviewsText, setReviewsText] = useState("")

  useEffect(() => {
    axios.get(`http://localhost:3001/getReviews/${productId}`)
    .then(response => setReviews(response.data))
    .catch(error => console.error(error))
  })

  const reviewsAdd = (_id) =>{
    axios.post(`http://localhost:3001/addReviews/${productId}`, {name, point, reviews: reviewsText})
    .then(res => {console.log(res.data)
    setReviews(prev => [...prev, res.data])
    })
    .catch(err => console.log(err))
  }

  return (
    <div className='descriptionbox'>
      <div className='descriptionbox-navigator'>
        <div className={`descriptionbox-nav-box ${activeTab === "description" ? "" : "fade"}`} 
            onClick={() => setActiveTab("description")}>Description
        </div>
        <div className={`descriptionbox-nav-box ${activeTab === "reviews" ? "" : "fade"}`}
            onClick={() => setActiveTab("reviews")}>Reviews (122)
        </div>
      </div>
      <div className='descriptionbox-description'>
        {activeTab === "description" ? (
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
        ) : (
          <div>
            <div className='reviews-user'>
              <input className='reviews-name' placeholder='Name' onChange={(e) => setName(e.target.value)}></input>
              <select className='item-point' onChange={(e) => setPoint(e.target.value)}>
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
                <option value={4}>4</option>
                <option value={5}>5</option>
              </select>
              <input className='reviews-text' placeholder='Yorum Yazınız' onChange={(e) => setReviewsText(e.target.value)}></input>
              <button className='add-rev-btn' onClick={reviewsAdd}>Yorum Yap</button>
            </div>
            <h3>Kullanıcı Yorumları</h3>    
                {reviews.map((rev) => (
                <React.Fragment key={rev._id}>
                  <div className='rev-box'>
                    <p className='user-name'>{rev.name}</p>
                    <p className='user-point'>{rev.point}</p>
                    <p className='user-rev'>{rev.reviews}</p>
                  </div>  
                </React.Fragment>
                ))}
          </div>
        )}
      </div>
    </div>
  )
}
export default Reviews