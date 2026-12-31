import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

import house1 from "../assets/house1.jpg";
import house2 from "../assets/house2.jpg";
import house3 from "../assets/house3.jpg";

import user1 from "../assets/user1.jpg";
import user2 from "../assets/user2.jpg";
import user3 from "../assets/user3.jpg";

function Testimonials() {
  const [index, setIndex] = useState(0);

  const reviews = [
    {
      name: "Sarah Nguyen",
      location: "San Francisco",
      rating: "5.0",
      house: house1,
      profile: user1,
      review:
        "The Dwello team understood my preferences and helped me find a beautiful home in the Bay Area. Their attention to detail made the experience wonderful.",
    },
    {
      name: "Michael Rodriguez",
      location: "San Diego",
      rating: "4.5",
      house: house2,
      profile: user2,
      review:
        "Finding my dream home was much easier with Dwello. Their experienced team provided excellent guidance and personalized service throughout the process.",
    },
    {
      name: "Emily Johnson",
      location: "Los Angeles",
      rating: "5.0",
      house: house3,
      profile: user3,
      review:
        "Dwello helped turn my dream of homeownership into reality. Their support made every step comfortable, and I absolutely love my new home!",
    },
  ];

  function nextReview() {
    setIndex((index + 1) % reviews.length);
  }

  function previousReview() {
    setIndex((index - 1 + reviews.length) % reviews.length);
  }

  function ReviewCard({ review }) {
    return (
      <div className="bg-[#DDC7BB] rounded-2xl overflow-hidden shadow-sm transition duration-300 hover:-translate-y-2">
        <img
          src={review.house}
          alt="House interior"
          className="w-full h-44 md:h-48 object-cover"
        />

        <div className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={review.profile}
              alt={review.name}
              className="w-12 h-12 rounded-full object-cover"
            />

            <div className="flex-1">
              <h3 className="font-bold text-sm">
                {review.name}
              </h3>

              <p className="text-xs mt-1">
                {review.location}
              </p>
            </div>

            <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-md">
              <Star
                size={13}
                className="fill-yellow-400 text-yellow-400"
              />

              <span className="text-xs font-semibold">
                {review.rating}
              </span>
            </div>
          </div>

          <p className="text-sm font-medium leading-relaxed">
            {review.review}
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="bg-[#FEF7F2] py-16 md:py-20 text-[#2B1B12]">
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        <h2 className="text-center text-3xl md:text-4xl font-extrabold leading-tight mb-12">
          What People Say
          <br />
          About Dwello
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

          <ReviewCard review={reviews[index]} />

          <div className="hidden md:block">
            <ReviewCard
              review={reviews[(index + 1) % reviews.length]}
            />
          </div>

          <div className="hidden lg:block">
            <ReviewCard
              review={reviews[(index + 2) % reviews.length]}
            />
          </div>

        </div>

        <div className="flex justify-center gap-6 mt-10">

          <button
            onClick={previousReview}
            aria-label="Previous review"
            className="w-11 h-11 bg-[#2B1B12] text-white rounded-full flex items-center justify-center hover:bg-[#695346] transition cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={nextReview}
            aria-label="Next review"
            className="w-11 h-11 bg-[#2B1B12] text-white rounded-full flex items-center justify-center hover:bg-[#695346] transition cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>

        </div>
      </div>
    </section>
  );
}

export default Testimonials;