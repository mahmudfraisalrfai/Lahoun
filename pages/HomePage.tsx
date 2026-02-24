
import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Destinations from '../components/Destinations';
import Hotels from '../components/Hotels';
import Articles from '../components/Articles';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <Services />
      <Destinations />
      <Hotels />
      <Articles />
    </>
  );
};

export default HomePage;
