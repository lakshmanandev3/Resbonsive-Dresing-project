import React from 'react'
// import ProductDetail from ""
import ProductDetail from "../ProductDetails/ProductDetail"
import NewArrival from '../NewArrivals/NewArrival'
import Describtion from "../Describtion/Describtion"
import Review from '../Review/Review'
const ProductPage = () => {
  return (
    <div>
        <ProductDetail/>
        <Describtion/>
        <Review/>
        <NewArrival/>
    </div>
  )
}

export default ProductPage