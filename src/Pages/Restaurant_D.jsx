import { useParams, useLocation } from "react-router-dom";

const Restaurant_D = () => {
  const { resid } = useParams();
  const location = useLocation();

  const restaurant = location.state?.restaurant;

  // trying to fetch the menu data with the help of swiggy api but it didn't work because of CROS error
  // const getData = async () => {
  //   const apiURL = "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9351929&lng=77.62448069999999&restaurantId=502957&submitAction=ENTER";
  //   const res = await fetch(
  //     `https://corsproxy.io/?url=${encodeURIComponent(apiURL)}`
  //   );
  //   const data = await res.json();
  //   console.log("Menu data:", data);
  // };
  // getData();


  const CDN_URL =
  "https://media-assets.swiggy.com/swiggy/image/upload/";

  const imageUrl = CDN_URL + restaurant?.info?.cloudinaryImageId;


  return (
    <>
    <div className="res_D-container">
      <img className = "res_D-logo" src={imageUrl} alt={restaurant?.info?.name} />
      <h1>{restaurant?.info?.name}</h1>
      <h3>{restaurant?.info?.cuisines?.join(", ")}</h3>
      <h3>📍{restaurant?.info?.locality}</h3>
      <h3>⭐{restaurant?.info?.avgRating}({restaurant?.info?.totalRatingsString} ratings)  • {restaurant?.info?.costForTwo}</h3>
    </div>
    <div className="button-container">
      <button>Add to Cart🛒</button>
      <button>Buy Now 🚚</button>
    </div>
    </>
  );
};

export default Restaurant_D;