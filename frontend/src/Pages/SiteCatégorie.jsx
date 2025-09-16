import React,{useContext} from 'react'
import './CSS/SiteCatégorie.css'
import {AccueilContext} from '../Context/AccueilContext'
import dropdown_icon from '../Components/Assets/dropdown_icon.png'
import Item from '../Components/Item/Item'

const SiteCatégorie = (props) => {
  const {all_product}=useContext(AccueilContext);

  return (
    <div className='site-catégorie'>
      <img className="sitecatégorie-banner" src={props.banner}  alt="" />
      <div className='sitecatégorie-indexSort'>
       <p>
        <span>Showing 1-12</span> out of 36 products
       </p>
       <div className="sitecatégorie-sort">
        Sort by <img src={dropdown_icon} alt="" />
       </div>
      </div>
      <div className="sitecategorie-produits">
        {all_product.map((item)=>{
        if(props.categorie===item.category){
          return <Item key={item.id} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
        }else{
          return null;
        }
        })}
      </div>
      <div className="sitecategorie-loadmore">
        <button>Explore More</button>
      </div>
    </div>
  )
}

export default SiteCatégorie
