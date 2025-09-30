import React from "react";
import imageAbout from "/about.jpg";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const cardData = [
  {
    id: 1,
    image: "/about3.jpg",
    title: "Island with beautiful nature",
    tags: ["Trips", "Nature", "Rocks"],
  },
  {
    id: 2,
    image: "/about1.jpg",
    title: "Weather in the Azores",
    tags: ["Weather", "Nature", "Azores"],
  },
  {
    id: 3,
    image: "/about2.jpg",
    title: "Hiking in the mountains",
    tags: ["Trips", "Mountains", "Adventure"],
  },
];

const About = () => {
  return (
    <div>
      <Navbar />
      <main>
        <section className="mx-4 relative">
          <img
            className="w-full max-h-[530px] object-cover rounded-xl"
            src={imageAbout}
            alt="homeImage"
          />
          <div className="absolute top-8 left-8">
            <div className="flex flex-col items-start ">
              <h1 className="text-lg text-orange-300 sm:text-2xl md:text-white font-semi-bold md:text-[80px] lg:text-[80px]">
                Enjoy Your
              </h1>
              <h2 className="text-base text-orange-300 sm:text-2xl md:text-white md:text-60px] lg:text-[60px]">
                Travel
              </h2>
              <p className="text-sm text-orange-300 sm:text-xl md:text-white md:text-2xl lg:text-2xl">
                Discover the most unique and vibrant
              </p>
              <p className="text-sm text-orange-300 sm:text-xl md:text-white md:text-2xl lg:text-2xl">
                experiences the azores have to offer
              </p>
            </div>
          </div>
        </section>
        <section className="mt-[50px] mx-[50px]">
          <div className="flex justify-between my-3 flex-col md:flex-row">
            <div className="my-2">
              <h3 className="text-xl md:text-4xl">Blog about </h3>
              <h3 className="text-xl font-bold md:text-4xl">Traveling</h3>
            </div>
            <div className="md:w-[600px]">
              <p className="text-lg text-[#4F5665]">
                The most exotic island in Indonesia in the center of the vast
                blue ocean, enveloped by a mild maritim climate and the
                paradisiacal beauty of untouched nature imaginable
              </p>
              <button className=" mt-4 px-6 py-2 rounded-xl bg-white border border-black">
                join now
              </button>
            </div>
          </div>
        </section>

        <section className="mt-[50px] mx-[50px]">
          <div className="grid gird-cols-1 md:grid-cols-2 grid-rows-2 gap-4">
            {cardData.map((card, index) => (
              <div
                key={card.id}
                className={`${
                  index === 0 ? "row-span-2" : ""
                } bg-white rounded-xl shadow-md overflow-hidden`}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className={`w-full object-cover ${
                    index === 0 ? "h-48 md:h-[500px]" : "h-48"
                  }`}
                />
                <div className="p-4">
                  <h2 className="text-lg font-bold mb-2">{card.title}</h2>
                  <div className="flex gap-2 flex-wrap">
                    {card.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-sm bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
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

export default About;
