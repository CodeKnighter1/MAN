import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select"
import uzbFlag from "@/assets/uzb.svg"
import rusFlag from "@/assets/rus.svg"
import { useEffect, useState } from "react"

export default function Lang() {
    const [lang, setLang] = useState("uzb")
    useEffect(() => {
        const fixBody = () => {
            document.body.style.overflow = "auto";
            document.body.style.position = "static";
            document.body.style.top = "auto";
            document.body.style.left = "auto";
            document.body.style.paddingTop = "10px";
        };
        fixBody();
        const observer = new MutationObserver(fixBody);
        observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
        return () => observer.disconnect();
    });
    return (
        <div className="relative">
            <Select value={lang} onValueChange={setLang}>
                <SelectTrigger className="w-[50px] flex items-center gap-0.5 min-h-[42px] px-[6px] z-50">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent className="z-[500]">
                    <SelectGroup>
                        <SelectItem className="w-[100%] flex gap-2" value="uzb"><img className="w-[40px] h-[40px]" src={uzbFlag} alt="" /> UZ</SelectItem>
                        <SelectItem className="w-[100%] flex gap-2" value="rus"><img className="w-[40px] h-[40px]" src={rusFlag} alt="" /> RU</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    )
}
