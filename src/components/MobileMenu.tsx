import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import Lang from "@/components/shared/Navbar/Lang";

export default function MobileMenu() {
  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="w-6 h-6" />
          </Button>
        </SheetTrigger>

        <SheetContent
          side="left"
          className="w-[200px] h-[130px] p-6 bg-background/95 border-r border-border shadow-xl rounded-r-2xl"
        >
          <div className="flex justify-between items-center h-full">
            <ModeToggle />
            <Lang />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
