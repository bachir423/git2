import React from 'react'
import './NewsLetter.css'

const NewsLetter = () => {
  return (
    <div className='newsletter'>
      <h1>OFFRES EXCLUSIVES PAR EMAIL</h1>
      <p>inscrivez-vous a la news Letter pour etre averti</p>
      <div>
        <input type="email" placeholder='votre adresse mail principale' />
        <button>S'inscrire</button>
      </div>
    </div>
  )
}

export default NewsLetter
