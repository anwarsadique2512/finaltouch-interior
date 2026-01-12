"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";


const slides = [
  {
    image: "/hero/hero-1.avif",
    title: "Designing Spaces",
    subtitle: "That Feel Like Home",
    tagline:
      "Elegant, modern, and functional interiors crafted for your lifestyle.",
  },
  {
    image: "/hero/hero-2.avif",
    title: "Luxury Interior",
    subtitle: "Design Solutions",
    tagline:
      "Transforming homes with premium designs and flawless execution.",
  },
  {
    image: "/hero/hero-3.avif",
    title: "Inspired Living",
    subtitle: "Starts Here",
    tagline:
      "Where creativity meets comfort and timeless style.",
  },

  {
  image: "/hero/hero-4.avif",
  title: "Crafting Beautiful",
  subtitle: "Living Spaces",
  tagline:
    "Thoughtfully designed interiors that blend style, comfort, and purpose.",
},
{
  image: "/hero/hero-5.jpg",
  title: "Modern Designs",
  subtitle: "Made for You",
  tagline:
    "Personalized interior solutions that reflect your taste and lifestyle.",
},
{
  image: "/hero/hero-6.jpeg",
  title: "Where Style",
  subtitle: "Meets Comfort",
  tagline:
    "Creating elegant spaces that feel warm, welcoming, and timeless.",
},

];

export default function HomePage() {
  const [current, setCurrent] = useState(0);

  // AUTO SLIDE
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000); // 4 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      {/* HERO SLIDER */}
      <section className="relative h-[80vh] overflow-hidden">

        {/* SLIDES */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* BACKGROUND IMAGE */}
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/60" />
          </div>
        ))}

        {/* CONTENT */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div className="max-w-3xl text-white">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              {slides[current].title} <br />
              {slides[current].subtitle}
            </h1>

            <p className="mt-6 text-gray-200 text-base md:text-lg">
              {slides[current].tagline}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="/contact"
                className="px-8 py-3 bg-white text-black font-medium rounded hover:bg-gray-200 transition"
              >
                Book Free Consultation
              </a>

              <a
                href="/projects"
                className="px-8 py-3 border border-white rounded hover:bg-white hover:text-black transition"
              >
                View Our Work
              </a>
            </div>
          </div>
        </div>

        {/* DOTS */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-3 w-3 rounded-full ${
                index === current ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>
 

{/* SERVICES SECTION */}
      <section className="bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 py-20">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* SECTION TITLE */}
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our Interior Services
            </h2>
            <p className="mt-4 text-gray-600">
              Complete interior solutions designed to match your lifestyle and taste.
            </p>
          </div>

          {/* SERVICES GRID */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            
            {/* CARD 1 */}
            <div className="p-8 border rounded-lg transition transform hover:scale-105 hover:border-gray-400">
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="text-xl font-semibold">Home Interiors</h3>
              <p className="mt-3 text-gray-600">
                Stylish living rooms, bedrooms, and complete home interiors.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="p-8 border rounded-lg transition transform hover:scale-105 hover:border-gray-400">
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="text-xl font-semibold">Office Interiors</h3>
              <p className="mt-3 text-gray-600">
                Smart and productive office spaces with modern aesthetics.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="p-8 border rounded-lg transition transform hover:scale-105 hover:border-gray-400">

              <div className="text-4xl mb-4">🍽️</div>
              <h3 className="text-xl font-semibold">Modular Kitchen</h3>
              <p className="mt-3 text-gray-600">
                Premium modular kitchens with space-saving designs.
              </p>
            </div>

            {/* CARD 4 */}
            <div className="p-8 border rounded-lg transition transform hover:scale-105 hover:border-gray-400">
              <div className="text-4xl mb-4">🛋️</div>
              <h3 className="text-xl font-semibold">Living Room Design</h3>
              <p className="mt-3 text-gray-600">
                Elegant and comfortable living room interiors.
              </p>
            </div>

            {/* CARD 5 */}
            <div className="p-8 border rounded-lg transition transform hover:scale-105 hover:border-gray-400">
              <div className="text-4xl mb-4">🛏️</div>
              <h3 className="text-xl font-semibold">Bedroom Design</h3>
              <p className="mt-3 text-gray-600">
                Cozy and stylish bedroom interiors for perfect comfort.
              </p>
            </div>

            {/* CARD 6 */}
            <div className="p-8 border rounded-lg transition transform hover:scale-105 hover:border-gray-400">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold">3D Design & Planning</h3>
              <p className="mt-3 text-gray-600">
                Visualize your space with realistic 3D interior designs.
              </p>
            </div>

          </div>
        </div>
      </section>

            {/* PROJECTS SECTION */}
      <section className="bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 py-20">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* SECTION TITLE */}
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our Recent Projects
            </h2>
            <p className="mt-4 text-gray-600">
              A glimpse of beautifully crafted interiors by FinalTouch.
            </p>
          </div>

          {/* PROJECT GRID */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            
            {[
              "project-1.jpeg",
              "project-2.jpeg",
              "project-3.jpeg",
              "project-4.jpeg",
              "project-5.jpeg",
              "project-6.jpeg",
            ].map((img, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-lg"
              >
                <img
                  src={`/projects/${img}`}
                  alt="FinalTouch Interior Project"
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
                />

                {/* OVERLAY */}
 <div className="absolute inset-0 bg-white bg-opacity-0 opacity-0 group-hover:opacity-0 transition duration-300 flex items-center justify-center" />                  
  <span className="text-white text-lg font-medium">
                   {/* View Project  */}
                  </span>
                </div>
              
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <a
              href="/projects"
              className="inline-block px-8 py-3 bg-black text-white rounded"
            >
              View All Projects
            </a>
          </div>

        </div>
      </section>

<section className="bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 py-20">
  <div className="max-w-7xl mx-auto px-6">

    {/* TITLE */}
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold">
        What Our Clients Say
      </h2>
      <p className="mt-4 text-gray-600">
        Trusted by homeowners and businesses.
      </p>
    </div>

    {/* SLIDER */}
    <div className="mt-14">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        spaceBetween={30}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >

        {/* SLIDE 1 */}
        <SwiperSlide>
          <div className="p-8 border rounded-lg bg-white transition hover:scale-105">
            <div className="text-yellow-400">★★★★★</div>
            <p className="mt-4 text-gray-600">
              FinalTouch transformed our home beautifully.
            </p>
            <h4 className="mt-6 font-semibold">— Ayesha Khan</h4>
            <span className="text-sm text-gray-500">Mumbai</span>
          </div>
        </SwiperSlide>

        {/* SLIDE 2 */}
        <SwiperSlide>
          <div className="p-8 border rounded-lg bg-white transition hover:scale-105">
            <div className="text-yellow-400">★★★★★</div>
            <p className="mt-4 text-gray-600">
              Very professional team. Modular kitchen is amazing.
            </p>
            <h4 className="mt-6 font-semibold">— Rahul Mehta</h4>
            <span className="text-sm text-gray-500">Pune</span>
          </div>
        </SwiperSlide>

        {/* SLIDE 3 */}
        <SwiperSlide>
          <div className="p-8 border rounded-lg bg-white transition hover:scale-105">
            <div className="text-yellow-400">★★★★★</div>
            <p className="mt-4 text-gray-600">
              Excellent planning and execution.
            </p>
            <h4 className="mt-6 font-semibold">— Sana Shaikh</h4>
            <span className="text-sm text-gray-500">Bangalore</span>
          </div>
        </SwiperSlide>


                {/* SLIDE 4 */}
        <SwiperSlide>
          <div className="p-8 border rounded-lg bg-white transition hover:scale-105">
            <div className="text-yellow-400">★★★★★</div>
            <p className="mt-4 text-gray-600">
              Excellent planning and execution.
            </p>
            <h4 className="mt-6 font-semibold">— Rajat Shukla</h4>
            <span className="text-sm text-gray-500">Delhi</span>
          </div>
        </SwiperSlide>


                {/* SLIDE 5 */}
        <SwiperSlide>
          <div className="p-8 border rounded-lg bg-white transition hover:scale-105">
            <div className="text-yellow-400">★★★★★</div>
            <p className="mt-4 text-gray-600">
              Excellent planning and execution.
            </p>
            <h4 className="mt-6 font-semibold">— Shaikh Imran</h4>
            <span className="text-sm text-gray-500">Bhopal</span>
          </div>
        </SwiperSlide>



      </Swiper>
    </div>

  </div>
</section>

            {/* WHY CHOOSE US */}
      <section className="bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 py-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* SECTION TITLE */}
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Choose FinalTouchInteriors
            </h2>
            <p className="mt-4 text-gray-600">
              We deliver interiors that combine beauty, comfort, and durability.
            </p>
          </div>

          {/* FEATURES GRID */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

            <div className="p-8 border bg-white  rounded-lg transition transform hover:scale-105 hover:border-gray-400">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-semibold text-lg">Expert Design</h3>
              <p className="mt-2 text-gray-600 text-sm">
                Experienced designers crafting personalized interiors.
              </p>
            </div>

            <div className="p-8 border bg-white  rounded-lg transition transform hover:scale-105 hover:border-gray-400">
              <div className="text-4xl mb-4">⏱️</div>
              <h3 className="font-semibold text-lg">On-Time Delivery</h3>
              <p className="mt-2 text-gray-600 text-sm">
                We respect your time and always deliver as promised.
              </p>
            </div>

            <div className="p-8 border bg-white  rounded-lg transition transform hover:scale-105 hover:border-gray-400">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="font-semibold text-lg">Premium Quality</h3>
              <p className="mt-2 text-gray-600 text-sm">
                High-quality materials and flawless finishing.
              </p>
            </div>

            <div className="p-8 border bg-white  rounded-lg transition transform hover:scale-105 hover:border-gray-400">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="font-semibold text-lg">Transparent Pricing</h3>
              <p className="mt-2 text-gray-600 text-sm">
                No hidden costs. Clear and honest pricing structure.
              </p>
            </div>

          </div>
        </div>
      </section>




    </main>
  );
}
