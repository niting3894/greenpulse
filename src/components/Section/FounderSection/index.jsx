import Image from "next/image";
import Link from "next/link";
import FadeUpSection from "../FadeUpSection";

export default function FounderSection() {
  return (
    <section className="bg-white text-gray-900 px-4 sm:px-6 md:px-20 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <FadeUpSection>
          <Image
            src="/assets/images/founder-deepak-gupta.jpg"
            alt="Deepak Gupta, Founder of Green Pulse Solution, at his office"
            width={900}
            height={700}
            className="rounded-2xl object-cover w-full h-full max-h-[520px]"
          />
        </FadeUpSection>
        <FadeUpSection>
          <h6 className="uppercase font-semibold text-[#2A4E1A] tracking-wider mb-4">
            Meet the Founder
          </h6>
          <h2 className="text-4xl sm:text-5xl font-[600] mb-2">Deepak Gupta</h2>
          <p className="text-[#2A4E1A] font-semibold mb-6">
            Founder &amp; Managing Partner, Green Pulse Solution Pvt Ltd
          </p>
          <p className="text-[#555] leading-relaxed mb-4">
            Deepak has seen EPR from three sides: regulation from the inside
            at the Uttarakhand Pollution Control Board, producer compliance at
            Kar Parivartan, and recycling on the ground at LOHUM, working with
            Li-ion batteries.
          </p>
          <p className="text-[#555] leading-relaxed mb-4">
            He founded Green Pulse Solution in 2025 to bridge the gap between
            the rulebook and real material flow — building EPR systems that are
            compliant, cost-efficient and traceable.
          </p>
          <p className="text-[#555] leading-relaxed mb-8">
            Master&apos;s in Environmental Science, Banaras Hindu University.
            Certifications in CEMS &amp; CEQMS (Centre for Science and
            Environment) and Remote Sensing &amp; GIS (IIRS/ISRO).
          </p>
          <Link
            href="https://www.linkedin.com/in/deepak-gupta-303388201"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#69cf3d] hover:bg-[#2A4E1A] hover:text-white text-black font-semibold py-4 px-8 text-sm rounded shadow transition duration-200"
          >
            Connect with Deepak on LinkedIn →
          </Link>
        </FadeUpSection>
      </div>
    </section>
  );
}
