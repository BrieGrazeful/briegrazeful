
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-white text-[#2A2623]">

      <Navbar />

      {/* HERO */}
      <section className="relative h-[85vh] overflow-hidden">

        <img
          src="/hero.jpg"
          className="absolute inset-0 w-full h-full object-cover object-center grayscale brightness-[0.55]"
          alt="Brie Grazeful Charcuterie Cart"
        />

        <div className="relative z-10 h-full flex items-end pb-24 px-6 md:px-12">

          <div className="w-full max-w-[1200px] mx-auto">

            <div className="max-w-6xl text-white">

              <p className="uppercase tracking-[0.4em] text-sm md:text-lg font-bold mb-6 text-[#EBF2FA]">
                Premium Charcuterie & Grazing Experience
              </p>

              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[0.95]">
                Luxury Experiences To
                <br />
                Leave Lasting Impressions
              </h1>

              <p className="mt-8 text-lg md:text-xl leading-relaxed max-w-xl text-[#EAE3DB]">
                Elevated grazing experiences crafted for weddings,
                showers, corporate events, and all memorable celebrations.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* SERVICES PREVIEW */}
      <section className="px-8 md:px-20 py-28 border-b border-[#D8CEC4] bg-white">

        {/* HEADER */}
        <div className="mb-9">

          <p className="uppercase tracking-[0.4em] text-sm text-[#8A7B70] mb-6">
            Curated Experiences
          </p>

          <h2 className="text-5xl md:text-7xl font-serif leading-none">
            Our Services
          </h2>

        </div>

        {/* SERVICES GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* SIGNATURE MOBILE CART */}
          <a
            href="/mobile-services"
            className="group"
          >

            <div className="overflow-hidden rounded-[2rem]">

              <img
                src="/charcuterie.jpg"
                alt="Signature Mobile Cart"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition duration-700"
              />

            </div>

            <div className="mt-6">

              <h3 className="text-3xl font-serif leading-tight">
                Signature
                <br />
                Mobile Cart
              </h3>

            </div>

          </a>

          {/* CHARCUTERIE BOARDS */}
          <a
            href="/charcuterie-boards"
            className="group"
          >

            <div className="overflow-hidden rounded-[2rem]">

              <img
                src="/charcuterie-boards.jpeg"
                alt="Charcuterie Boards"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition duration-700"
              />

            </div>

            <div className="mt-6">

              <h3 className="text-3xl font-serif leading-tight">
                Charcuterie
                <br />
                Boards
              </h3>

            </div>

          </a>

          {/* GRAZING TABLES */}
          <div>

            <div className="relative overflow-hidden rounded-[2rem] h-[400px] bg-[#F7F3EE] flex items-center justify-center">

              <p className="uppercase tracking-[0.3em] text-lg text-[#8A7B70]">
                Coming Soon
              </p>

            </div>

            <div className="mt-6">

              <h3 className="text-3xl font-serif leading-tight">
                Grazing
                <br />
                Tables
              </h3>

              <p className="mt-3 uppercase tracking-[0.2em] text-sm text-[#8A7B70]">
                Coming Soon
              </p>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}
