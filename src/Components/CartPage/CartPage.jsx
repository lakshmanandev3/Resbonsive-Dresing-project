import React, { useContext,useState } from "react";
import { CartContext } from "../Context/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cart, increaseQty, decreaseQty, removeFromCart}=useContext(CartContext);
  const subtotal = cart.reduce((acc,item)=>acc+item.old_new*item.qty, 0);
  const total = subtotal ;


  if (cart.length === 0) {
    return (
      <h2>Cart is Empty</h2>
    );
  }

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
        <div className="cart-details">
              <h3>{item.name}</h3>
              <p>Price: ${item.price}</p>
            <div className="qty-controls">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
            </div>
        <button className="remove-btn" onClick={()=>removeFromCart(item.id)}>Remove</button>
        </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Cart Summary</h3>
        <p>Subtotal:</p>
         <p>Discount: </p>
        <h2>Total: </h2>

        <div className="promo-section">
          <input type="text" placeholder="Enter promo code"/>
          <button>Apply</button>
        </div>
        <button className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
