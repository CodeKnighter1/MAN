import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { SlBasket } from "react-icons/sl";
import { styles } from "@/styles/style";
import { Button } from "@/components/ui/button";
import { useBasketStore } from "@/store/basketStore";
import User from "./User";
import Lang from "./Lang";
import { ModeToggle } from "@/components/mode-toggle";
import MobileMenu from "@/components/MobileMenu";

export default function Navbar() {
  const basketCount = useBasketStore((state) =>
    state.basket.reduce((sum, item) => sum + item.count, 0)
  );

  return (
    <nav className="bg-background top-0 h-16 w-full z-50 relative">
      <div className={`${styles.container} h-full flex items-center justify-between w-full`}>
        {/* Chap tomon: Logo + MobileMenu */}
        <div className="flex items-center gap-3 sm:gap-4 h-full">
          <MobileMenu />

          <Link
            to="/"
            className="flex items-center gap-2 text-xl sm:text-2xl font-bold whitespace-nowrap tracking-tight h-full"
            style={{ letterSpacing: "-0.5px" }}
          >
            <span>🍽️</span>
            <span className="hidden sm:inline-block">BistroX</span>
          </Link>
        </div>

        {/* O'ng tomon: Icons */}
        <div className="flex items-center gap-2 sm:gap-4 h-full">
          {/* Basket */}
          <Link to="/basket" className="relative group">
            <Button
              className="relative p-2 sm:p-2.5 h-11 w-11 rounded-sm bg-white dark:bg-black border border-gray-200 transition-all duration-300 hover:shadow-md hover:scale-105"
            >
              <SlBasket className="text-xl text-black dark:text-white group-hover:rotate-[10deg] group-hover:scale-110 transition-transform duration-300 ease-in-out" />
              {basketCount > 0 && (
                <>
                  <span className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-gray-400 animate-ping opacity-75"></span>
                  <Badge className="absolute -top-1.5 -right-1.5 h-4 min-w-4 text-[10px] px-1 text-black bg-gray-400 rounded-full font-semibold">
                    {basketCount}
                  </Badge>
                </>
              )}
            </Button>
          </Link>

          {/* Faqat desktopda: ModeToggle, Lang, User */}
          <div className="hidden md:flex items-center gap-2 sm:gap-3">
            <ModeToggle />
            <Lang />
            <User />
          </div>

          {/* Mobilda: User faqat */}
          <div className="md:hidden">
            <User />
          </div>
        </div>
      </div>
    </nav>
  );
}
