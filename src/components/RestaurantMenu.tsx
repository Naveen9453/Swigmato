import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { CORS_URL, RES_MENU, RES_MENU_END } from "../utils/constants";
import Shimmer from "./Shimmer";
import { parseRestaurantData } from "../utils/parseRestaurantData";

const RestaurantMenu = () => {
  const [resDetails, setResDetails] = useState(null);
  const [menu, setMenu] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const { resId } = useParams();
  useEffect(() => {
    fetchResMenuData();
  }, []);

  const fetchResMenuData = async () => {
    setIsLoading(true);
    const res = await fetch(CORS_URL + RES_MENU + resId + RES_MENU_END, {
      method: "GET",
    });

    const data = await res.json();
    const { restaurant, offers, bestDeals, categories } =
      parseRestaurantData(data);

    console.log("restaurant--", restaurant);
    console.log("offers--", offers);
    console.log("bestDeals--", bestDeals);
    console.log("categories--", categories);
    setResDetails(data?.data?.cards?.[2]?.card?.card?.info);

    setMenu(
      data?.data?.cards?.[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.[1]
        ?.card?.card?.itemCards,
    );
    setIsLoading(false);
  };

  if (isLoading) {
    return <Shimmer />;
  }
  if (!resDetails || !menu) {
    return (
      <div>
        <h1> No Details Found</h1>
      </div>
    );
  }
  return (
    <div>
      <h1>
        {resDetails?.name} - {resDetails.cuisines.join(", ")}
      </h1>
      {menu?.map((item) => (
        <h3 key={item?.card?.info?.id}>{item?.card?.info?.name}</h3>
      ))}
    </div>
  );
};

export default RestaurantMenu;
