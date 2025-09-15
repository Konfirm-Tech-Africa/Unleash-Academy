import Image from "next/image";
import ServiceCard from "../navigation/ServiceCard";
import Footer from "../navigation/HomeFooter";
import Navbar from "../navigation/HomeNavbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col mt-[72px] md:mt-15"> {/* Adjusted mt for fixed navbar on mobile */}
        {/* Top Section */}
        <section className="relative z-10 bg-white flex flex-col justify-center items-center px-4 py-12 text-center md:py-20 lg:px-8">
          <div className="max-w-full md:max-w-2xl space-y-4 md:space-y-6">
            <h3 className="font-bold text-lg text-[#5f6663] mb-1 md:text-2xl">Ride with PRIDE!!!</h3>
            <h1 className="font-extrabold text-4xl leading-tight md:text-6xl">Your way home...</h1>
            <p className="font-bold text-sm text-[#5f6663] md:text-base">
              Book QUIQERR anywhere with just a click.<br />
              Have anything delivered with QUIQERR...
            </p>
            <button className="px-6 py-3 text-base font-medium bg-green-950 text-white rounded-md hover:bg-green-800 transition md:text-lg">
              Book QUIQERR
            </button>
          </div>
        </section>

        {/* Parallax Image Section */}
        <section className="relative z-0 h-64 w-full overflow-hidden md:h-screen"> {/* Smaller height for mobile */}
          <div
            className="absolute inset-0 bg-fixed bg-center bg-cover"
            style={{ backgroundImage: "url('/rider.jpg')" }}
          />
        </section>

        {/* Our Services Section */}
        <section className="relative z-30 bg-white flex flex-col items-center justify-center gap-6 py-16 px-4 text-center md:gap-10 md:py-24 lg:px-8">
          <h1 className="text-3xl font-extrabold md:text-5xl">Our services</h1>
          <p className="text-sm text-[#5f6663] font-bold md:text-lg">
            Quiqerr Rides, Quiqerr Delivery, Quiqerr Errands, Quiqerr Business, Quiqerr Tech, <br className="hidden md:inline"/>
            Quiqerr E-Commerce (Quiqerr Artisan Services or Product)...
          </p>
          <button className="px-6 py-3 text-base font-medium bg-green-950 text-white rounded-md hover:bg-green-800 transition md:text-lg">
            Learn More
          </button>
        </section>

        {/* Explore Our Services Section - Service Cards */}
        <section className="bg-white px-4 py-12 md:px-6 md:py-16">
          <h1 className="text-2xl font-extrabold text-center mb-8 md:text-4xl md:mb-10">Explore Our Services</h1>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 scrollbar-hide"> {/* Adjusted gap */}
            <div className="snap-center shrink-0 w-[85vw] max-w-sm mx-auto md:w-full"> {/* Centered card on mobile, full width for wider */}
              <ServiceCard
                title="Rides/Driver"
                description="Request in seconds, ride in minutes."
                buttonText="Get started"
                imageUrl="/assets/images/driver.jpg"
                link="/rides"
                background="bg-green-950" // This class is not used in ServiceCard, it's a prop
              />
            </div>
            <div className="snap-center shrink-0 w-[85vw] max-w-sm mx-auto md:w-full">
              <ServiceCard
                title="Delivery"
                description="Your favourite food, delivered fast."
                buttonText="Go to Quiqerr Food"
                imageUrl="/images/delivery.jpg"
                link="/assets/images/delivery"
                background="bg-slate-900"
              />
            </div>
            <div className="snap-center shrink-0 w-[85vw] max-w-sm mx-auto md:w-full">
              <ServiceCard
                title="Car-sharing"
                description="High-quality car rental made easy."
                buttonText="Go to Quiqerr Drive"
                imageUrl="/assets/images/rideshare.jpg"
                link="/drive"
                background="bg-slate-800"
              />
            </div>
            <div className="snap-center shrink-0 w-[85vw] max-w-sm mx-auto md:w-full">
              <ServiceCard
                title="Groceries"
                description="All the essentials when you need them."
                buttonText="Go to Quiqerr Mart"
                imageUrl="/assets/images/groceries.jpg"
                link="/mart"
                background="bg-slate-700"
              />
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section className="w-full flex flex-col items-center pt-12 pb-12 px-4 bg-green-500 text-center md:pt-20 md:pb-20">
          <h2 className="font-bold text-xl pb-2 text-white md:text-2xl md:pb-4">About Us</h2>
          <h3 className="mb-4 font-bold text-4xl leading-tight text-white md:text-6xl lg:text-8xl">Quiqerr is the first African mobility super-app.</h3>
          <p className="w-full px-4 text-white text-base font-bold md:w-[70%] lg:w-[60%] md:text-lg lg:text-2xl pt-4">We’re making cities for people, offering better alternatives for every purpose a private car serves — including ride-hailing, shared cars, scooters, and food and grocery delivery.</p>
        </section>

        {/* Earn Money Section */}
        <section className="w-full flex flex-col justify-start items-start px-4 py-12 md:px-8 md:py-20 lg:px-16">
          <h1 className="mb-4 font-bold text-3xl md:text-4xl">Earn money with Quiqerr</h1>
          <p className="text-base md:text-lg">Join over 4.5 million partners worldwide that earn with Quiqerr. For drivers, couriers, merchants, and fleet owners looking for new ways to boost revenue.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}