import { cn } from '@/lib/utils';
import { HeaderCarouselData } from './../../constants/index';
import Autoplay from "embla-carousel-autoplay"

import {
      Carousel,
      CarouselContent,
      CarouselItem,
} from "@/components/ui/carousel"
import LazyImage from '../shared/LazyLoad';

export default function Header() {
      return (
            <header>
                  <Carousel opts={{ loop: true, }} plugins={[
                        Autoplay({
                              delay: 2000,
                        }),
                  ]}>
                        <CarouselContent>
                              {HeaderCarouselData.map((item, index) =>
                                    <CarouselItem className={cn("h-[200px] md:h-[260px]")} key={index}>
                                          <LazyImage srcset={item} alt="" styleClass='w-full h-full rounded-3xl overflow-hidden' />
                                    </CarouselItem>
                              )}
                        </CarouselContent>
                  </Carousel>
            </header>
      );
}
