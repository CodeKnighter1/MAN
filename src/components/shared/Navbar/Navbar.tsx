import { Link } from "react-router-dom";
import { SidebarTrigger } from "@/components/ui/sidebar";
import Lang from "./Lang";
import User from "./User";
import { Badge } from "@/components/ui/badge";
import { SlBasket } from "react-icons/sl";
import { styles } from "@/styles/style";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { useBasketStore } from "@/store/basketStore";

export default function Navbar() {
  const basketCount = useBasketStore((state) =>
    state.basket.reduce((sum, item) => sum + item.count, 0)
  );

  return (
    <nav className="bg-background h-16 w-full shadow-md">
      <div className={`${styles.container} h-full flex items-center justify-between`}>

        {/* Logo + Mobile Sidebar Trigger */}
        <div className="flex items-center gap-3 sm:gap-4 h-full">
          <SidebarTrigger className="md:hidden" />

          <Link
            to="/"
            className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-primary whitespace-nowrap tracking-tight h-full"
            style={{ letterSpacing: '-0.5px' }}
          >
            <span>🍽️</span>
            <span className="hidden sm:inline-block">BistroX</span>
          </Link>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-2 sm:gap-4 h-full">

          {/* Basket */}
          <Link to="/basket" className="relative group">
            <Button
              className="relative p-2 sm:p-2.5 h-11 w-11 rounded-full bg-background dark:border dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:scale-105"
            >
              <SlBasket className="text-xl transition-transform duration-300 ease-in-out group-hover:rotate-[10deg] group-hover:scale-110" />

              {basketCount > 0 && (
                <>
                  <span className="absolute -top-1.5 -right-1.5 inline-flex h-4 w-4 rounded-full bg-gray-400 dark:bg-gray-700 animate-ping opacity-75"></span>
                  <Badge className="absolute -top-1.5 -right-1.5 h-4 min-w-4 text-[10px] px-1 text-black dark:text-white bg-gray-400 dark:bg-gray-700 rounded-full font-semibold transition-all duration-300">
                    {basketCount}
                  </Badge>
                </>
              )}
            </Button>
          </Link>


          {/* Toggle, Language, User */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ModeToggle />
            <Lang />
            <User />
          </div>
        </div>
      </div>
    </nav>
  );

}
