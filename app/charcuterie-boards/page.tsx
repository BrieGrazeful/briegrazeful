
"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CharcuterieBoardsPage() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const boards = [
    {
      id: "petite",
      name: "Petite",
      type: "Box",
      serves: "Serves 1",
      image: "/petite-board.jpeg",
      size: '5 × 5"',
      price: "$15 per box",
      minimum: "Minimum order of 8",
      included: [
        "One artisan cheese",
        "One premium cured meat",
        "Olives",
        "Fruits",
        "Crackers",
        "Chocolate",
        "Fruit preserves",
      ],
    },
    {
      id: "small",
      name: "Small",
      type: "Board",
      serves: "Serves 4–8",
      image: "/small-board.jpeg",
      size: '14 × 10"',
      price: "$110",
      minimum: "",
      included: [
        "Two artisan cheeses",
        "Two premium cured meats",
        "Olives",
        "Fruits",
        "Crackers",
        "Chocolate",
        "Fruit preserves",
      ],
    },
    {
      id: "standard",
      name: "Standard",
      type: "Board",
      serves: "Serves 8–12",
      image: "/standard-board.jpeg",
      size: '18 × 12"',
      price: "$175",
      minimum: "",
      included: [
        "Three artisan cheeses",
        "Two premium cured meats",
        "Olives",
        "Fruits",
        "Crackers",
        "Chocolate",
        "Fruit preserves",
        "Honey",
      ],
    },
    {
      id: "large",
      name: "Large",
      type: "Board",
      serves: "Serves 12–16",
      image: "/large-board.jpeg",
      size: '21 × 14"',
      price: "$210",
      minimum: "",
      included: [
        "Four artisan cheeses",
        "Three premium cured meats",
        "Olives",
        "Pickles",
        "Fruits",
        "Crackers",
        "Chocolate",
        "Fruit preserves",
        "Honey",
      ],
    },
  ];

  return (
    <main className="bg-white text-[#2A2623] min-h-screen">

      <Navbar />

      {/* INTRO */}
      <section className="px-8 md:px-20 pt-10 pb-20">

        <p className="uppercase tracking-[0.4em] text-sm text-[#8A7B70] mb-6">
          Our Charcuterie Boards
        </p>

        <h1 className="text-4xl md:text-7xl font-serif leading-none max-w-5xl">
          Artfully curated charcuterie for every occasion
        </h1>

        <p className="mt-12 text-xl leading-9 max-w-4xl text-[#5A514B]">
          Thoughtfully crafted with artisan cheeses, premium cured
          meats, and carefully selected accompaniments, bringing
          elegance and exceptional flavor to every gathering.
        </p>

      </section>

      {/* CHARCUTERIE BOARD SECTIONS */}
      {boards.map((board, index) => (
        <section
          key={board.id}
          className="grid md:grid-cols-2 gap-16 px-8 md:px-20 py-20 border-t border-[#D8CEC4]"
        >

          {/* IMAGE */}
          <div
            className={
              index % 2 === 0
                ? "order-1"
                : "order-1 md:order-2"
            }
          >
            <img
              src={board.image}
              alt={`${board.name} Charcuterie ${board.type}`}
              className="w-full h-[400px] md:h-[750px] object-cover rounded-[2rem]"
            />
          </div>

          {/* CONTENT */}
          <div
            className={
              index % 2 === 0
                ? "order-2"
                : "order-2 md:order-1"
            }
          >

            <p className="uppercase tracking-[0.3em] text-sm text-[#8A7B70] mb-4">
              {board.serves}
            </p>

            <h2 className="text-5xl md:text-7xl font-serif leading-none">
              {board.name}
              <br />
              Charcuterie {board.type}
            </h2>

            <p className="mt-10 text-xl leading-9 text-[#5A514B]">
              Our {board.name.toLowerCase()} {board.size} charcuterie{" "}
              {board.type.toLowerCase()} is thoughtfully curated with
              artisan cheese, premium cured meat, and an assortment
              of delicious accompaniments.
            </p>

            {/* ACCORDIONS */}
            <div className="mt-16 space-y-6">

              {/* WHAT'S INCLUDED */}
              <div className="border border-[#D8CEC4]">

                <button
                  type="button"
                  onClick={() => toggleSection(`${board.id}-included`)}
                  aria-expanded={openSection === `${board.id}-included`}
                  className="w-full flex justify-between items-center p-8 text-left"
                >
                  <span className="text-2xl">
                    What's Included
                  </span>

                  <span className="text-5xl">
                    {openSection === `${board.id}-included` ? "−" : "+"}
                  </span>
                </button>

                {openSection === `${board.id}-included` && (
                  <div className="px-8 pb-8 text-lg leading-10 text-[#5A514B]">

                    <ul className="list-disc pl-6 space-y-3">

                      {board.included.map((item) => (
                        <li key={item}>{item}</li>
                      ))}

                    </ul>

                  </div>
                )}

              </div>

              {/* PRICING DETAILS */}
              <div className="border border-[#D8CEC4]">

                <button
                  type="button"
                  onClick={() => toggleSection(`${board.id}-pricing`)}
                  aria-expanded={openSection === `${board.id}-pricing`}
                  className="w-full flex justify-between items-center p-8 text-left"
                >
                  <span className="text-2xl">
                    Pricing Details
                  </span>

                  <span className="text-5xl">
                    {openSection === `${board.id}-pricing` ? "−" : "+"}
                  </span>
                </button>

                {openSection === `${board.id}-pricing` && (
                  <div className="px-8 pb-8 text-lg leading-10 text-[#5A514B]">

                    <div className="mb-8">

                      <h3 className="text-xl font-bold">
                        {board.serves}
                      </h3>

                      <p className="text-xl">
                        {board.price}
                      </p>

                    </div>

                    <p>{board.type} Size: {board.size}</p>

                    {board.minimum && (
                      <p className="mt-4 font-medium">
                        {board.minimum}
                      </p>
                    )}

                  </div>
                )}

              </div>

            </div>

            {/* CTA */}
            <a
              href="/board-inquiry"
              className="inline-block mt-12 bg-[#2A2623] text-white px-10 py-5 rounded-full uppercase tracking-[0.2em] text-sm hover:bg-[#4A433D] transition"
            >
              Inquire Now
            </a>

          </div>

        </section>
      ))}

      <Footer />

    </main>
  );
}
