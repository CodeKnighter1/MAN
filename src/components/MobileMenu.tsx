import {
    Sheet,
    SheetContent,
    SheetTrigger,
  } from "@/components/ui/sheet"
  import { Button } from "@/components/ui/button"
  import { Menu } from "lucide-react"
  import {ModeToggle} from "@/components/mode-toggle"
  import Lang from "@/components/shared/Navbar/Lang"
  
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
            className="w-full h-[130px] p-4 border-r border-border bg-background/95 shadow-lg"
          >
            <div className="flex justify-end gap-4 mt-6">
              <ModeToggle />
              <Lang />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    )
  }
  