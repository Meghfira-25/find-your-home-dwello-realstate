import hero2 from "./assets/hero2.jsx";

function About() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center gap-12">

        <div className="w-full md:w-1/2">
          <img src={hero2} alt="Modern house" className="w-full rounded-2xl object-cover" />
        </div>

        <div className="w-full md:w-1/2">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">We Help You To Find Your Dream Home</h2>
          <p className="mt-6 font-medium leading-relaxed text-[#4F3527]">From cozy cottages to luxurious estates, our dedicated team guides you through every step of the journey, ensuring your dream home becomes a reality.</p>

          <div className="flex justify-between gap-4 mt-10">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold">8K+</h3>
              <p className="text-sm font-medium mt-2">Houses Available</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-bold">6K+</h3>
              <p className="text-sm font-medium mt-2">Houses Sold</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-bold">2K+</h3>
              <p className="text-sm font-medium mt-2">Trusted Agents</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;