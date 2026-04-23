import { Link } from "react-router-dom";
import { about,landingbg, produce, profile } from "../../assets";

const About = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-8 md:py-16">
      <div className="max-w-6xl mx-auto mt-4 md:mt-6 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#244521] mb-4">
            About the Visionary Behind the App
          </h1>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed">
            Meet <span className="text-[#EABC5E] font-semibold">Eugene Amoakwah</span>, 
            a passionate innovator from Takoradi, Ghana. Driven by a mission to 
            reduce post-harvest losses and provide affordable, fresh produce to buyers, 
            Eugene has created this app to transform the agricultural supply chain.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-center mb-12 md:mb-16">
          {/* Left - Image */}
          <div>
            <img
              src= {profile}
              alt="Eugene Amoakwah"
              className="w-full h-auto rounded-lg shadow-md"
            />
          </div>

          {/* Right - Story */}
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-[#244521] mb-3 md:mb-4">The Problem</h2>
            <p className="text-gray-600 leading-relaxed mb-4 md:mb-6">
              Ghanaian farmers often lose a significant portion of their harvest due 
              to poor market access, inefficient storage systems, and lack of 
              connections to buyers. Meanwhile, buyers in cities struggle to find 
              affordable, fresh produce at fair prices.
            </p>
            <h2 className="text-xl md:text-2xl font-bold text-[#244521] mb-3 md:mb-4">The Solution</h2>
            <p className="text-gray-600 leading-relaxed">
              This app bridges the gap between farmers and buyers by creating a direct 
              connection. Farmers can list their fresh produce, while buyers can 
              browse and purchase high-quality food at competitive prices, delivered 
              straight from the farms.
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-md mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[#244521] mb-4 md:mb-6">
            Our Mission
          </h2>
          <p className="text-gray-600 text-center leading-relaxed">
            To empower farmers, minimize post-harvest losses, and provide buyers 
            with affordable, fresh, and healthy food directly from farms, 
            contributing to a sustainable agricultural economy in Ghana.
          </p>
        </div>

        {/* Image Grid Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
          <div>
            <img
              src= {landingbg}
              alt="Farmers and Buyers"
              className="w-full h-auto rounded-lg shadow-md"
            />
            <p className="text-center text-gray-600 mt-2">
              Farmers connecting directly with buyers.
            </p>
          </div>
          <div>
            <img
              src= {produce}
              alt="Fresh Produce"
              className="w-full h-auto rounded-lg shadow-md"
            />
            <p className="text-center text-gray-600 mt-2">
              Fresh and affordable food straight from the farms.
            </p>
          </div>
          <div>
            <img
              src= {about}
              alt="Technology in Agriculture"
              className="w-full h-auto rounded-lg shadow-md"
            />
            <p className="text-center text-gray-600 mt-2">
              Leveraging technology to fight post-harvest loss.
            </p>
          </div>
        </div>

        {/* Call-to-Action */}
        <div className="text-center px-2">
          <h2 className="text-2xl md:text-3xl font-bold text-[#244521] mb-4">
            Join Us on This Journey
          </h2>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-6">
            Be a part of this transformative initiative. Together, we can 
            revolutionize agriculture in Ghana and beyond.
          </p>
          <Link
            to="/products"
            className="bg-[#EABC5E] hover:bg-[#c49d4e] text-white font-bold py-3 px-6 rounded-lg inline-block"
          >
            Explore Fresh Products
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
