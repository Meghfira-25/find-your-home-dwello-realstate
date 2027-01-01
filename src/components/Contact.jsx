import { useState } from "react";
import { BadgeCheck, Mail } from "lucide-react";

function Contact() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you for contacting Dwello!");
    setEmail("");
  }

  return (
    <section id="contact" className="bg-white py-20 md:py-24 text-[#2B1B12]">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
          Do You Have Any Questions?
          <br />
          Get Help From Us
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 mt-7">

          <a
            href="#support"
            className="flex items-center gap-2 text-sm font-semibold hover:opacity-70 transition"
          >
            <BadgeCheck size={19} />
            Chat live with our support team
          </a>

          <a
            href="#faq"
            className="flex items-center gap-2 text-sm font-semibold hover:opacity-70 transition"
          >
            <BadgeCheck size={19} />
            Browse our FAQ
          </a>

        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row justify-center gap-4 max-w-xl mx-auto mt-10"
        >

          <div className="flex items-center gap-3 bg-[#DDC7BB] rounded-lg px-5 py-4 flex-1 shadow-md">

            <Mail size={19} />

            <input
              type="email"
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
              required
              className="w-full bg-transparent outline-none text-sm font-medium placeholder:text-[#2B1B12]"
            />

          </div>

          <button
            type="submit"
            className="bg-[#2B1B12] text-white px-10 py-4 rounded-lg font-semibold text-sm hover:bg-[#695346] transition cursor-pointer"
          >
            Submit
          </button>

        </form>
      </div>
    </section>
  );
}

export default Contact;