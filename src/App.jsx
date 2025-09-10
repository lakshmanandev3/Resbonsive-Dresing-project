import BrowseStyle from "./Components/BrowseStyle/BrowseStyle"
import Footer from "./Components/Footer/Footer"
import Navbar from "./Components/Navbar/Navbar"
import NewArrival from "./Components/NewArrivals/NewArrival"
import Page1 from "./Components/Page1/Page1"
import ProductDetail from "./Components/ProductDetails/ProductDetail"
import Review from "./Components/Review/Review"
import TopSelling from "./Components/TopSelling/TopSelling"
import {Link, Route, Router, Routes} from "react-router-dom"
// import ProductPage from "../ProductPage"
import ProductPage from "./Components/ProductPage/ProductPage"
import TopFunction from "./Components/TopFunction/TopFunction"
import CartPage from "./Components/CartPage/CartPage"
import SellPage from "./Components/SellPage/SellPage"

// ProductDetail
function App() {

  return (
    <>
      <Navbar/>
       <TopFunction/>
      <Routes>
         <Route path="/" element={<>
         <Page1/>
         <NewArrival />
         <TopSelling/>
      <BrowseStyle/>
      <Review/>
         </>} />
         <Route path="/newarrival" element={<NewArrival/>}/>
          <Route path="/tobsell" element={<TopSelling/>}/>

        <Route path="/product/" element={<ProductPage />} >
                      <Route path=":id" element={<ProductPage />}/>
        </Route>
        <Route path="/sell" element={<SellPage/>}>
               <Route path=":id" element={<SellPage/>}/>
        </Route>
        <Route path="/cart" element={<CartPage />}/>
       
      </Routes>
     <Footer/>
     </>
  )
}

export default App
