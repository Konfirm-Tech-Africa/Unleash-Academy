'use client';

import Image from 'next/image';

export default function HomePage() {
  const companyInfo = {
    name: "Unleash Academy",
    logoText: "UA",
    primaryColor: "#02405b", // Blue
    secondaryColor: "#dc6826", // Tumeric
    contact: {
      phone: "+2349167799492",
      email: "info@unleashacademy.com",
      address: "24/2 Dogwood Ave, Illinois 57793"
    },
    socialMedia: {
      facebook: "https://facebook.com/UnleashacademyHQ",
      instagram: "https://instagram.com/UnleashacademyHQ",
      linkedin: "https://linkedin.com/company/UnleashacademyHQ",
      twitter: "https://twitter.com/UnleashAcadHQ"
    }
  };

  return (
    <div className="relative min-h-screen text-white flex flex-col items-center justify-between font-sans selection:bg-[#dc6826]">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/coming soon bg.jpg" 
          alt="Background"
          fill
          className="object-cover"
          priority
          quality={100}
        />
        {/* Dark overlay to ensure text pops */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />
      </div>

      {/* Header / Brand Name */}
      <header className="relative z-10 pt-16">
        <p className="text-lg tracking-[0.4em] font-light uppercase opacity-90">
          {companyInfo.name}
        </p>
      </header>

      {/* Hero Section - Matching Image Text Style */}
      <main className="relative z-10 text-center px-6">
        <h1 className=" text-5xl md:text-8xl font-semibold tracking-tight leading-tight">
          New website <br />
          coming soon.
        </h1>
        <p className="mt-8 text-xs md:text-sm tracking-[0.3em] font-light uppercase opacity-60">
          Set to launch 2026
        </p>
      </main>

      {/* Footer / Information Grid */}
      <footer className="relative z-10 w-full max-w-6xl px-10 pb-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        
        {/* Location Column */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-[10px] uppercase tracking-[0.5em] mb-6 text-gray-400 font-bold">Location</h4>
          <p className="text-base leading-relaxed font-light opacity-90 max-w-[220px]">
            {companyInfo.contact.address}
          </p>
        </div>

        {/* Contacts Column */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-[10px] uppercase tracking-[0.5em] mb-6 text-gray-400 font-bold">Contacts</h4>
          <div className="flex flex-col space-y-1">
            <a href={`mailto:${companyInfo.contact.email}`} className="text-base font-light hover:text-[#dc6826] transition-colors">
              {companyInfo.contact.email}
            </a>
            <a href={`tel:${companyInfo.contact.phone}`} className="text-base font-light hover:text-[#dc6826] transition-colors">
              {companyInfo.contact.phone}
            </a>
          </div>
        </div>

        {/* Socials Column */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-[10px] uppercase tracking-[0.5em] mb-6 text-gray-400 font-bold">Follow us</h4>
          <div className="flex flex-col space-y-2">
            <a href={companyInfo.socialMedia.facebook} target="_blank" className="text-base font-light border-b border-transparent hover:border-[#dc6826] inline-block w-fit transition-all">
              Facebook
            </a>
            <a href={companyInfo.socialMedia.instagram} target="_blank" className="text-base font-light border-b border-transparent hover:border-[#dc6826] inline-block w-fit transition-all">
              Instagram
            </a>
            <a href={companyInfo.socialMedia.linkedin} target="_blank" className="text-base font-light border-b border-transparent hover:border-[#dc6826] inline-block w-fit transition-all">
              LinkedIn
            </a>
            <a href={companyInfo.socialMedia.twitter} target="_blank" className="text-base font-light border-b border-transparent hover:border-[#dc6826] inline-block w-fit transition-all">
              Twitter (X)
            </a>
          </div>
        </div>

      </footer>
    </div>
  );
}