import React from 'react'
import "./TopSelling.css"
import staricon from "../../assets/star_icon.png"
import Sellings from '../../../TopSelling'
import { Link } from 'react-router-dom'
const TopSelling = () => {
  return (

    <> <div className="sell-container">
                      <h1 className='sellh1'>TOP SELLINGS</h1>
                      <div className="sell-content">
                      {Sellings.map((collection,i)=>{
                       return (   
                    <Link to={`/sell/${collection.id}`} key={i} className='sell-item'>         
                                <img src={collection.image} className='sell-img'  />
                                <h4>{collection.name}</h4>
                                  <div className="stars">
                                    <img src={staricon} alt="star" />
                                    <img src={staricon} alt="star" />
                                    <img src={staricon} alt="star" />
                                    <img src={staricon} alt="star" />
                                  </div>
                  
                                <h6>${collection.price}</h6>
               </Link> 
              )
                      })}
                      </div>
                </div></>
  )
}

export default TopSelling