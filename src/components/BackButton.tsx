import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function BackButton({ className = "", onClick }: { className?: string; onClick?: () => void }) {
    const navigate = useNavigate();
    return (
        <span
            className={`flex items-center gap-[10px] capitalize text-[16px] font-[500] mb-[12px] cursor-pointer text-[gray] ${className}`}
            onClick={onClick ? onClick : () => navigate(-1)}
        >
            <FaArrowLeft /> orqaga
        </span>
    );
}