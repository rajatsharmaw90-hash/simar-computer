import React from "react";
import Navbar from "../components/navbar";
import Hero from "../components/Hero";
import Commitment from "../components/commitments";
import Category from "../components/components-category";
import BrowseCategory from "../components/browseCategory";
import GamingAd from "../components/gamingAd";
import GamingProducts from "../components/gaming-products";
import TopProducts from "../components/topproducts";
import Brands from "../components/brands";

function Home(){
    return(
        <>
        <Navbar />
        <Hero />
        <Commitment />
        <BrowseCategory />
        <Category />
        <GamingAd />
        <GamingProducts />
        <TopProducts />
        <Brands />
        </>
    )
}
export default Home;