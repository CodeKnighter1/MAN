import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IoIosSearch, IoMdClose } from "react-icons/io";
import { useState } from "react";

export default function Search() {
    const [value, setValue] = useState("");
    return (
        <form className="w-full flex flex-col sm:flex-row items-center gap-4 pt-8 px-2 sm:px-4">
            <div className="relative w-full sm:max-w-[80%]">
                <IoIosSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-xl text-gray-400 dark:text-gray-300" />

                <Input
                    placeholder="Search"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="w-full text-base capitalize h-[48px] pl-10 pr-10 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1e293b] text-gray-800 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
                />

                {value && (
                    <IoMdClose
                        className="cursor-pointer text-xl text-gray-500 dark:text-gray-300 absolute top-1/2 right-3 -translate-y-1/2 hover:text-red-500 transition"
                        onClick={() => setValue("")}
                    />
                )}
            </div>

            <Button
                className="h-[44px] px-8 w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
                type="submit"
            >
                Qidirish
            </Button>
        </form>

    )
}
