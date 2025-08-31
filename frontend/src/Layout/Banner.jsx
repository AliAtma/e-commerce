import React from 'react'
import car from '../Assets/car1.jpg'
import '../Css/Banner.css'
import foto1 from '../Assets/foto1.png'
import foto2 from '../Assets/foto2.jpg'
import foto3 from '../Assets/foto3.jpg'



const Banner = () => {
  return (
    <section className='container'>
        <div className='slider-wrapper'>
            <div className='slider'>
                <img id='slide-1' src={foto1}></img>
                <img id='slide-2' src={foto2}></img>
                <img id='slide-3' src={foto3}></img>
            </div>
            <div className='slider-nav'>
                <a href='#slide-1'></a>
                <a href='#slide-2'></a>
                <a href='#slide-3'></a>
            </div>
        </div>
    </section>
  )
}

export default Banner