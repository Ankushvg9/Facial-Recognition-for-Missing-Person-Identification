import React from "react";
import Navbar from "../navbar/Navbar";
import herobg from './hero-bg2.jpg';

const Index = () => {
  return (
    <div>
      <section className="relative w-full h-screen">
        <img
          className="absolute inset-0 w-full h-full object-cover object-center"
          src={herobg}
          alt="background"
        />

        {/* Content */}
        <div className="relative z-10 flex items-center justify-end h-full bg-black bg-opacity-50">
          <div className="text-center px-4 max-w-2xl">
            <h1 className="text-white text-5xl lg:text-6xl font-black mb-6">
              SafeReturn
            </h1>
            <p className="text-indigo-200 uppercase text-2xl mb-4 font-semibold">
              Because every missing person deserves a path back home
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
