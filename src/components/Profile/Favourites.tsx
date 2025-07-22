import { styles } from '@/styles/style'
import Empty from '../Empty'
import { FaHeart } from 'react-icons/fa6'
import { useFavouritesStore } from '@/store/favouritesStore'

export default function Favourites() {
      const favourites = useFavouritesStore((state) => state.favourites);
      const removeFromFavourites = useFavouritesStore((state) => state.removeFromFavourites);
      return (
            <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 md:px-0">
                <div>
                    <h2 className={`${styles.title} mb-6 text-center sm:text-left`}>Sevimlilar</h2>
                    {favourites.length === 0 ? (
                        <Empty />
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-background">
                            {favourites.map(item => (
                                <div key={item.id} className="flex flex-col gap-4 border rounded-xl bg-background shadow-xl overflow-hidden">
                                    <div className="w-full h-40 sm:h-44 md:h-48">
                                        <img src={item.img} className="h-full w-full object-cover" alt={item.name} />
                                    </div>
                                    <div className="flex flex-col gap-2 p-3 relative">
                                        <span className="text-lg text-primary font-bold">{item.price}</span>
                                        <div className="flex items-end gap-3">
                                            <div className="flex flex-col">
                                                <h3 className="text-base mb-1 font-semibold text-primary">{item.name}</h3>
                                                {/* <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p> */}
                                            </div>
                                            <FaHeart
                                                className="text-xl absolute top-3 right-3 cursor-pointer text-red-600 fill-red-600"
                                                onClick={() => removeFromFavourites(item.id)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
      )
}
