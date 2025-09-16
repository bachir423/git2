import React from 'react'
import './CSS/ConnexionInscription.css'
const ConnexionInscription = () => {
  return (
    <div className='connexioninscription'>
      <div className="connexioninscription-container">
        <h1>Inscription</h1>
        <div className="connexioninscription-champs">
          <input type="text" placeholder='Votre prénom' />
          <input type="text" placeholder='Votre Email' />
          <input type="password" placeholder='Mot de passe' />
        </div>
        <button>Continue</button>
        <p className="connexioninscription-connexion">Already have an acount?<span>Connectez-vous ici</span></p>
          
          <div className="connexioninscription-accepter">
            <input type="checkbox" name="" id="" />
            <p>En continuant, j'accepte l'utilisation des données personelles</p>
          </div>
      </div>

    </div>
  )
}

export default ConnexionInscription

