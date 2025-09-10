
import React, { useContext } from "react";
import arrivaldata from "../../../../Newarrival";
import staricon from "../../assets/star_icon.png";
import stardullicon from "../../assets/star_dull_icon.png";
import "./ProductDetail.css";
import { useParams } from "react-router-dom";
import  {CartContext}  from "../Context/CartContext";
// import  CartContext  from "../../Context/CartContext";


const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = arrivaldata.find((item) => item.id == id);


  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="productdetails">
      <div className="productdetail-left">
        <div className="productdetail-img-list">
          <img src={product.image  } alt="" />
          <img src={product.image } alt="" />
          <img src={product.image } alt="" />
          <img src={product.image } alt="" />
        </div>
        <div className="productdetail-img">
          <img
            className="productdetail-main-img"
            src={product.image}
            alt=""
          />
        </div>
      </div>

      <div className="productdetail-right">
        <h1>{product.name}</h1>
        <div className="productdetail-right-stars">
          <img src={staricon} alt="" />
          <img src={staricon} alt="" />
          <img src={staricon} alt="" />
          <img src={staricon} alt="" />
          <img src={stardullicon} alt="" />
          <p>{122}</p>
        </div>
        <div className="productdetail-right-prices">
          <div className="productdetail-right-price-old">
            ${product.old_price}
          </div>
          <div className="productdetail-right-price-new">
            ${product.old_new}
          </div>
        </div>
        <div className="productdetail-right-description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores,
          consequatur dolores aliquam animi iste facilis enim optio laborum
          quasi est omnis perferendis, cupiditate sapiente consectetur modi sint
          veniam aliquid maxime.
        </div>
        <div className="productdetail-right-size">
          <h1>Select Size</h1>
          <div className="sizes">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>

       
        <button onClick={() => addToCart(product)}>Add to Cart</button>

        <p className="productdetail-right-category">
          <span>Tags:</span> Modern, Latest
        </p>
      </div>
    </div>
  );
};

export default ProductDetail;

