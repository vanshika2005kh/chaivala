import './About.css'
const About = () => {
  return (
    <div className="bg-[#fdf6ee] dark:bg-[#2f2b27] py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-6">

        {/* Image Section */}
        <div className="w-full md:w-1/2">
          <img
            src="https://c8.alamy.com/comp/2BNJ7NN/poster-in-retro-style-for-coffee-house-2BNJ7NN.jpg"
            alt="Coffee Poster"
            className="w-full h-[700px] object-cover rounded-lg shadow-md"
          />

          {/* Map Below Image */}
          <div className="mt-6 w-full h-[250px] rounded-lg overflow-hidden shadow-md">
            <iframe
              title="Coffee Bliss Location"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.946505998891!2d79.0882!3d21.1458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c7c7c7c7c7c7%3A0x123456789abcdef!2sCoffee%20Bliss!5e0!3m2!1sen!2sin!4v1234567890"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 flex flex-col justify-center text-left">
          <h2 className="text-3xl font-extrabold text-[#4b2e2e] dark:text-white mb-4">
            Welcome to Coffee Bliss
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            Dive into the aroma of freshly brewed coffee and the charm of retro café vibes. Whether you're here for a quick sip or a cozy sit-down, Coffee Bliss is your perfect escape.
          </p>
          <h1 class="text-9xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-yellow-500 to-purple-600">
            Step Into Flavor
          </h1>
          <p className=" nasec text-md text-gray-600 dark:text-gray-400 ">
            Visit us in Nagpur and experience the warmth, flavor, and comfort that defines every cup.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;