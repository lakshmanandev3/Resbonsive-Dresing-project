
import React, { useContext } from "react";
import selldata from "../../../TopSelling"
import staricon from "../../assets/star_icon.png";
import stardullicon from "../../assets/star_dull_icon.png";
// import "./ProductDetail.css";
import "./SellDetail.css"
import { useParams } from "react-router-dom";
import  {CartContext}  from "../Context/CartContext";


const SellDetail = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = selldata.find((item) => item.id == id);


  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="selldetails">
      <div className="selldetail-left">
        <div className="selldetail-img-list">
          <img src={product.image  } alt="" />
          <img src={product.image } alt="" />
          <img src={product.image } alt="" />
          <img src={product.image } alt="" />
        </div>
        <div className="selldetail-img">
          <img
            className="selldetail-main-img"
            src={product.image}
            alt=""
          />
        </div>
      </div>

      <div className="selldetail-right">
        <h1>{product.name}</h1>
        <div className="selldetail-right-stars">
          <img src={staricon} alt="" />
          <img src={staricon} alt="" />
          <img src={staricon} alt="" />
          <img src={staricon} alt="" />
          <img src={stardullicon} alt="" />
          <p>{122}</p>
        </div>
        <div className="selldetail-right-prices">
          <div className="selldetail-right-price-old">
            ${product.old_price}
          </div>
          <div className="selldetail-right-price-new">
            ${product.old_new}
          </div>
        </div>
        <div className="selldetail-right-description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores,
          consequatur dolores aliquam animi iste facilis enim optio laborum
          quasi est omnis perferendis, cupiditate sapiente consectetur modi sint
          veniam aliquid maxime.
        </div>
        <div className="selldetail-right-size">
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

        <p className="selldetail-right-category">
          <span>Tags:</span> Modern, Latest
        </p>
      </div>
    </div>
  );
};

export default SellDetail;

