import { Link } from "react-router-dom";
import { Sidebar, SidebarContent, SidebarTrigger } from "@/components/ui/sidebar";
import Lang from "./Lang";
import User from "./User";
import { Badge } from "@/components/ui/badge";
import { SlBasket } from "react-icons/sl";
import { styles } from "@/styles/style";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { useBasketStore } from "@/store/basketStore";
import { useState } from "react";

export default function Navbar() {
  const basketCount = useBasketStore((state) =>
    state.basket.reduce((sum, item) => sum + item.count, 0)
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      {/* Top Navbar */}
      <nav className="bg-background h-16 w-full z-50 relative">
        <div className={`${styles.container} h-full flex items-center justify-between w-full`}>
          {/* Logo + Mobile Sidebar Trigger va User */}
          <div className="flex items-center justify-between gap-3 sm:gap-4 h-full w-full">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="md:hidden" onClick={() => setSidebarOpen(true)} />
              <Link
                to="/"
                className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-primary whitespace-nowrap tracking-tight h-full"
                style={{ letterSpacing: "-0.5px" }}
              >
                <span>🍽️</span>
                <span className="hidden sm:inline-block">BistroX</span>
              </Link>
            </div>
            <div className="md:hidden flex gap-2.5">
              <Link to="/basket" onClick={() => setSidebarOpen(false)}>
                <Button variant="ghost" className="relative p-2p-2 sm:p-2.5 h-11 w-11 rounded-sm bg-background dark:border dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:scale-105">
                  <SlBasket className="text-xl" />
                  {basketCount > 0 && (
                    <>
                      <span className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-gray-400 dark:bg-gray-700 animate-ping opacity-75"></span>
                      <Badge className="absolute -top-1.5 -right-1.5 h-4 min-w-4 text-[10px] px-1 text-black dark:text-white bg-gray-400 dark:bg-gray-700 rounded-full font-semibold">
                        {basketCount}
                      </Badge>
                    </>
                  )}
                </Button>
              </Link>

              <User />
            </div>
          </div>


          {/* Right side controls */}
          <div className="flex items-center gap-2 sm:gap-4 h-full">
            {/* Basket */}
            <Link to="/basket" className="relative group hidden md:inline-block">
              <Button className="relative p-2 sm:p-2.5 h-11 w-11 rounded-sm bg-background dark:border dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:scale-105">
                <SlBasket className="text-xl group-hover:rotate-[10deg] group-hover:scale-110 transition-transform duration-300 ease-in-out" />
                {basketCount > 0 && (
                  <>
                    <span className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-gray-400 dark:bg-gray-700 animate-ping opacity-75"></span>
                    <Badge className="absolute -top-1.5 -right-1.5 h-4 min-w-4 text-[10px] px-1 text-black dark:text-white bg-gray-400 dark:bg-gray-700 rounded-full font-semibold">
                      {basketCount}
                    </Badge>
                  </>
                )}
              </Button>
            </Link>

            {/* Only show on desktop */}
            <div className="hidden md:flex items-center gap-2 sm:gap-3">
              <ModeToggle />
              <Lang />
              <User />
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar with Top Controls */}
      <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SidebarContent className="p-4">
          {/* Top controls in sidebar (visible only on mobile) */}
          <div className="flex items-center justify-between mb-4 md:hidden">

            {/* ModeToggle, Lang, User */}
            <div className="flex items-center gap-2">
              <ModeToggle />
              <Lang />
            </div>
          </div>

          {/* ... boshqa menyu itemlar joylashsa bo'ladi bu yerga ... */}
        </SidebarContent>
      </Sidebar>
    </>
  );
}
