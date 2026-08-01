import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/storeContext";
import Fooditem from "../FoodItem/Fooditem";

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>

      <div className="food-display-list">
        {food_list.map((item) => {
          if (category === "All" || category === item.category) {
            return (
              <Fooditem
                key={item.id}
                id={item.id}
                name={item.name}
                category={item.category}
                price={item.price}
                rating={item.rating}
                time={item.time}
                calories={item.calories}
                description={item.description}
                image={item.image}
                />
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
