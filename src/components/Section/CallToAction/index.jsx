import FadeUpSection from "../FadeUpSection";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="py-16 px-4 sm:px-6 md:px-12 bg-[#f9f7f2]">
      <FadeUpSection>
        <div
          className="relative bg-fixed bg-center bg-cover bg-no-repeat rounded-2xl overflow-hidden h-[400px] sm:h-[550px] md:h-[600px] max-w-7xl mx-auto flex items-center justify-center text-center"
          style={{ backgroundImage: "url('/assets/images/cta-bg.jpg')" }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 z-10" />

          <div className="relative z-20 text-white px-4 sm:px-6 md:px-10 max-w-6xl">
            <h6 className="text-xs sm:text-lg font-semibold uppercase mb-6 sm:mb-8">
              Get Started
            </h6>
            <h2 className="text-2xl sm:text-4xl md:text-7xl font-bold leading-snug mb-16">
              Ready to Build a Compliant, <br className="hidden sm:block" />{" "}
              Traceable EPR System?
            </h2>
            <Link href="/contact" className="inline-block bg-[#69cf3d] text-black font-semibold text-sm px-8 py-3 sm:py-4 rounded-lg hover:bg-[#2A4E1A] hover:text-white transition">
              Schedule a Free Consultation
            </Link>
          </div>
        </div>
      </FadeUpSection>
    </section>
  );
}
