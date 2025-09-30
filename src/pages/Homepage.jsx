import React from "react";
import Navbar from "../components/Navbar";
import homeImg from "/homePage.jpg";
import { FaPaperPlane } from "react-icons/fa";
import { RiDiscountPercentFill } from "react-icons/ri";
import { MdOutlinePayment, MdGroups } from "react-icons/md";
import Footer from "../components/Footer";

const cards = [
  {
    icon: <FaPaperPlane />,
    title: "Airport",
    description: "We provide escart from the airport to the hotel",
  },
  {
    icon: <MdOutlinePayment />,
    title: "Easy booking",
    description: "Quick and easy booking of tours for upcoming",
  },
  {
    icon: <MdGroups />,
    title: "Best tour guide",
    description: "Our best tour gide is ready to guid your trip",
  },
  {
    icon: <RiDiscountPercentFill />,
    title: "Lots of promos",
    description: "Various promotions and drawings of tours",
  },
];

const tours = [
  {
    img: "/jeep.jpg",
    title: "jeep ride",
    price: "$100/person",
  },
  {
    img: "/Magelang.jpg",
    title: "Hiking",
    price: "$123/person",
  },
  {
    img: "/pantai.jpg",
    title: "Alone with sunset",
    price: "$150/person",
  },
  {
    img: "/camping.jpg",
    title: "Camping",
    price: "$50/person",
  },
];

const Homepage = () => {
  return (
    <div>
      <Navbar />
      <main>
        <section className="mx-4 relative">
          <img
            className="w-full max-h-[530px] object-cover rounded-xl"
            src={homeImg}
            alt="homeImage"
          />
          <div className="absolute top-8 left-8">
            <div className="flex flex-col items-start ">
              <h1 className="text-lg sm:text-2xl text-white font-semi-bold md:text-[80px] lg:text-[100px]">
                Explore the sights
              </h1>
              <h2 className="text-base sm:text-2xl text-white md:text-60px] lg:text-[80px]">
                Of the azures
              </h2>
              <p className="text-sm sm:text-xl text-white md:text-2xl lg:text-2xl">
                A place nature and adventure unite
              </p>
              <button className="px-8 py-3 bg-white text-black mt-8 rounded-2xl">
                Book Now
              </button>
            </div>
          </div>
        </section>

        <section className="mt-[50px]">
          <div className="flex flex-col justify-center items-center">
            <h1 className="font-medium my-2 text-xl md:text-5xl ">
              Top Values For You
            </h1>
            <p className="md:text-xl text-[#4F5665]">
              Try variety of benefits when using our services
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6 md:mx-[70px]">
            {cards.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition"
              >
                {card.icon}
                <h3 className="text-xl font-semibold mt-4">{card.title}</h3>
                <p className="text-gray-600 mt-2">{card.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-[50px] mx-10">
          <div>
            <h1 className="text-xl md:text-4xl font-medium">
              Choose Your Tour
            </h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
            {tours.map((tour, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
              >
                <img
                  src={tour.img}
                  alt={tour.title}
                  className="w-full h-48 object-cover"
                />

                <div className="p-4">
                  <h3 className="text-lg font-semibold">{tour.title}</h3>
                  <p className="text-blue-600 font-bold mt-2">{tour.price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Homepage;
