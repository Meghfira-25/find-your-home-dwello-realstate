import hero2 from "../assets/hero2.png";
import { MapPin, UserRoundPen, ClipboardList, Handshake } from "lucide-react";

function WhyChooseUs() {
  return (
      <section id="service" className="bg-white py-16 text-[#2B1B12]">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold">Why Choose Us</h2>
          <p className="max-w-xl mx-auto mt-4 text-sm font-medium leading-relaxed">Elevating Your Home Buying Experience with Expertise, Integrity, and Unmatched Personalized Service</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#DDC7BB] p-6 rounded-xl shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
            <div className="bg-[#FEF7F2] p-3 rounded-lg w-fit"><MapPin size={30} /></div>
            <h3 className="font-bold mt-5 mb-2">Expert Guidance</h3>
            <p className="text-sm leading-relaxed">Benefit from our team's seasoned expertise for a smooth buying experience.</p>
          </div>

          <div className="bg-[#DDC7BB] p-6 rounded-xl shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
            <div className="bg-[#FEF7F2] p-3 rounded-lg w-fit"><UserRoundPen size={30} /></div>
            <h3 className="font-bold mt-5 mb-2">Personalized Service</h3>
            <p className="text-sm leading-relaxed">Our services adapt to your unique needs, making your journey stress-free.</p>
          </div>

          <div className="bg-[#DDC7BB] p-6 rounded-xl shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
            <div className="bg-[#FEF7F2] p-3 rounded-lg w-fit"><ClipboardList size={30} /></div>
            <h3 className="font-bold mt-5 mb-2">Transparent Process</h3>
            <p className="text-sm leading-relaxed">Stay informed with our clear and honest approach to buying your home.</p>
          </div>

          <div className="bg-[#DDC7BB] p-6 rounded-xl shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
            <div className="bg-[#FEF7F2] p-3 rounded-lg w-fit"><Handshake size={30} /></div>
            <h3 className="font-bold mt-5 mb-2">Exceptional Support</h3>
            <p className="text-sm leading-relaxed">Providing peace of mind with our responsive and attentive customer service.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <section>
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
      </section>
      <WhyChooseUs />
    </>
  );
}

export default About;