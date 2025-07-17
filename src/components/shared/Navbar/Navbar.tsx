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
    <nav className="bg-background border-b border-border h-16 w-full">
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
            <Button className="relative p-2 sm:p-2.5 h-11 w-11 rounded-full hover:bg-muted transition-colors">
              <SlBasket className="text-xl transition-transform group-hover:scale-110" />
              {basketCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 min-w-4 text-[10px] px-1 bg-destructive text-white rounded-full font-semibold">
                  {basketCount}
                </Badge>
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
