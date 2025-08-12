"use client";
import React, { createContext, useContext, useState } from "react";

interface IOrderContext {
  hamburger: IHamburger;
  addBase: (base: string) => void;
  addTopping: (topping: string) => void;
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  handleShowModal: () => void;
}

interface IHamburger {
  base: string;
  toppings: string[];
}

const OrderContext = createContext({} as IOrderContext);

export const useOrderContext = () => {
  return useContext(OrderContext);
};

export function OrderContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hamburger, setHamburger] = useState<IHamburger>({
    base: "",
    toppings: [],
  });
  const [showModal, setShowModal] = useState(false);

  const addBase = (base: string) => {
    setHamburger({ ...hamburger, base });
  };

  const handleShowModal = () => {
    setShowModal(false);
  };

  const addTopping = (topping: string) => {
    let newToppings;
    if (!hamburger.toppings.includes(topping)) {
      newToppings = [...hamburger.toppings, topping];
    } else {
      newToppings = hamburger.toppings.filter((item) => item !== topping);
    }
    setHamburger({ ...hamburger, toppings: newToppings });
  };

  return (
    <OrderContext.Provider
      value={{
        hamburger,
        addBase,
        addTopping,
        showModal,
        setShowModal,
        handleShowModal,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}
