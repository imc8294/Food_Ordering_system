import Rest_card from "./Rest_card";
import resData from "../utils/mockData";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";




const Body = () => {

    const [reslist, setReslist] = useState([]);
    const [filteredResturant, setfilteredResturant] = useState([])

    const [searchvalue, setsearchvalue] = useState("")

    useEffect(() => {
        fetchData();
    },[])

    
const fetchData = async () => {
  try {
    const response = await fetch(
      "/swiggy-api/dapi/restaurants/list/v5?lat=12.9716&lng=77.5946&page_type=DESKTOP_WEB_LISTING"
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const json = await response.json();

    console.log("Full API response:", json);

    const cards = json?.data?.cards ?? [];

    const restaurants = cards.flatMap((card) => {
      return (
        card?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants ?? []
      );
    });

    console.log("Extracted restaurants:", restaurants);

    setReslist(restaurants);
    setfilteredResturant(restaurants)
  } catch (error) {
    console.error("Error fetching Swiggy data:", error);
  }
};
    // Conditional Rendering
    if (reslist.length === 0) {
        return <Shimmer />
    }



  return (<>
  <div className="body">
    <div className="filter">
        <div className="search">
            <input type="text" className="search-box"
             value={searchvalue} onChange={(e)=> {
                setsearchvalue(e.target.value)
             }}/>
             <button className="search-btn" onClick={()=>{
                console.log(searchvalue)
               const filterdata = reslist.filter((res) => res.info.name.toLowerCase().includes(searchvalue))
                setfilteredResturant(filterdata);
            
             }}>
                search
             </button>
        </div>
        <button className="filter-btn" onClick={() => {
            const fiteredData = reslist.filter(
                (resturant) => resturant.avgRating > 4.3
            );
            setfilteredResturant(fiteredData);
        }}>
            Top rated Resturant
        </button>
    </div>
    <div className="res-container">
        {filteredResturant.map(resturant => (<Rest_card key={resturant.id} res_data = {resturant}/>))}
    </div>
  </div>
  </>)
}



export default Body;