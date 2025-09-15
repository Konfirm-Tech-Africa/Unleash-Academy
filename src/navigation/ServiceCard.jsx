import Image from "next/image";
import Link from "next/link";

export default function ServiceCard({ title, description, buttonText, imageUrl, link }) {
  return (
    <div className="relative h-[400px] w-full rounded-xl overflow-hidden md:h-[500px]"> {/* Adjusted height for mobile first */}
      <img
        src={imageUrl}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 text-white md:p-6"> {/* Adjusted padding */}
        <div className="space-y-1 md:space-y-2"> {/* Adjusted spacing */}
          <h2 className="text-2xl font-extrabold md:text-3xl">{title}</h2> {/* Adjusted font size */}
          <p className="text-base font-medium md:text-lg">{description}</p> {/* Adjusted font size */}
          <Link href={link}>
            <button className="mt-3 bg-green-500 text-black font-bold px-3 py-1.5 rounded-md hover:bg-green-600 transition md:mt-4 md:px-4 md:py-2"> {/* Adjusted padding and font size */}
              {buttonText}
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}