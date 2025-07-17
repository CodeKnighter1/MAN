// import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IoIosSearch, IoMdClose } from "react-icons/io";
import { useState } from "react";

export default function Search() {
    const [value, setValue] = useState("");
    return (
        <form className="w-full sm:flex-row items-center gap-4 pt-3 px-2 sm:px-4 bg-card text-foreground rounded-xl shadow-md border border-border">
            <div className="relative w-full sm:max-w-[100%]">
                <IoIosSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-xl text-muted-foreground" />
                <Input
                    placeholder="Searching..."
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="w-full text-base capitalize h-[48px] pl-10 pr-10 rounded-xl border-none bg-transparent text-foreground shadow-none focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                />
                {value && (
                    <IoMdClose
                        className="cursor-pointer text-xl text-muted-foreground absolute top-1/2 right-3 -translate-y-1/2 hover:text-destructive transition"
                        onClick={() => setValue("")}
                    />
                )}
            </div>
            {/* <Button
                className="h-[36px] md:h-[44px] px-8 w-full sm:w-auto bg-primary text-primary-foreground rounded-md md:rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
                type="submit"
            >
                Qidirish
            </Button> */}
        </form>
    )
}
