import React from 'react'
import TopSelling from '../TopSelling/TopSelling'
import Describtion from '../Describtion/Describtion'
import Review from '../Review/Review'
import SellDetail from '../SellDetail/SellDetail'
// import ProductDetail from '../ProductDetails/ProductDetail'
// import SellPage from "../SellPage/SellPage"

const SellPage = () => {
  return (
    <>
    <SellDetail/>
    <Describtion/>
    <Review/>
    <TopSelling/>
    
    </>
  )
}

export default SellPage