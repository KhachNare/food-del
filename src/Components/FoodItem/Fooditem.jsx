import React, { useContext } from "react";
import "./Fooditem.css";
import rating_stars from "../../assets/rating_stars.png";
import add_icon from '../../assets/add_icon.png';
import add_icon_green from '../../assets/add_icon_green.png';
import remove_icon_red from '../../assets/remove_icon_red.png'
import { StoreContext } from "../../context/storeContext";

const Fooditem = ({
  id,
  name,
  price,
  rating,
  time,
  calories,
  description,
  image,
}) => {


    const {cartItems, addToCart, removeFromCart} = useContext(StoreContext)

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img className="food-item-image" src={image} alt={name} />
        {!cartItems[id]
            ?<img className="add" onClick={()=>addToCart(id)} src={add_icon} alt="" />
            :<div className="food-item-counter">
                <img onClick={()=>removeFromCart(id)} src={remove_icon_red} alt="" />
                <p>{cartItems[id]}</p>
                <img onClick={()=>addToCart(id)} src={add_icon_green} alt="" />
            </div>
        }
      </div>

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>

          <div className="food-item-rating">
            <img src={rating_stars} alt="Rating" />
            <span>{rating}</span>
          </div>
        </div>

        <p className="food-item-desc">{description}</p>

        <div className="food-item-details">
          <span>{time}</span>
          <span>{calories} kcal</span>
        </div>

        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
};

export default Fooditem;
