import React from 'react'
import "./Page1.css"
import leftimage from "../../assets/boys (2).jpeg"

const Page1 = () => {
  return (
    <>
    <div className="page1-container">
         <div className="left-page">
            <div className="left-page-header">
                <h1>FIND CLOTHS</h1><h1> THAT MATCHES</h1><h1> YOUR STYLE</h1>
                <p>BROWSE THROUGH OUR DELIVER RANGE OF MEDICULOSLY OUR CRAFTED CARMENTS</p>
                <button className='page1-button'>SHOP NOW</button>
            </div>
            <div className="left-page-comp">
                <div className="left-page-content">2000+ <p>INTERNATIONAL BRANDS</p></div>
                <div className="left-page-content">3000+ <p>HIGH-QUALITY</p></div>
                <div className="left-page-content">4000+ <p>HAPPY CUSTOMERS</p></div>
            </div>
         </div>
         <div className="right-page">
            <img className="page1-left-img" src={leftimage} alt="" />
         </div>
    </div>
    <div className="page1-footer">
        <h2>PRADA</h2>
        <h2>ZUKKI</h2>
        <h2>AJXF</h2>
        <h2>AJD</h2>
    </div>
    </>
  )
}

export default Page1