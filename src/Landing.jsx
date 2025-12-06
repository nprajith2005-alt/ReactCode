import React from 'react'
import '../src/landing.css'

const Landing = () => {
  return (
   <div className="container-fluid">
   <section className='section'>
        <div className='col-6'>
        
        <h1>We are Digital<br />
        Agency.</h1>
        <p>Lorem ipsum dolor sit, amet consectetur 
             adipisicing elit. <br /> Officia tenetur in non quisquam  quasi autem natus delectus nemo,  soluta <br /> dolorum vitae libero necessitatibus,  at illum? Enim dolorem impedit ex perspiciatis?</p>
        <button className='btn'>Get Started</button>

        <div className='col-6'>
            <img src="https://images.pexels.com/photos/3778619/pexels-photo-3778619.jpeg?cs=srgb&dl=pexels-polina-zimmerman-3778619.jpg&fm=jpg" alt="Office.jpg" />
            <div className='box'>
                <p>Friends ,Such as we desire,are dreams and fables.Friendship demands the ability to do without it.</p>
                <span>Ralph Waldo Emerson</span>
            </div>
        </div>
    </div>
    </section>
    </div>
  )
}

export default Landing