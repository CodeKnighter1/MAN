import { styles } from '@/styles/style'
import Empty from '../Empty'
import { FaHeart } from 'react-icons/fa6'
import { useFavouritesStore } from '@/store/favouritesStore'

export default function Favourites() {
      const favourites = useFavouritesStore((state) => state.favourites);
      const removeFromFavourites = useFavouritesStore((state) => state.removeFromFavourites);
      return (
            <div>
                  <div>
                        <h2 className={`${styles.title} mb-[22px]`}>Sevimlilar</h2>
                        {favourites.length === 0 ? (
                              <Empty />
                        ) : (
                              <div className='grid grid-cols-3 gap-[12px]'>
                                    {favourites.map(item => (
                                          <div key={item.id} className={` flex flex-col gap-[20px] border-1 rounded-[10px]`}>
                                                <div className='w-full h-[165px]'>
                                                      <img src={item.img} className='h-full w-full' alt={item.name} />
                                                </div>
                                                <div className='flex flex-col gap-[10px] p-[10px] relative'>
                                                      <span className='text-[18px] font-[600]'>{item.price}</span>
                                                      <div className='flex items-end gap-[14px]'>
                                                            <div className='flex flex-col'>
                                                                  <h3 className="text-base mb-[6px] font-semibold text-gray-900 dark:text-white">{item.name}</h3>
                                                                  <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                                                            </div>
                                                            <FaHeart
                                                                  className='text-[20px] absolute top-[12px] right-[10px] cursor-pointer text-red-600 fill-red-600'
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
