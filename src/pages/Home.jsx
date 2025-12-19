import HeroSlider from "../components/HeroSlider";
import Slideshow from "../components/Slideshow";
import { slides } from "../constants";

import React from 'react'

function Home() {
    const myImages = [
        { url: 'pic1.jpg', title: 'រូបទី១' },
        { url: 'pic2.jpg', title: '' }
    ];

    return (
        <main className="h-full">
            <HeroSlider data={slides} autoPlayTime={5000} />

            <section className="p-10">
                <h2 className="text-3xl">Welcome to Tesla Store</h2>
            </section>

            <Slideshow data={myImages} autoPlayTime={2000} />



        </main>
    );
}

export default Home