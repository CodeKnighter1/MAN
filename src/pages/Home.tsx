import { useState, useEffect, useRef } from "react";
import Header from "@/components/Home/Header";
import { Sidebar, SidebarContent, SidebarInset } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import {motion} from 'framer-motion';

import ProductCard from '@/components/Product/ProductCard';
import ProductModal from '@/components/Product/ProductModal';
import { products, data, type Product } from "@/constants";
import Search from "@/components/Search";
import Footer from "@/components/shared/Footer/Footer";

export function Home() {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleCardClick = (product: Product) => {
        setSelectedProduct(product);
        setQuantity(1);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };
    const [activeLink, setActiveLink] = useState(data[0].id);
    const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
    const mainRef = useRef<HTMLElement | null>(null);
    const isClickScrolling = useRef(false);
    const scrollTimeout = useRef<number | null>(null);
    const activeLinkRef = useRef(activeLink);

    useEffect(() => {
        activeLinkRef.current = activeLink;
    }, [activeLink]);

    useEffect(() => {
        const mainElement = mainRef.current;
        if (!mainElement) return;

        let throttleTimeout: number | null = null;

        const handleScroll = () => {
            if (isClickScrolling.current) return;

            if (throttleTimeout) return;

            throttleTimeout = window.setTimeout(() => {
                const triggerPoint = mainElement.getBoundingClientRect().top + mainElement.offsetHeight / 3;
                let newActiveLink = "";

                for (const sectionData of data) {
                    const section = sectionRefs.current[sectionData.id];
                    if (section && section.getBoundingClientRect().top <= triggerPoint) {
                        newActiveLink = sectionData.id;
                    }
                }

                if (mainElement.scrollTop < 50) {
                    newActiveLink = data[0].id;
                }
                else if (mainElement.scrollHeight - mainElement.scrollTop - mainElement.clientHeight < 50) {
                    newActiveLink = data[data.length - 1].id;
                }

                if (newActiveLink && newActiveLink !== activeLinkRef.current) {
                    setActiveLink(newActiveLink);
                }

                throttleTimeout = null;
            }, 100);
        };

        mainElement.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", handleScroll);

        return () => {
            mainElement.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
            if (throttleTimeout) {
                clearTimeout(throttleTimeout);
            }
        };
    }, []);

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        isClickScrolling.current = true;
        setActiveLink(id);

        const section = sectionRefs.current[id];
        if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        if (scrollTimeout.current) {
            clearTimeout(scrollTimeout.current);
        }

        scrollTimeout.current = window.setTimeout(() => {
            isClickScrolling.current = false;
            scrollTimeout.current = null;
        }, 1000);
    };

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            <div className="flex flex-col lg:flex-row flex-1 h-auto">
                {isClient && (
                    <Sidebar
                        className="hidden lg:block w-72 px-4 mt-[77px] bg-card dark:bg-card shadow-lg"
                    >
                        <SidebarContent>
                            <nav className="flex flex-col gap-2 pl-2">
                                {data.map((item) => (
                                    <a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        onClick={(e) => handleLinkClick(e, item.id)}
                                        className={cn(
                                            "bg-kategory flex items-center gap-3 rounded-xl shadow-lg dark:shadow-md px-2 py-3 text-sm font-medium transition-all duration-200 hover:scale-[1.02] hover:shadow hover:bg-muted hover:text-primary text-foreground",
                                            {
                                                "bg-muted font-semibold text-primary shadow-inner": activeLink === item.id,
                                            }
                                        )}
                                    >
                                        {item.image && <item.image className="h-6 w-6 text-primary" />}
                                        {item.imageSrc && (
                                            <img
                                                src={item.imageSrc}
                                                className="h-12 w-12 object-contain rounded-md"
                                                alt={item.title}
                                            />
                                        )}
                                        <span className="truncate">{item.title}</span>
                                    </a>
                                ))}
                            </nav>
                        </SidebarContent>
                    </Sidebar>

                )}

                <SidebarInset
                    ref={mainRef}
                    className="scrollbar-thin flex-1 p-6 pt-[10px] h-full overflow-visible bg-background"
                >
                    {/* Header – harakatlanadi */}
                    <Header />

                    {/* Search – joyida turadi */}
                    <div className="w-full sticky top-0 lg:top-16 z-30 bg-background/90 backdrop-blur-md pt-2 pb-2">
                        <Search />
                    </div>

                    {/* Kategoriyalar – 1024px dan keyin chiqadi, joyida turadi */}
                    
                    {/* // Sticky nav (desktop va tablet) */}
                    <motion.nav
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="sticky top-[75px] z-30 hidden md:block lg:hidden mt-2 bg-background"
                    >
                        <div className="bg-background/90 rounded-xl shadow-md p-2 border border-border overflow-x-auto whitespace-nowrap scrollbar-thin scrollbar-hide md:h-16">
                            {data.map((item) => (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    onClick={(e) => handleLinkClick(e, item.id)}
                                    className={cn(
                                        "inline-flex items-center gap-2 rounded-lg px-3 py-1 text-base md:text-md font-medium transition-all duration-150 hover:scale-105 hover:shadow hover:bg-muted/70 mx-1 md:h-10",
                                        { "bg-muted font-semibold text-primary": activeLink === item.id }
                                    )}
                                >
                                    {item.image && <item.image className="h-6 w-6" />}
                                    {item.imageSrc && (
                                        <img src={item.imageSrc} className="h-6 w-6 object-contain" alt={item.title} />
                                    )}
                                    <span className="truncate">{item.title}</span>
                                </a>
                            ))}
                        </div>
                    </motion.nav>
{/* 
// Sticky nav (mobil) */}
                    <motion.nav
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
                        className="block md:hidden sticky top-[79px] z-30 mt-2 bg-background"
                    >
                        <div className="bg-background/90 rounded-xl shadow-md p-3 border border-border overflow-x-auto whitespace-nowrap scrollbar-thin scrollbar-hide flex items-center gap-2">
                            {data.map((item) => (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    onClick={(e) => handleLinkClick(e, item.id)}
                                    className={cn(
                                        "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 hover:scale-105 hover:shadow hover:bg-muted/70 mx-1",
                                        { "bg-muted font-semibold text-primary": activeLink === item.id }
                                    )}
                                >
                                    {item.image && <item.image className="h-4 w-4" />}
                                    {item.imageSrc && (
                                        <img src={item.imageSrc} className="h-5 w-5 object-contain" alt={item.title} />
                                    )}
                                    <span className="truncate">{item.title}</span>
                                </a>
                            ))}
                        </div>
                    </motion.nav>


                    {/* Product Sections */}
                    <div className="space-y-8 mt-6">
                        {data.map((item) => (
                            <section
                                key={item.id}
                                id={item.id}
                                ref={(el) => {
                                    sectionRefs.current[item.id] = el;
                                }}
                                className="scroll-mt-24"
                            >
                                <h2 className="text-3xl font-bold mb-6 md:mt-5 lg:mt-0 text-foreground">
                                    {item.title}
                                </h2>
                                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {products.map((product) => (
                                        <ProductCard
                                            key={product.id}
                                            price={product.price}
                                            title={product.title}
                                            image={product.image}
                                            description={product.description}
                                            onClick={() => handleCardClick(product)}
                                        />
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                </SidebarInset>

                <ProductModal
                    product={selectedProduct}
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    quantity={quantity}
                    setQuantity={setQuantity}
                />
            </div>

            <Footer />
        </div>
    );
}