import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu"
// import { FaUser } from "react-icons/fa";
// import { IoMdHeartEmpty } from "react-icons/io";
import { Link } from "react-router-dom";
import { useState } from "react";
import { ProfileMenusData } from "@/constants";

export default function User() {
    const [open, setOpen] = useState(false);
    const handleClose = () => setOpen(false);

    return (
        <div>
            <DropdownMenu open={open} onOpenChange={setOpen}>
                <DropdownMenuTrigger className="flex">
                    <Avatar className="w-[42px] h-[42px] cursor-pointer">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="z-[500] mt-[8px]">
                    {ProfileMenusData.map(({ id, name, slug, Icon }, index) => {
                        return (
                            <DropdownMenuItem key={id} className={`flex items-center gap-[12px] ${index === 0 ? 'bg-blue-100/50' : ''}`}>
                                <Link to={`/profile/${slug}`} className="flex items-center gap-[10px]" onClick={handleClose}>
                                    {<Icon className="text-[24px] text-[#918f8f]" />}
                                    <span className="text-[16px] text-[#918f8f]">{name}</span>
                                </Link>
                            </DropdownMenuItem>
                        )
                    })}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}
