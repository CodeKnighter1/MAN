import React from 'react';
import { FaRegHeart, FaHeart } from 'react-icons/fa6';
import { useFavouritesStore } from '@/store/favouritesStore';
import LazyImage from '../shared/LazyLoad';

interface ProductCardProps {
  price: string;
  image: string;
  title: string;
  description: string;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ price, image, title, description, onClick }) => {
  const addToFavourites = useFavouritesStore((state) => state.addToFavourites);
  const favourites = useFavouritesStore((state) => state.favourites);
  const removeFromFavourites = useFavouritesStore((state) => state.removeFromFavourites);
  const isFavourited = favourites.some(fav => fav.name === title && fav.img === image);
  const handleFavourite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavourited) {
      const fav = favourites.find(fav => fav.name === title && fav.img === image);
      if (fav) removeFromFavourites(fav.id);
    } else {
      addToFavourites({
        id: Date.now(),
        name: title,
        img: image,
        price,
        description,
      });
    }
  };
  return (
    
    <div
      onClick={onClick}
      className="w-full max-w-[100%] sm:max-w-[350px] md:max-w-[320px] lg:max-w-[300px] xl:max-w-[280px] mx-auto cursor-pointer relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#f6eee3] to-[#fefaf6] dark:from-[#2c2c2d] dark:to-[#317c7c] shadow-lg hover:shadow-2xl transition-transform duration-300 hover:scale-[1.02] group font-['Playfair_Display',_serif]"
    >
      {/* 🖼 Image */}
      <LazyImage
        srcset={image}
        alt={title}
        styleClass="h-48 w-full object-cover rounded-t-2xl transition duration-300 group-hover:scale-105 group-hover:brightness-110"
      />

      {/* 📄 Content */}
      <div className="p-4">
        {/* 💰 Price */}
        <div className="text-xl font-bold mb-2 text-[#0a1035] dark:text-[#f4dfc8] drop-shadow-sm">
          {price}
        </div>

        {/* 📝 Title + Description + Favorite */}
        <div className="flex items-start gap-2">
          <div className="flex flex-col flex-grow">
            <h3 className="text-lg font-semibold text-[#111140] dark:text-white leading-snug">
              {title}
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {description}
            </p>
          </div>

          {/* ❤️ Heart */}
          {isFavourited ? (
            <FaHeart
              className="ml-auto text-xl text-red-600 cursor-pointer hover:scale-110 transition-transform duration-200"
              onClick={handleFavourite}
            />
          ) : (
            <FaRegHeart
              className="ml-auto text-xl text-gray-400 cursor-pointer hover:text-red-400 hover:scale-110 transition-transform duration-200"
              onClick={handleFavourite}
            />
          )}
        </div>
      </div>

    </div>


  );
};

export default ProductCard;
