import RestaurantCard from "./RestaurantCard";
import { useState, useMemo } from "react";
import resData from "../utils/mockData";

export const Body = () => {
  const [restaurants, setRestaurants] = useState(resData);
  console.log("Body rendered");
  const filterRestaurants = () => {
    const data = resData.filter((res) => res.info.avgRating >= 4.5);
    setRestaurants(data);
  };
  return (
    <div className="body-container">
      <div className="filter">
        <button className="filter-btn" onClick={filterRestaurants}>
          Top Rated Restaurants
        </button>
      </div>
      <div className="res-card-container">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
