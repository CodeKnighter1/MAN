import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface BasketItem {
    id: number;
    name: string;
    img: string;
    price: string;
    count: number;
}

interface BasketState {
    basket: BasketItem[];
    addToBasket: (item: BasketItem) => void;
    removeFromBasket: (id: number) => void;
    setCount: (id: number, count: number) => void;
}

export const useBasketStore = create<BasketState>()(
    persist(
        (set) => ({
            basket: [],
            addToBasket: (item) =>
                set((state) => {
                    const exist = state.basket.find((i) => i.id === item.id);
                    if (exist) {
                        return {
                            basket: state.basket.map((i) =>
                                i.id === item.id ? { ...i, count: i.count + item.count } : i
                            ),
                        };
                    }
                    return { basket: [...state.basket, item] };
                }),
            removeFromBasket: (id) =>
                set((state) => ({
                    basket: state.basket.filter((i) => i.id !== id),
                })),
            setCount: (id, count) =>
                set((state) => ({
                    basket: state.basket.map((i) =>
                        i.id === id ? { ...i, count: count } : i
                    ),
                })),
        }),
        {
            name: "basket-storage",
        }
    )
);