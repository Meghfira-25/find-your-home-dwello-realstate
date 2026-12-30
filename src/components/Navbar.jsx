import { useState } from "react";
import { Search, UserRound, Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [active, setActive] = useState("Home");

  const links = ["Home", "Service", "Agents", "Contact"];

  return (
    <nav className="bg-[#FEF7F2] text-[#2B1B12] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-extrabold">Dwello</a>

        <ul className="hidden md:flex gap-10 text-sm font-semibold">
          {links.map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} onClick={() => setActive(item)} className={`pb-2 transition-all duration-300 hover:text-[#99745C] ${active === item ? "border-b-2 text-[#99745C]" : ""}`}>{item}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 md:gap-6">
          <button onClick={() => setSearch(!search)} className="cursor-pointer hover:text-[#99745C]" aria-label="Toggle search">
            {search ? <X size={20} /> : <Search size={20} />}
          </button>
          <UserRound size={20} className="cursor-pointer hover:text-[#99745C]" />
          <button className="hidden md:block bg-[#2B1B12] text-white px-6 py-2.5 rounded-md text-sm cursor-pointer hover:bg-[#795548] hover:scale-105 transition-all duration-300">Sign up</button>
          <button className="md:hidden cursor-pointer" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {search && (
        <div className="absolute right-6 md:right-16 top-full bg-white shadow-lg rounded-lg p-4 z-50">
          <input type="search" placeholder="Search properties..." className="outline-none border-b border-gray-300 p-2" autoFocus />
        </div>
      )}

      {open && (
        <div className="md:hidden flex flex-col gap-5 px-6 pb-6">
          {links.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => { setActive(item); setOpen(false); }} className={active === item ? "text-[#99745C]" : "hover:text-[#99745C]"}>{item}</a>
          ))}
          <button className="bg-[#2B1B12] text-white py-3 rounded-md">Sign up</button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;