import { MapPin, BedDouble, Ruler } from "lucide-react";
import hero1 from "../assets/hero1.png";
// import hero1 from "../assets/hero1.png";
// import hero1 from "../assets/hero1.png";

const residences = [
  {
    id: 1,
    image: hero1,
    location: "San Francisco, California",
    rooms: 4,
    area: "3,500",
    price: "$2,500,000"
  },
  {
    id: 2,
    image: hero1,
    location: "Beverly Hills, California",
    rooms: 3,
    area: "1,500",
    price: "$850,000"
  },
  {
    id: 3,
    image: hero1,
    location: "Palo Alto, California",
    rooms: 6,
    area: "4,000",
    price: "$3,700,000"
  }
];

function Residences() {
  return (
    <section id="residences" className="bg-white py-20 text-[#2B1B12]">
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12">
          Our Popular Residences
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {residences.map((item) => (
            <div key={item.id} className="bg-[#DDC7BB] rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 transition-all duration-300">

              <div className="overflow-hidden">
                <img src={item.image} alt={item.location} className="w-full h-72 object-cover hover:scale-105 transition-transform duration-500" />
              </div>

              <div className="p-5">

                <h3 className="flex items-center gap-2 font-bold">
                  <MapPin size={19} />
                  {item.location}
                </h3>

                <div className="flex items-center justify-between gap-3 my-5 text-sm font-medium">
                  <span className="flex items-center gap-2">
                    <BedDouble size={20} className="bg-[#FEF7F2] rounded p-0.5" />
                    {item.rooms} Rooms
                  </span>

                  <span className="flex items-center gap-2">
                    <Ruler size={20} className="bg-[#FEF7F2] rounded p-0.5" />
                    {item.area} sq ft
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <button className="bg-[#2B1B12] text-white px-5 py-2 rounded-lg text-sm hover:bg-[#795548] cursor-pointer transition-colors">
                    Sign up
                  </button>

                  <span className="font-bold text-lg">
                    {item.price}
                  </span>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Residences;