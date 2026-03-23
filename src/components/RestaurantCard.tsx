import { CDN_URL } from "../utils/constants";
const RestaurantCard = (props) => {
  const { resData } = props;
  return (
    <div className="res-card">
      <img
        className="res-logo"
        alt="food-logo"
        src={CDN_URL + resData.info.cloudinaryImageId}
      />
      <h3>{resData.info.name}</h3>
      <h3>{resData.info.cuisine}</h3>
      <h3>{resData.info.avgRating} star</h3>
      <h3>{resData.info.sla.slaString}</h3>
    </div>
  );
};

export default RestaurantCard;
