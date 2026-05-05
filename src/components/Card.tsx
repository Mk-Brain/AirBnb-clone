import type React from "react";
import { FaStar } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"

interface CardProps{
    id :number
    city : string
    country : string
    dates: string
    price_per_night: number
    rating: number
    owner: string
    images : string[]
}

const Card: React.FC<CardProps> = (props) => {
    const {images, ...otherProps} = props
    return (
        <div className="relative flex flex-col h-96 overflow-hidden cursor-pointer">
            <div className="text-white absolute top-5 right-5 z-50 text-xl">
                <FaHeart/>
            </div>
            <Carousel showStatus={false} showIndicators={true} showThumbs={false} infiniteLoop={false} autoPlay={false}>
                {
                    images.map((item, index)=>(
                        <div key={index}>
                            <img src={item} alt={`image ${index + 1}`} className="carousel-image rounded-xl"/>
                        </div>
                    ))
                }
            </Carousel>
            <div className="px-1 py-2">
                <div className="flex justify-between items-center gap-1">
                    <h1 className="font-bold text-sm">{otherProps.city}, {otherProps.country}</h1>
                    <span className="flex justify-center items-center">
                        <FaStar/>
                        {otherProps.rating}
                    </span>
                </div>
                <p className="text-gray text-sm">
                    Proposer par : {otherProps.owner}
                </p>
                <p className="text-gray text-sm">
                    {otherProps.dates}
                </p>
                <p className="text-gray text-sm">
                    <b>{otherProps.price_per_night}£</b><span> par nuit</span>
                </p>
            </div>
            
        </div>
    );
};

export default Card;