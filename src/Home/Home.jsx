import './Home.css'
const Home = () => {
  return (
    <div>
      {/* hero start */}
      <div>

        <img className="Hero" src="https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg" alt="image 1" />
        <h1 className="text-center mt-0 py-6 bg-gradient-to-r from-red-100 via-yellow-100 to-purple-100">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-500 to-purple-600 text-6xl font-extrabold">
            Welcome to Coffee Bliss
          </span>
        </h1>

      </div>
      {/* hero end */}

      {/* card section */}
      {/* 1 */}
      <div className="flex cardssec ">
       {/* Card 1 */}
<div className="cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
  <a href="#">
    <img
      className="cimg rounded-t-lg"
      src="https://images.pexels.com/photos/34645040/pexels-photo-34645040.jpeg"
      alt="java1"
    />
  </a>
  <div className="p-5">
    <a href="#">
      <h5 className="mb-2 text-2xl font-bold text-center tracking-tight text-gray-900 dark:text-white">
        Brewed to Perfection
      </h5>
    </a>
    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400 text-center">
      Every cup is crafted with care, from bean to brew. Taste the richness in every sip.
    </p>
    <a
      href="#"
      className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
    >
      Contact us
      <svg
        className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 14 10"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M1 5h12m0 0L9 1m4 4L9 9"
        />
      </svg>
    </a>
  </div>
</div>

        {/* Card 2 */}
        <div className="cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <img className="cimg rounded-t-lg" src="https://images.pexels.com/photos/34640552/pexels-photo-34640552.jpeg" alt="java2" />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 text-2xl font-bold text-center tracking-tight text-gray-900 dark:text-white">
                Sip. Savor. Smile.

              </h5>
            </a>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              Your cozy corner for comfort and caffeine. Let the aroma brighten your day.
            </p>
            <a
              href="#"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Contact us
              <svg
                className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Card 3 */}
        <div className="cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <img className="cimg rounded-t-lg" src="https://images.pexels.com/photos/34634572/pexels-photo-34634572.jpeg" alt="java3" />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 text-2xl font-bold text-center tracking-tight text-gray-900 dark:text-white">
                From Bean to Bliss
              </h5>
            </a>
            <p className=" mb-3 font-normal text-gray-700 dark:text-gray-400">
              Handpicked beans, roasted with passion. Experience coffee that warms the soul.
            </p>
            <a
              href="#"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              contact us
              <svg
                className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
      {/* 3 */}
      {/* card section end */}

      {/* information section start */}
      <div className='info'>
        <div>
          <center>
            <h1 className='text-4xl font-extrabold text-green-500'> Coffee Bliss is your daily dose of comfort and caffeine.
            </h1>
          </center>
        </div>
        <br /><br />
        <div>
          <p>
            At <strong>Coffee Bliss</strong>, we believe every cup tells a story. Nestled in the heart of the city, our cozy café offers a haven for coffee lovers, creatives, and casual sippers alike. From rich espresso shots to velvety lattes and handcrafted brews, our menu is a celebration of flavor, warmth, and community.
            🌿 What We Serve
            - Artisan Coffees brewed from ethically sourced beans
            - Freshly Baked Pastries and light bites
            - Seasonal Specials with unique blends and flavors
            - Vegan & Dairy-Free Options available
            🪑 Why You'll Love Us
            - Relaxed, rustic ambiance with free Wi-Fi
            - Friendly baristas who know your name and your order
            - Perfect spot for meetups, solo work sessions, or weekend unwinding
            Whether you're grabbing a quick cup or settling in for a soulful sip, Coffee Bliss is your daily dose of comfort and caffeine.

            Want a shorter version for your homepage or a punchy tagline for your gig? I can help tailor it.

          </p>
        </div>
      </div>
      {/* card section end */}



    </div>
  );
}
export default Home;