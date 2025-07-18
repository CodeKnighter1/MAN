import { styles } from "@/styles/style";
import { IoIosPin } from "react-icons/io";

export default function About() {
    return (
        <div>
            <div>
                <h2 className={`${styles.title} mb-[22px]`}>Biz haqimizda</h2>
                {/* <Empty /> */}
                <div >
                    <div className="flex flex-col gap-[14px]">
                        <h3>Logo</h3>
                        <span className="text-[20px] font-[500] text-foreground">Name</span>
                        <p className="text-[16px] font-[400] text-foreground">
                            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corporis unde quidem voluptates consequatur quasi quas veritatis,
                            totam nulla ducimus aperiam dicta, aut labore nemo tempora!
                        </p>
                    </div>
                    <div className="flex gap-[40px] mt-[32px]">
                        <div className="flex flex-col max-w-[60%] w-full">
                            <h3 className="text-[20px] font-[500]">Filiallar</h3>
                            <div className="flex items-center gap-[12px] py-[12px] not-last-of-type:border-b-1">
                                <span className="flex items-center justify-center min-w-[42px] h-[42px] rounded-[50%] bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"><IoIosPin className="text-[24px]" /></span>
                                <div className="flex flex-col">
                                    <h4 className="text-[18px] font-[500]">Bektemir</h4>
                                    <p className="text-[16px] font-[400] text-gray-600 dark:text-gray-400">Uzbekistan, Tashkent, Bektemir District, Nurafshon Mahallah</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-[12px] py-[12px] not-last-of-type:border-b-1">
                                <span className="flex items-center justify-center min-w-[42px] h-[42px] rounded-[50%] text-primary bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"><IoIosPin className="text-[24px]" /></span>
                                <div className="flex flex-col">
                                    <h4 className="text-[18px] font-[500]">Bektemir</h4>
                                    <p className="text-[16px] font-[400] text-gray-600 dark:text-gray-400">Uzbekistan, Tashkent, Bektemir District, Nurafshon Mahallah</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-[12px] py-[12px] not-last-of-type:border-b-1">
                                <span className="flex items-center justify-center min-w-[42px] h-[42px] rounded-[50%] bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"><IoIosPin className="text-[24px]" /></span>
                                <div className="flex flex-col">
                                    <h4 className="text-[18px] font-[500]">Bektemir</h4>
                                    <p className="text-[16px] font-[400] text-gray-600 dark:text-gray-400">Uzbekistan, Tashkent, Bektemir District, Nurafshon Mahallah</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col max-w-[40%] w-full gap-[12px]">
                            <h3 className="text-[20px] font-[500]">Ish vaqti</h3>
                            <div className="flex items-center justify-between">
                                <p className="text-gray-600 text-[18px] font-[400]">Dushanba:</p>
                                <span className="text-gray-600 text-[18px] font-[400]">00:00 - 23:59</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <p className="text-gray-600 text-[18px] font-[400]">Seshanba:</p>
                                <span className="text-gray-600 text-[18px] font-[400]">00:00 - 23:59</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
