import React from 'react';
import Head from 'next/head';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import FeaturedProducts from '../components/home/FeaturedProducts';
import NewProducts from '../components/home/NewProducts';
import News from '../components/home/News';

const Home: React.FC = () => {
  return (
    <>
      <Head>
        <title>FreshNest - Thực Phẩm Tươi Mỗi Ngày</title>
        <meta name="description" content="FreshNest - Rau củ sạch và Hải sản tươi sống giao tận nhà trong 2 giờ." />
      </Head>

      <main className="home-page">
        <Hero />
        <Categories />
        <FeaturedProducts />
        <NewProducts />
        <News />
      </main>
    </>
  );
};

export default Home;
