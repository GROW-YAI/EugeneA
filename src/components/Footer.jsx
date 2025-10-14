import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Smooth scroll handler
  const handleScrollLink = (e, targetId) => {
    e.preventDefault();

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .querySelector(targetId)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 400);
    } else {
      document.querySelector(targetId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Scroll to top handler (for Home & Shop)
  const handleScrollTop = (e, path) => {
    e.preventDefault();

    if (location.pathname !== path) {
      navigate(path);
      setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 400);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#244521] text-white py-12">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Company Info */}
          <div>
            <h1 className="text-2xl font-bold mb-4 text-[#EABC5E]">
              Guadzefie
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed">
              Connecting you to quality products. We value your satisfaction and
              provide fresh and locally sourced goods.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-[#EABC5E]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleScrollTop(e, "/")}
                  className="hover:text-gray-400"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleScrollLink(e, "#about")}
                  className="hover:text-gray-400"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => handleScrollTop(e, "/products")}
                  className="hover:text-gray-400"
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  onClick={(e) => handleScrollLink(e, "#reviews")}
                  className="hover:text-gray-400"
                >
                  Reviews
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleScrollLink(e, "#contact")}
                  className="hover:text-gray-400"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="flex flex-col items-start md:items-center">
            <h4 className="text-lg font-bold mb-4 text-[#EABC5E]">Follow Us</h4>
            <div className="flex space-x-5">
              <a
                href="https://www.instagram.com/guadzefie/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-[#EABC5E] text-white hover:text-[#244521] w-10 h-10 flex items-center justify-center rounded-full transition-all transform hover:scale-110"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://www.facebook.com/photo/?fbid=122093227982661926&set=a.122093228030661926"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-[#EABC5E] text-white hover:text-[#244521] w-10 h-10 flex items-center justify-center rounded-full transition-all transform hover:scale-110"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="https://wa.me/233552600684"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-[#EABC5E] text-white hover:text-[#244521] w-10 h-10 flex items-center justify-center rounded-full transition-all transform hover:scale-110"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-700 pt-6 text-sm text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} Guadzefie. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
