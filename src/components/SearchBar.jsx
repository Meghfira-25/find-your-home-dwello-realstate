import { MapPin, House, CircleDollarSign } from "lucide-react";

function SearchBar() {
  return (
    <div className="relative z-10 max-w-5xl mx-auto px-6 -mt-1">
      <div className="bg-[#DDC7BB] rounded-xl shadow-lg p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex items-center bg-[#FEF7F2] rounded-md px-3 py-3">
          <select className="w-full outline-none text-sm font-medium cursor-pointer">
            <option>Location</option>
            <option>Addis Ababa</option>
            <option>Adama</option>
            <option>Hawassa</option>
          </select>
          <MapPin size={18} />
        </div>

        <div className="flex items-center bg-[#FEF7F2] rounded-md px-3 py-3">
          <select className="w-full outline-none text-sm font-medium cursor-pointer">
            <option>Type</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Condominium</option>
          </select>
          <House size={18} />
        </div>

        <div className="flex items-center bg-[#FEF7F2] rounded-md px-3 py-3">
          <select className="w-full outline-none text-sm font-medium cursor-pointer">
            <option>Price Range</option>
            <option>1M - 5M ETB</option>
            <option>5M - 10M ETB</option>
            <option>10M+ ETB</option>
          </select>
          <CircleDollarSign size={18} />
        </div>

        <button className="bg-[#2B1B12] text-white rounded-md py-3 text-sm font-semibold cursor-pointer hover:bg-[#795548] transition-colors duration-300">Sign up</button>
      </div>
    </div>
  );
}

export default SearchBar;