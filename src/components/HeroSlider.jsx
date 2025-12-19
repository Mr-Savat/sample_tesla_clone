// components/HeroSlider.jsx
import React, { useState, useEffect } from "react";

const HeroSlider = ({ data=[], autoPlayTime = 4000 }) => {
    const [currentIndex, setCurrentIndex] = useState(0);


    const goToSlide = (index) => setCurrentIndex(index);
    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % data.length);
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + data.length) % data.length);

    useEffect(() => {
        if (data.length === 0) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % data.length);
        }, autoPlayTime);

        return () => clearInterval(interval);
    }, [data, autoPlayTime]);

    if (data.length === 0) return null;

    return (
        <div className="relative h-100vh w-full overflow-hidden bg-black text-white">
            {/* Background Image with Transition */}
            {data.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === currentIndex ? "opacity-100" : "opacity-0"
                        }`}
                    style={{ backgroundImage: `url(${slide.image})` }}
                />
            ))}

            {/* <div className="absolute inset-0 bg-black/40"></div> */}

            {/* Content */}
            <div className="relative h-full flex flex-col items-center pt-12 px-6 text-center z-10">
                <h1 className="text-6xl font-bold mb-4 transition-all duration-700">
                    {data[currentIndex].title}
                </h1>
                <p className="text-2xl text-gray-300 mb-2">
                    {data[currentIndex].subtitle}
                </p>
                <p className="text-lg text-gray-400 mb-8">
                    {data[currentIndex].date}
                </p>

                {/* Buttons */}
                <div className="flex flex-row gap-4 justify-center">
                    <button className="bg-blue-600 text-white px-10 py-2.5 rounded shadow-sm hover:bg-blue-700 transition-colors text-sm font-medium">
                        {data[currentIndex].button1}
                    </button>
                    <button className="bg-white/90 text-gray-800 px-10 py-2.5 rounded shadow-sm hover:bg-white transition-colors text-sm font-medium">
                        {data[currentIndex].button2}
                    </button>
                </div>

                {/* Slide indicators */}
                <div className="absolute bottom-6 flex justify-center space-x-2">
                    {data.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-white scale-125" : "bg-gray-600 hover:bg-gray-400"
                                }`}
                        />
                    ))}
                </div>

                {/* Navigation buttons */}
                <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 flex justify-between z-20">
                    <button
                        onClick={prevSlide}
                        className="p-2 rounded-full bg-black/30 hover:bg-black/50 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={nextSlide}
                        className="p-2 rounded-full bg-black/30 hover:bg-black/50 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>

    );
};

export default HeroSlider;