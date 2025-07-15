import { Link } from "react-router-dom";
import { SidebarTrigger } from "@/components/ui/sidebar";
import Lang from "./Lang";
import User from "./User";
import { Badge } from "@/components/ui/badge"
import { SlBasket } from "react-icons/sl";
import { styles } from "@/styles/style";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { useBasketStore } from '@/store/basketStore';

export default function Navbar() {
    const basketCount = useBasketStore((state) => state.basket.reduce((sum, item) => sum + item.count, 0));

    return (
        <nav className={`w-full border-b-1 py-[16px] h-[75px] fixed top-0 left-0 right-0 z-89 bg-background`}>
            <div className={`${styles.container}`}>
                <div className="flex items-center w-full justify-between">
                    <div className="flex items-center gap-4">
                        {/* Hamburger menu for mobile */}
                        <SidebarTrigger className="md:hidden" />
                        <Link to='/' className="hidden sm:block">Logo</Link>
                    </div>
                    <div className="flex items-center ml-auto gap-[18px]">
                        <Link to={'/basket'} className="cursor-pointer">
                            <Button variant="outline" className="h-[42px] cursor-pointer max-w-[42px] bg-background w-[100%] px-[10px] relative">
                                <SlBasket className="text-[24px]" />
                                <Badge className="absolute top-0 right-0 h-4 min-w-4 bg-[red] translate-y-[10%] translate-x-[-25%] text-white font-[600] rounded-full px-1 font-mono tabular-nums">
                                    {basketCount}
                                </Badge>
                            </Button>
                        </Link>
                        <ModeToggle />
                        <Lang />
                        <User />
                    </div>
                </div>
            </div>
        </nav>
    )
}
