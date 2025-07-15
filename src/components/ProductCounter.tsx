import { Button } from "@/components/ui/button";
import { Plus, Minus } from 'lucide-react';


interface ProductCounterProps {
    count: number;
    setCount: (count: number) => void;
    className?: string;
}

export default function ProductCounter({ count, setCount, className }: ProductCounterProps) {
    return (
        <div className={`flex items-center justify-center gap-3 sm:gap-4 rounded-[10px] border-[#c5c1c1] border-1 px-[8px] py-[5px] ${className || ""}`}>
            <Button
                onClick={() => setCount(Math.max(1, count - 1))}
                className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-full md:w-6 md:h-6 sm:w-5 lg:h-9 lg:w-9 w-5 h-5 p-2 transition-colors"
            >
                <Minus className="h-3 w-3 md:h-4 md:w-4 lg:h-6 sm:w-6 text-gray-800 dark:text-gray-200" />
            </Button>
            <span className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-gray-100 w-10 text-center">{count}</span>
            <Button
                onClick={() => setCount(count + 1)}
                className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-full md:w-6 md:h-6 sm:w-5 lg:h-9 lg:w-9 w-5 h-5 p-2 transition-colors"
            >
                <Plus className="h-3 w-3 md:h-4 md:w-4 lg:h-6 lg:w-6 text-gray-800 dark:text-gray-200" />
            </Button>
        </div>
    )
}