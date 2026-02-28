import React from 'react';
import Navbar from './Components/navbar';
import Hero from './Components/hero';
import Collection from './Components/collection'; 
import CardList from './Components/cardlist';
import DealList from './Components/dealList';
import Footer from './Components/footer';

export default function HomePage(){
    return (
        <div>
            <Navbar />
            <Hero />
            <Collection />
            <CardList />
            <DealList/>
            <Footer />
        </div>
    );
}