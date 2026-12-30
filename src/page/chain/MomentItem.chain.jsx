import React, { useState } from 'react'
import { CarouselItem } from '../../components/ui/carousel'
import { Button } from '../../components/ui/button'
const MomentItemChain = ({item: {id,img,smallImg,icon,size}}) => {
    const [isHover,setIsHover] = useState(false);
    const handleMouseEnter = () => {
        setIsHover(true)
    };
    const handleMouseLeave = () => {
        setIsHover(false)
    }
    return (
        <CarouselItem onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}  className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6" >
            <a href={img}  className="hotel-moment-lightbox relative block w-full" data-gallery="hotel-moments">
                <img src={smallImg} alt="Hotel moment" className={`block w-full rounded-2xl object-cover ${
                    size === 'short' ? 'h-44 md:h-48 xl:h-44' :
                    size === 'medium' ? 'h-56 md:h-64 xl:h-64' :
                    'h-64 md:h-72 xl:h-[296px]'
                }`} />
                <div className={`bg-dark w-full h-full  rounded-2xl absolute flex justify-center items-center top-0 opacity-0 ${isHover && "opacity-100 duration-200" }`}>
                    <Button >{icon}</Button>
                </div>
            </a>
        </CarouselItem>
    )
}

export default MomentItemChain
