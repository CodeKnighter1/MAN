import { Button } from '@/components/ui/button';
import ProductCounter from '@/components/ProductCounter';
import { useEffect } from 'react';
import { SlBasket } from 'react-icons/sl';
import { useBasketStore } from '@/store/basketStore';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cn } from '@/lib/utils';
import { IoCloseOutline } from "react-icons/io5";

interface Product {
  id: number;
  price: string;
  image: string;
  title: string;
  description: string;
}

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  quantity?: number;
  setQuantity?: (q: number) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isOpen,
  onClose,
  quantity = 1,
  setQuantity = () => { },
}) => {
  const addToBasket = useBasketStore((state) => state.addToBasket);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
      document.documentElement.style.overflow = 'hidden';
      document.documentElement.style.height = '100vh';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
      document.documentElement.style.overflow = '';
      document.documentElement.style.height = '';
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const priceNumber = Number(product.price.replace(/[^\d.]/g, ""));
  const totalPrice = priceNumber * quantity;
  const currency = product.price.replace(/[\d.\s]/g, "").trim();

  const handleAddToBasket = () => {
    if (!product) return;
    addToBasket({
      id: product.id,
      name: product.title,
      img: product.image,
      price: product.price,
      count: quantity,
    });
    onClose();
  };

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={onClose}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 backdrop-blur-sm z-[998]" />
        <DialogPrimitive.Content aria-describedby="product-modal-desc" className={cn("fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] sm:max-w-md md:max-w-2xl lg:max-w-4xl justify-center items-center bg-card text-card-foreground rounded-xl p-0 shadow-md border border-border z-[999]")}>
          <div className="grid grid-cols-1  md:grid-cols-2">
            {/* Left card: img */}
            <div className="p-4 md:p-6 flex flex-col items-center justify-center bg-kategory rounded-t-xl md:rounded-l-xl md:rounded-tr-none">
              <img
                src={product.image}
                alt={product.title}
                className="w-full max-h-[320px] object-contain rounded-xl shadow-md transition-transform duration-300 hover:scale-105 hover:brightness-110"
              />

            </div>
            {/* Right card: content */}
            <div className="flex flex-col p-4 md:p-6">
              <Button
                variant="ghost"
                onClick={onClose}
                className="absolute top-4 right-4 text-muted-foreground hover:text-destructive"
              >
                <IoCloseOutline className="text-2xl" />
              </Button>
              <div className="flex-grow">
                <DialogPrimitive.Title asChild>
                  <h2 className="text-2xl sm:text-3xl font-serif mb-2 tracking-wide leading-snug">
                    {product.title}
                  </h2>
                </DialogPrimitive.Title>
                <p className="text-sm leading-relaxed text-foreground/80">
                  {product.description}
                </p>
              </div>
              <div className="mt-6 flex flex-col justify-start">
                <div className='flex items-center gap-4'>
                  <ProductCounter count={quantity} setCount={setQuantity} className='mb-4 w-max' />
                  <p className="mb-4 text-2xl sm:text-3xl font-sans text-primary">
                    {totalPrice}
                    {currency && <span className="ml-1">{currency}</span>}
                  </p>
                </div>
                <Button
                  onClick={handleAddToBasket}
                  className="w-full h-12 font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <SlBasket className="text-xl" />
                  Добавить в корзину
                </Button>
              </div>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

export default ProductModal;