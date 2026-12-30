import React, { useEffect } from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '../../components/ui/carousel'
import Autoplay from "embla-carousel-autoplay"
import GLightbox from 'glightbox'
import 'glightbox/dist/css/glightbox.min.css'
import { BsFullscreen,BsPlayCircleFill  } from "react-icons/bs";
import MomentItemChain from './MomentItem.chain';

const MomentsChain = () => {
    useEffect(() => {
        const lightbox = GLightbox({
            selector: '.hotel-moment-lightbox',
            touchNavigation: true,
            loop: true,
            zoomable: true,
        })

        return () => lightbox.destroy()
    }, [])

    const images = [
        {
            id: 1,
            img: "offer-2.jpg",
            smallImg: "offer-2.jpg",
            size: "tall",
            icon : <BsFullscreen/>
        },
        {
            id: 2,
            img: "moment-1.jpg",
            smallImg: "moment-1.jpg",
            size: "tall",
            icon : <BsFullscreen/>
        },
        {
            id: 3,
            img: "moment-2.jpg",
            smallImg: "moment-2.jpg",
            size: "short",
            icon : <BsFullscreen/>
        },
        {
            id: 4,
            img: "moment-3.jpg",
            smallImg: "moment-3.jpg",
            size: "medium",
            icon : <BsFullscreen/>
        },
        {
            id: 5,
            img: "moment-4.jpg",
            smallImg: "moment-4.jpg",
            size: "short",
            icon : <BsFullscreen/>
        },
        {
            id: 6,
            img: "moment-5.jpg",
            smallImg: "moment-5.jpg",
            size: "tall",
            icon : <BsFullscreen/>

        },
        {
            id: 7,
            img: "https://www.youtube.com/embed/tXHviS-4ygo",
            smallImg: "moment-6.jpg",
            size: "medium",
            icon : <BsPlayCircleFill/>

        },
        {
            id: 8,
            img: "moment-7.jpg",
            smallImg: "moment-7.jpg",
            size: "tall",
            icon : <BsFullscreen/>

        }
    ]
    return (
        <section className='py-7'>
            <h1 className='text-center text-3xl md:text-4xl lg:text-5xl xl:text-5xl font-heading font-bold mb-10'>Our Hotel Precious Moments</h1>
            <Carousel opts={{
                align: "start",
                loop: true,
                skipSnaps: false,
            }}       plugins={[
                Autoplay({
                  delay: 5000,
                  stopOnMouseEnter: true,
                  stopOnInteraction: false,
                }),
              ]}
        
                className="group px-4">
                <CarouselContent className='flex items-end'>
                    {images.map(i => <MomentItemChain key={i.id} item={i} />)}


                </CarouselContent>
                <CarouselPrevious aria-label="Previous hotel moments" className="top-1/2 left-4 z-10 w-12 h-12 -translate-y-1/2 rounded-full bg-dark/60 text-gray-100 border-none opacity-100 hover:bg-dark/80 hover:text-gray-100 transition duration-300" />
                <CarouselNext aria-label="Next hotel moments" className="top-1/2 right-4 z-10 w-12 h-12 -translate-y-1/2 rounded-full bg-dark/60 text-gray-100 border-none opacity-100 hover:bg-dark/80 hover:text-gray-100 transition duration-300" />
            </Carousel>
        </section>

    )
}

export default MomentsChain
