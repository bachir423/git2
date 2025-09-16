import React,{useContext,useState} from 'react'
import './Navbar.css'
import logo from '../Assets/ecommerce_logo.avif'
import cart_logo from '../Assets/cart_logo.webp'
import { Link } from 'react-router-dom'
import { AccueilContext } from '../../Context/AccueilContext'

const Navbar = () => {
  const [menu,setMenu]=useState("shop");
  const {getTotalCartItems}=useContext(AccueilContext)
  return (
    <div className="navbar">
      <div className='nav-logo'>
<img src={logo} alt="" />
<p>BLACK DISCOUNT</p>

</div>

<ul className='nav-menu'>
<li onClick={()=>{setMenu("shop")}}><Link to='/' style={{textDecoration:'none'}}>Accueil</Link> {menu==="shop"?<hr/>:<></>}</li>
<li onClick={()=>{setMenu("mens")}}><Link to='/homme' style={{textDecoration:'none'}}>Homme</Link>{menu==="mens"?<hr/>:<></>}</li> 
<li onClick={()=>{setMenu("women")}}><Link to='/femme' style={{textDecoration:'none'}}>femme</Link>{menu==="women"?<hr/>:<></>}</li> 
<li onClick={()=>{setMenu("kids")}}><Link to='/enfant' style={{textDecoration:'none'}}>Enfants</Link>{menu==="kids"?<hr/>:<></>}</li>
</ul>

<div className='nav-login-cart'>

<Link to='/connexion'><button>Connexion</button></Link>
<Link to='panier'><img src={cart_logo} alt="" /></Link>
    <div className='nav-cart-count'>{getTotalCartItems()}</div>   
      </div>
    </div>
  )
}

export default Navbar
