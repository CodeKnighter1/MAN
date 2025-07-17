import { useEffect, useRef, useState } from "react"

type Props = {
      alt: string,
      styleClass?: string,
      srcset: string
}

const LazyImage: React.FC<Props> = ({ alt, srcset, styleClass }) => {
      const [isLoader, setIsLoader] = useState<boolean>(false)
      const elementRef = useRef<HTMLDivElement | null>(null)

      useEffect(() => {

            const isContent = new IntersectionObserver(([elem]) => {
                  if (elem.isIntersecting) {
                        setIsLoader(true)
                        isContent.disconnect()
                  }
            }, { threshold: 0.1 }
            )

            if (elementRef.current) {
                  isContent.observe(elementRef.current)
            }

            return () => isContent.disconnect()

      }, [])

      return (
            <div ref={elementRef} className={styleClass}>
                  {
                        isLoader ?
                              <img src={srcset} alt={alt} loading="lazy" className={`w-full h-full object-fill ${styleClass || ''}`} />
                              : <div className="w-full h-full bg-gray-400"></div>
                  }
            </div>
      )

}

export default LazyImage