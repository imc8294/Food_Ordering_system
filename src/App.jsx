
import Header from './Components/Header'
import Body from './Components/Body'
import { Routes, Route } from 'react-router-dom'
import About from './Pages/About'
import Contact_us from './Pages/Contact_us'
import Restaurant_D from './Pages/Restaurant_D'




const AppLayout = () => {
  return ( <>
  <div className='App'>
    <Header />
    <Routes>
        <Route path="/" element={<Body />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact_us />} />
        <Route path="/restaurant/:resid" element={<Restaurant_D />} />
        <Route
          path="*"
          element={<h1>404 - Page Not Found</h1>}
        />
      </Routes>
  </div>
</>
  )
}




export default AppLayout;







// const Body = () => {
//   return (<>
//   <div className="body">
//     <div className="search-bar">Search</div>
//     <div className="res-container">
//     {resData.map(resturant => (<Rest_card key={resturant.id} res_data = {resturant}/>))}
//     </div>
//   </div>
//   </>)
// }




// const Header = () => {
//   return (<>
//   <div className="header">
//     <div className="logo-container">
//       <img className="logo" src="https://media.istockphoto.com/id/1435983029/vector/food-delivery-logo-images.jpg?s=612x612&w=0&k=20&c=HXPxcjOxUiW4pMW1u9E0k2dJYQOU37a_0qZAy3so8fY=" alt="test" />
//     </div>
//     <div className="nav-items">
//       <ul>
//         <li>Home</li>
//         <li>Contact Us</li>
//         <li>About Us</li>
//         <li>🛒Cart</li>
//       </ul>

//     </div>
//   </div>
//   </>)
// }
















// const Rest_card = (props) => {
//   const { res_data } = props;
//   console.log(props)

//   return (<>
//     <div className="res-card">
//       <img className = "res-logo" src={res_data.cloudinaryImageId} alt={res_data.name} />
//       <h3>{res_data.name}</h3>
//       <h4>{res_data.cuisines.join(", ")}</h4>
//       <h4>{res_data.avgRating}⭐ Star</h4>
//       <h4>{res_data.deliveryTime} Mins</h4>
//     </div>
//   </>)
// }








// const Rest_card = (props) => {
//   console.log(props)

//   return (<>
//     <div className="res-card">
//       <img className = "res-logo" src="https://getdirect.in/wp-content/uploads/2026/07/Image-5.png" alt="res-img" />
//       <h3>{props.resName}</h3>
//       <h4>{props.cuisien}</h4>
//       <h4>4.4 Star</h4>
//       <h4>24 Mins</h4>
//     </div>
//   </>)
// }


// const Body = () => {
//   return (<>
//   <div className="body">
//     <div className="search-bar">Search</div>
//     <div className="res-container">
//     <Rest_card resName="Chaubey's Food" cuisien="North-Indian, Biryani"/>
//     <Rest_card resName="Bihari Khana" cuisien="Litti-Chokha, Taari"/>
//     <Rest_card resName="Mother's kitchen" cuisien="Pure-veg, HMF"/>
//     <Rest_card resName="Home Kitchen" cuisien="Home Made Food"/>
//     <Rest_card resName="KFC" cuisien="Burger, Fast Food"/>
//     <Rest_card resName="McDonald" cuisien="Only Non-veg"/>
//     <Rest_card />
//     <Rest_card />
//     <Rest_card />
//     <Rest_card />
//     </div>
//   </div>
//   </>)
// }
