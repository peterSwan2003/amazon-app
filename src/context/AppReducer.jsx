import { useEffect } from "react";

export const getBasketTotal = (basket) => {
  return basket.reduce((amount, item) => {
    return amount + item.price;
  }, 0);
};
export const initiState = {
  basket: JSON.parse(localStorage.getItem("basket")) || [],
  user: null,
};
const AppReducer = (state = initiState, action) => {
  switch (action.type) {
    case "SET_USER":
      return {
        ...state,
        user: action.user,
      };
    case "ADD_TO_BASKET":
      return {
        ...state,
        basket: [...state.basket, action.item],
      };
    case "EMPTY_BASKET":
      return {
        ...state,
        basket: [],
      };
    case "REMOVE_FROM_BASKET": {
      const index = state.basket.findIndex(
        (basketItem) => basketItem.id === action.id,
      );
      let newBasket = [...state.basket];
      if (index >= 0) {
        newBasket.splice(index, 1);
      } else {
        console.warn(`Cant't find the id ${action.id}as it is not in basket`);
      }
      return {
        ...state,
        basket: newBasket,
      };
    }
    default:
      return state;
  }
};

export default AppReducer;
