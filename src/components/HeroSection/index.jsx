"use client";
import Image from "next/image";
import Link from "next/link";
import FadeUpSection from "../Section/FadeUpSection";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="fixed top-0 left-0 w-full h-screen -z-10">
        <Image
          src="/assets/images/hero-bg.jpg"
          alt="Recycling"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Content Overlay */}
      <div className="relative h-full w-full bg-gradient-to-t from-[#0F1F08]/90 to-transparent z-10 flex items-end px-4 sm:px-6 md:px-20 pb-20 md:pb-16">
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8 text-center md:text-left">
          {/* Left Text Block */}
          <FadeUpSection>
            <div className="text-white w-full md:max-w-6xl">
              <h2 className="text-xs sm:text-base font-semibold uppercase mb-5 tracking-wider">
                Green Pulse Solution — EPR &amp; Circular Economy Advisor, India
              </h2>
              <h1 className="text-3xl sm:text-5xl md:text-[4rem] font-bold leading-[1.40] md:leading-[1.15] mb-6">
                Engineering Circular Compliance for a Greener Future
              </h1>
              <p className="text-base sm:text-lg leading-relaxed mb-4 max-w-3xl mx-auto md:mx-0">
                Green Pulse Solution helps producers, importers and brand owners build compliant, cost-efficient and traceable EPR systems in India — across electronics, EV and batteries, tyres, lubricants and metals.
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-8 max-w-3xl mx-auto md:mx-0 text-[#E9E9E9]">
                From CPCB registration and target planning to registered recyclers, documentation and audit-ready returns, we connect your obligation to real material flow.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link href="/contact" className="inline-block bg-[#69cf3d] hover:bg-[#2A4E1A] hover:text-white text-black font-semibold py-4 px-8 text-sm rounded shadow transition duration-200">
                  Schedule a Free Consultation
                </Link>
                <Link href="/services" className="inline-block border border-white text-white hover:bg-white hover:text-black font-semibold py-4 px-8 text-sm rounded shadow transition duration-200">
                  Explore EPR Services
                </Link>
              </div>
            </div>
          </FadeUpSection>

          {/* Right CTA Block */}
          {/* <FadeUpSection>
            <div className=" -full md:max-w-[15rem] text-white md:pb-2">
              <p className="mb-6 md:mb-4 text-base leading-relaxed px-5 sm:px-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                tellus, luctus nec
              </p>
              <Link
                href="#"
                className="inline-block bg-[#69cf3d] hover:bg-[#2A4E1A] hover:text-white text-black font-semibold py-4 px-8 text-sm rounded shadow transition duration-200"
              >
                Get Started
              </Link>
            </div>
          </FadeUpSection> */}
        </div>
      </div>
    </section>
  );
}
