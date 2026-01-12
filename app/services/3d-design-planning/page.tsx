"use client";
import Image from "next/image";
import { useEffect, useState } from "react";


/* ================= SIMPLE COUNTER (NO LIBRARY) ================= */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1500;
    const stepTime = 20;
    const increment = Math.ceil(end / (duration / stepTime));

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export default function HomeInteriorsPage() {
  return (
    <>

      {/* ================= HERO + IMAGE GRID ================= */}
    <section className="min-h-screen bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 py-10 px-6">

        {/* HEADING */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            3D-Design & Planning
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We design beautiful, functional, and elegant 3D Design & Planning interiors that
            reflect your lifestyle and personality.
          </p>
        </div>

        {/* IMAGE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* CARD 1 */}
          <div className="group rounded-xl overflow-hidden shadow-md">
            <Image
              src="/home-interiors/living.jpg.jpeg"
              alt="Living Room Interior"
              width={400}
              height={300}
              className="object-cover w-full h-64 group-hover:scale-105 transition"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">Living Room</h3>
              <p className="text-sm text-gray-600">
                Modern & cozy living room designs.
              </p>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="group rounded-xl overflow-hidden shadow-md">
            <Image
              src="/home-interiors/kitchen.jpg.jpeg"
              alt="Modular Kitchen"
              width={400}
              height={300}
              className="object-cover w-full h-64 group-hover:scale-105 transition"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">Modular Kitchen</h3>
              <p className="text-sm text-gray-600">
                Smart storage & elegant finishes.
              </p>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="group rounded-xl overflow-hidden shadow-md">
            <Image
              src="/home-interiors/bedroom.jpg.jpeg"
              alt="Bedroom Interior"
              width={400}
              height={300}
              className="object-cover w-full h-64 group-hover:scale-105 transition"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">Bedroom</h3>
              <p className="text-sm text-gray-600">
                Peaceful & luxury bedroom interiors.
              </p>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="group rounded-xl overflow-hidden shadow-md">
            <Image
              src="/home-interiors/office.jpg.png"
              alt="Home Office Interior"
              width={400}
              height={300}
              className="object-cover w-full h-64 group-hover:scale-105 transition"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">Home Office</h3>
              <p className="text-sm text-gray-600">
                Functional & productivity-focused designs.
              </p>
            </div>
          </div>

        </div>
      </section>

    <section className="bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 py-14 px-6">
  <div className="max-w-7xl mx-auto">

    {/* STATS */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

      {[
        {
          value: 25,
          label: "Years of Excellence",
          suffix: "+",
          bg: "from-yellow-100 to-orange-100",
          text: "text-orange-600",
          image: "/images/trophy-svgrepo-com.svg",
        },
        {
          value: 120,
          label: "Projects Completed",
          suffix: "+",
          bg: "from-green-100 to-emerald-100",
          text: "text-green-600",
          image: "/images/build-outline-svgrepo-com.svg",
        },
        {
          value: 300,
          label: "Happy Clients",
          suffix: "+",
          bg: "from-blue-100 to-indigo-100",
          text: "text-blue-600",
          image: "/images/user-heart-svgrepo-com.svg",
        },
        {
          value: 98,
          label: "Client Satisfaction",
          suffix: "%",
          bg: "from-pink-100 to-purple-100",
          text: "text-purple-600",
          image: "/images/users-svgrepo-com.svg",
        },
      ].map((item, index) => (
        <div
          key={index}
          className={`group rounded-2xl p-10 text-center shadow-md bg-gradient-to-br ${item.bg}`}
        >

          {/* ✅ SVG IMAGE */}
          <img
            src={item.image}
            alt={item.label}
            className="w-14 h-14 mx-auto mb-4 transition-transform duration-300 group-hover:scale-110"
          />

          {/* NUMBER */}
          <h3 className={`text-5xl font-bold ${item.text}`}>
            <Counter value={item.value} suffix={item.suffix} />
          </h3>

          {/* LABEL */}
          <p className="mt-4 text-gray-700 font-medium">
            {item.label}
          </p>

          {/* DECOR LINE */}
          <div
            className={`w-16 h-1 mx-auto mt-4 rounded ${item.text.replace(
              "text",
              "bg"
            )}`}
          />
        </div>
      ))}

    </div>
  </div>
</section>
          {/* EXPERIENCE CONTENT */}
          <div className="py-10 bg-gray-100">
          <div className="max-w-4xl mx-auto text-center bg-gray/60 rounded-2xl p-10">
            <h2 className="text-3xl font-bold mb-6">
              Maximize Your Home Designing Experience
            </h2>

            <div className="grid gap-4 text-left text-gray-700">
              <p><strong>1. Join Our Newsletter:</strong> Weekly inspiration & tips.</p>
              <p><strong>2. Build Your Lookbook:</strong> Save designs you love.</p>
              <p><strong>3. Explore Pre-Styled Rooms:</strong> Ready-made ideas.</p>
              <p><strong>4. Let’s Chat:</strong> Connect with our experts.</p>
              <p><strong>5. Stay Social:</strong> Follow us everywhere.</p>
            </div>
          </div>
          </div>



      {/* ================= NEWSLETTER ================= */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-2xl bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8">

            <div className="max-w-xl">
              <h2 className="text-3xl font-bold mb-3">
                Subscribe to our newsletter
              </h2>
              <p className="text-gray-700">
                Get exclusive insights delivered weekly.
              </p>
            </div>

            <form className="flex w-full md:w-auto gap-3">
              <input
                type="email"
                placeholder="your email"
                className="w-full md:w-64 px-5 py-3 rounded-full outline-black"
              />
              <button
                type="submit"
                className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full"
              >
                Subscribe
              </button>
            </form>

          </div>
        </div>
      </section>

    </>
  );
}
