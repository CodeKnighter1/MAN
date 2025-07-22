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
      className="bg-gray-100 dark:bg-gray-900 w-full max-w-[350px] rounded-lg mx-auto cursor-pointer relative overflow-hidden group transition-transform duration-300 hover:scale-[1.02]"
    >
      <div className='px-1.5 pt-1.5 rounded-md'>
        {/* 🖼 Image */}
        <LazyImage
          srcset={image}
          alt={title}
          styleClass="h-32 sm:h-40 md:h-42 w-full object-cover rounded-xl transition duration-300 group-hover:scale-105 group-hover:brightness-110"
        />
      </div>
      {/* 📄 Content */}
      <div className="px-4 mt-1 sm:py-3 lg:pb-2.5">
        {/* 💰 Price */}
        <div className="text-xl font-semibold font-sans text-primary mb-1 lg:mb-2">
          {price}
        </div>
        {/* 📝 Title + Description + Favorite */}
        <div className="flex items-start gap-2">
          <div className="flex flex-col flex-grow">
            <h3 className="text-mg font-semibold font-sans mb-2 lg:mb-1 text-primary leading-snug">
              {title}
            </h3>
            {/* <p className="mt-0.5 sm:mt-2.5 lg:mt-2 text-sm text-foreground/70 leading-relaxed">
              {description}
            </p> */}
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
