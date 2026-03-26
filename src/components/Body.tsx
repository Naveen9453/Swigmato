import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";

export const Body = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [restaurantsList, setRestaurantsList] = useState([]);
  const [searchText, setSearchText] = useState<string>("");

  console.log("Body Rendered");
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch(
      "https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.4739044&lng=77.0488029&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );
    const data = await res.json();
    const resData =
      data?.data?.cards?.[4]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;
    setRestaurants(resData);
    setRestaurantsList(resData);
  };
  const filterRestaurants = () => {
    const data = restaurantsList.filter((res) => res.info.avgRating >= 4.5);
    setRestaurants(data);
  };

  const onSearchClick = () => {
    const filterData = restaurantsList.filter((res) =>
      res.info.name.toLowerCase().includes(searchText.toLowerCase()),
    );
    setRestaurants(filterData);
  };
  if (restaurants?.length === 0) {
    return <Shimmer />;
  }
  return (
    <div className="body-container">
      <div className="filter">
        <div className="search-container">
          <input
            className="search-input"
            onChange={(even) => {
              console.log(even.target.value);
              setSearchText(even.target.value);
            }}
            value={searchText}
          />
          <button onClick={onSearchClick}>Search</button>
        </div>
        <button className="filter-btn" onClick={filterRestaurants}>
          Top Rated Restaurants
        </button>
      </div>
      <div className="res-card-container">
        {restaurants?.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
