import React from 'react'
import "./NewArrival.css"
import arrivaldata from "../../../../Newarrival"
import staricon from "../../assets/star_icon.png"
// import {Link} from "react-router-dom".
import {Link} from 'react-router-dom'
// console.log(arrivaldata);


const NewArrival = () => {
  return (
            <>
            <div className="arrival-container">
                  <h1 className='arrivalh1'>NEW ARRIVALS</h1>
                  <div className="arrival-content">
                  {arrivaldata.map((collection,index)=>{
                   return (   
                    
                        // <div key={index} className="arrival-item"> 
<Link to={`/product/${collection.id}`} key={index} className="arrival-item">                         
                            <img src={collection.image} className='arrival-img'  />
                            <h4>{collection.name}</h4>
                              <div className="stars">
                                <img src={staricon} alt="star" />
                                <img src={staricon} alt="star" />
                                <img src={staricon} alt="star" />
                                <img src={staricon} alt="star" />
                              </div>
              
                            <h6>${collection.price}</h6>
             {/* </div>  */}
           </Link>
          )
                  })}
                  </div>
            </div>
            </>
  )
}

export default NewArrival