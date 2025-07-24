import { RxExit } from "react-icons/rx";
import { AiOutlineInfoCircle } from "react-icons/ai";
import { BsBell } from "react-icons/bs";
import { CiLocationOn } from "react-icons/ci";
import { AiOutlineHeart } from "react-icons/ai";
import { IoIosPaper } from "react-icons/io";
import { BiUserCircle } from "react-icons/bi";
import salat1 from "@/images/salat1.webp"
import xolodniy1 from "@/images/xolodnaya zakuska.webp"
import shurva1 from "@/images/shurva.webp"
import turechiskiy1 from "@/images/turechiskiy donar.webp"
import type { ProfileMenuesType } from "@/types";
import type { ComponentType } from "react";
export const HeaderCarouselData: string[] = [
    "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2F3d45fd58-755b-43c9-896f-9b183860f966&w=1920&q=75",
    "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2F3d45fd58-755b-43c9-896f-9b183860f966&w=1920&q=75",
]
export const ProfileMenusData: ProfileMenuesType[] = [
    { id: 0, name: "Shaxsiy ma'lumotlarim", Icon: BiUserCircle, slug: "" },
    { id: 1, name: "Buyurtmalarim", Icon: IoIosPaper, slug: "orders" },
    { id: 2, name: "Sevimlilar", Icon: AiOutlineHeart, slug: "favourites" },
    { id: 3, name: "Manzillarim", Icon: CiLocationOn, slug: "addresses" },
    { id: 4, name: "Bildirishnomalar", Icon: BsBell, slug: "notifications" },
    { id: 5, name: "Biz haqimizda", Icon: AiOutlineInfoCircle, slug: "about" },
    { id: 6, name: "Chiqish", Icon: RxExit, slug: "leave" },
]
export interface Product {
    id: number;
    price: string;
    image: string;
    title: string;
    description: string;
}

export const products: Product[] = [
    {
        id: 1,
        price: '67000 UZS',
        image: 'https://f3de18c8-cd97-436c-ad9e-8e1dc2839628.selstorage.ru/ru/bursadoner/13984/bbea4362-dd59-4342-9aac-cb9207607806-752x552x100.webp',
        title: 'Steak Salat',
        description: 'A delicious and refreshing salad.'
    },
    {
        id: 2,
        price: '45000 UZS', 
        image: 'https://f3de18c8-cd97-436c-ad9e-8e1dc2839628.selstorage.ru/ru/bursadoner/13984/bbea4362-dd59-4342-9aac-cb9207607806-752x552x100.webp',
        title: 'Caesar Salad',
        description: 'A delicious and refreshing salad.'
    },
    {
        id: 3,
        price: '42000 UZS',
        image: 'https://f3de18c8-cd97-436c-ad9e-8e1dc2839628.selstorage.ru/ru/bursadoner/13984/bbea4362-dd59-4342-9aac-cb9207607806-752x552x100.webp',
        title: 'Turechiskiy donar',
        description: 'A delicious and refreshing salad.'
    },
    {
        id: 4,
        price: '37000 UZS',
        image: 'https://f3de18c8-cd97-436c-ad9e-8e1dc2839628.selstorage.ru/ru/bursadoner/13984/bbea4362-dd59-4342-9aac-cb9207607806-752x552x100.webp',
        title: 'Lorem-4',
        description: 'A delicious and refreshing salad.'
    },
];

// Define the type for data items
export type DataItem = {
    id: string;
    title: string;
    image?: ComponentType<{ className?: string }>;
    imageSrc?: string; // for static images
};

export const data: DataItem[] = [
    {
        id: "task-management",
        title: "Salatlar",
        imageSrc: salat1, // static image
    },
    {
        id: "analytics",
        title: "Muzdek zakuskalar",
        imageSrc: xolodniy1,
    },
    {
        id: "profile",
        title: "Shurvalar",
        imageSrc: shurva1,
    },
    {
        id: "settings",
        title: "Turechiskey donarlar",
        imageSrc: turechiskiy1,
    },
    {
        id: "Asosiy ovqatlar",
        title: "Asosiy ovqatlar",
        imageSrc: shurva1,
    }
];
