import hero1 from '../assets/hero1.png'

function Hero() {
  return (
    <section id="home" className="bg-[#FEF7F2] text-[#2B1B12]">
      <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center min-h-[550px]">
        <div className="w-full md:w-2/5 py-12">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            Find Your Dream Home
          </h1>
          <p className="text-base md:text-lg font-semibold leading-relaxed mt-6 max-w-sm">
            Explore our curated selection of exquisite properties meticulously tailored to your unique dream home vision
          </p>
          <button className="mt-8 bg-[#2B1B12] text-white px-8 py-3 rounded-lg font-semibold cursor-pointer hover:bg-[#795548] hover:scale-105 transition-all duration-300">Sign up</button>
        </div>
        <div className="w-full md:w-3/5">
          <img src={hero1} alt="Modern luxury house" className="w-full object-contain" />
        </div>
      </div>
    </section>
  );
}

export default Hero;