import React from 'react'
import '../Css/Footer.css'
const Footer = () => {
  return (
    <div className='footer'>
        <div className='footer-logo'>
            <p>Ashop</p>
        </div>
        <ul className='footer-menu'>
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
            <li>Shop</li>
            <li>Blog</li>
        </ul>
        <div className='contact'>
            <p className='contact-head'>Contact</p>
            <p>adress no:10 Istanbul/Turkey</p>
            <ul>
                <li>insta</li>
                <li>facebook</li>
            </ul>
        </div>
    </div>
  )
}

export default Footer