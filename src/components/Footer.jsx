import { FaInstagram, FaFacebookSquare } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  const linkStyle =
    "inline-block hover:text-[#806044] hover:translate-x-1 transition-all duration-300";

  const socialStyle =
    "flex items-center gap-3 hover:text-[#806044] hover:translate-x-1 transition-all duration-300";

  return (
    <footer className="bg-[#DDC7BB] text-[#2B1B12] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">

          {/* Brand */}
          <div className="col-span-2">
            <a
              href="#"
              className="text-3xl font-black tracking-tighter hover:text-[#806044] transition-colors duration-300"
            >
              Dwello
            </a>

            <p className="text-sm font-semibold leading-relaxed max-w-48 mt-5">
              Bringing you closer to your dream home,
              one click at a time.
            </p>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              About
            </h3>

            <ul className="space-y-5 text-sm font-medium">
              <li>
                <a href="#about" className={linkStyle}>
                  Our Story
                </a>
              </li>

              <li>
                <a href="#careers" className={linkStyle}>
                  Careers
                </a>
              </li>

              <li>
                <a href="#team" className={linkStyle}>
                  Our Team
                </a>
              </li>

              <li>
                <a href="#resources" className={linkStyle}>
                  Resources
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div id="support">
            <h3 className="text-lg font-bold mb-6">
              Support
            </h3>

            <ul className="space-y-5 text-sm font-medium">
              <li>
                <a href="#faq" className={linkStyle}>
                  FAQ
                </a>
              </li>

              <li>
                <a href="#contact" className={linkStyle}>
                  Contact Us
                </a>
              </li>

              <li>
                <a href="#help" className={linkStyle}>
                  Help Center
                </a>
              </li>

              <li>
                <a href="#terms" className={linkStyle}>
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Find Us */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Find Us
            </h3>

            <ul className="space-y-5 text-sm font-medium">
              <li>
                <a href="#events" className={linkStyle}>
                  Events
                </a>
              </li>

              <li>
                <a href="#locations" className={linkStyle}>
                  Locations
                </a>
              </li>

              <li>
                <a href="#contact" className={linkStyle}>
                  Newsletter
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Our Social
            </h3>

            <div className="space-y-5 text-sm font-medium">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className={socialStyle}
              >
                <FaInstagram size={20} />
                Instagram
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className={socialStyle}
              >
                <FaFacebookSquare size={20} />
                Facebook
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className={socialStyle}
              >
                <FaXTwitter size={20} />
                Twitter (X)
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;