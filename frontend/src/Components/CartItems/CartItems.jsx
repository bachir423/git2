import React, { useContext } from "react";
import "./CartItems.css";
import { AccueilContext } from "../../Context/AccueilContext";
import remove_icon from "../Assets/cart_cross_icon.png";

const CartItems = () => {
  const { getTotalCartAmount,all_product, cartItems, removeFromCart } = useContext(AccueilContext);

  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {all_product.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div key={e.id}>
              <div className="cartitems-format cartitems-format-main">
                <img src={e.image} alt={e.name} className="carticon-product-icon" />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className="cartitems-quantity">{cartItems[e.id]}</button>
                <p>${(e.new_price * cartItems[e.id]).toFixed(2)}</p>
                <img
                  src={remove_icon} className='cartitems-remove-icon'
                  onClick={() => removeFromCart(e.id)}
                  alt="Remove"
                  
                />
              </div>
              <hr />
            </div>
          );
        } else {
          return null; // Important : Retourner null si le produit n'est pas dans le panier
        }
      })}

      <div className="cartitems-down">
        <div className="cartitems-total">
        <h1>cart totals</h1>
        <div>
        <div className="cartitems-total-item">
        <p>Subtotal</p>
        <p>${getTotalCartAmount()}</p>
        </div>
        <hr />
        <div className="cartitems-total-item">
          <p>Frais de port</p>
          <p>gratuit</p>
        </div>  
        <hr />
        <div className="cartitems-total-item">
          <h3>Total</h3>
          <h3>${getTotalCartAmount()}</h3>
        </div>
        </div>
        <button className="btn-payer">Procéder au paiement</button>
      </div>
<div className="cartitems-promocode">
        <p>si vous avez un code promo,entrez le ici</p>
        <div className="cartitems-promobox">
          <input placeholder="promo code" type="text" />
          <button> Valider</button>
        </div>
      </div> 
      </div>
      </div>
     
  );
};

export default CartItems;