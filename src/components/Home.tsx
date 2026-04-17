import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { RES_LIST } from "../utils/constants";
import { Link } from "react-router";
import { parseRestaurantData } from "../utils/parseRestaurantData";
import { parseRestaurantListing } from "../utils/parseRestaurantListing";

export const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [restaurantsList, setRestaurantsList] = useState([]);
  const [searchText, setSearchText] = useState<string>("");

  console.log("Body Rendered");
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch(RES_LIST);
    const data = await res.json();
    const { whatsOnMind, topChains, restaurants } =
      parseRestaurantListing(data);

    console.log("whatsOnMind--", whatsOnMind);
    console.log("topChains--", topChains);
    console.log("restaurants--", restaurants);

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
          <Link
            to={"/restaurant/" + restaurant.info.id}
            key={restaurant.info.id}
          >
            <RestaurantCard resData={restaurant} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
