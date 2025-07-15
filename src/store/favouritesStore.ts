import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface FavouriteItem {
    id: number;
    name: string;
    img: string;
    price: string;
    description: string;
}

interface FavouritesState {
    favourites: FavouriteItem[];
    addToFavourites: (item: FavouriteItem) => void;
    removeFromFavourites: (id: number) => void;
}

export const useFavouritesStore = create<FavouritesState>()(
    persist(
        (set) => ({
            favourites: [],
            addToFavourites: (item) =>
                set((state) => {
                    if (state.favourites.find((i) => i.id === item.id)) {
                        return { favourites: state.favourites };
                    }
                    return { favourites: [...state.favourites, item] };
                }),
            removeFromFavourites: (id) =>
                set((state) => ({
                    favourites: state.favourites.filter((i) => i.id !== id),
                })),
        }),
        {
            name: "favourites-storage",
        }
    )
);
