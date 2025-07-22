import BackButton from "@/components/BackButton";
import ProductCounter from "@/components/ProductCounter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card"
import { useBasketStore } from "@/store/basketStore";
import { styles } from "@/styles/style";
import { RiDeleteBin6Fill } from "react-icons/ri";

export default function Basket() {
    const basket = useBasketStore((state) => state.basket);
    const removeFromBasket = useBasketStore((state) => state.removeFromBasket);
    const setCount = useBasketStore((state) => state.setCount);
    const totalCount = basket.reduce((sum, item) => sum + item.count, 0);
    const totalPrice = basket.reduce((sum, item) => sum + Number(item.price.replace(/[^\d.]/g, "")) * item.count, 0);
    return (
        <div className={`${styles.container} py-4 bg-background text-foreground z-40 h-screen`}> {/* Add vertical padding for mobile */}
            <BackButton className="ml-0 mb-4 sm:ml-auto" />
            <div className="flex flex-col gap-6 w-full lg:flex-row lg:gap-8">
                {/* Orders List */}
                <Card className="w-full lg:w-2/3 flex flex-col gap-0 pt-4 px-2 sm:px-4 bg-card text-card-foreground border border-border shadow-md rounded-sm">
                    <h2 className="text-xl   sm:text-2xl md:text-3xl leading-tight uppercase font-sans mb-4 sm:mb-6">
                        Savatchadagi mahsulotlar
                    </h2>
                    {basket.length === 0 ? (
                        <div className="text-center text-muted-foreground py-8 text-base sm:text-lg">
                            Savatchangiz hozircha bo'sh.
                        </div>
                    ) : (
                        basket.map((item) => (
                            <div key={item.id} className="flex flex-col sm:flex-row gap-3 sm:gap-4 py-4 border-b border-border last:border-b-0">
                                <div className="w-full sm:w-[120px] h-[120px] flex-shrink-0 mx-auto sm:mx-0">
                                    <img src={item.img} className="h-full w-full object-cover rounded-md" alt={item.name} />
                                </div>
                                <div className="flex flex-1 flex-col sm:flex-row justify-between w-full gap-2">
                                    <div className="flex flex-col gap-2 sm:gap-3">
                                        <h3 className="text-lg sm:text-xl font-semibold uppercase">{item.name}</h3>
                                        <span className="text-xl sm:text-lg font-sans">{Number(item.price.replace(/[^\d.]/g, "")) * item.count} UZS</span>
                                    </div>
                                    <div className="flex flex-row sm:flex-col justify-between items-center sm:items-end gap-2 sm:gap-4 mt-2 sm:mt-0">
                                        <RiDeleteBin6Fill className="text-priorty cursor-pointer text-2xl" onClick={() => removeFromBasket(item.id)} />
                                        <ProductCounter
                                            count={item.count}
                                            setCount={(c) => setCount(item.id, c)}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </Card>
                {/* Summary */}
                <Card className="w-full lg:w-1/3 h-fit bg-background text-primary px-4 py-6 flex flex-col justify-between mt-4 lg:mt-0">
                    <h3 className="text-lg sm:text-xl font-semibold capitalize mb-4">
                        Umumiy ma'lumot
                    </h3>
                    <div className="space-y-3">
                        <p className="flex justify-between text-base sm:text-lg font-normal">
                            Mahsulotlar soni:
                            <span className="font-semibold">{totalCount}</span>
                        </p>
                        <p className="flex justify-between text-base sm:text-lg font-normal">
                            Jami narx:
                            <span className="font-semibold">{totalPrice} UZS</span>
                        </p>
                    </div>
                    <Button className="mt-6 text-base sm:text-lg font-medium py-3 bg-violet-600 hover:bg-violet-700 rounded-xl transition-transform hover:scale-105">
                        Xarid qilish
                    </Button>
                </Card>
            </div>
        </div>
    )
}
