import React,{useContext} from 'react'
import { AccueilContext } from '../Context/AccueilContext'
import { useParams } from 'react-router-dom'
import Breadcrum from '../Components/Breadcrums/Breadcrum'
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay'
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox'
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts'
const Prdoduit = () => {
  
  const {all_product}=useContext(AccueilContext)
  
  const{productId}= useParams()

  const product= all_product.find((p)=>p.id=== Number(productId));

  console.log("Tous les produits :", all_product)
  console.log("ID recherché :", productId)
  console.log("Produit trouvé :", product)

  if (!product) {
    return <div>Produit non trouvé. Veuillez vérifier l'ID</div>
  }

  return (
    <div>
      <Breadcrum product={product} />
      <ProductDisplay product={product}/>
      <DescriptionBox/>
      <RelatedProducts/>
    </div>
  )
}

export default Prdoduit
