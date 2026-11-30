
import { ArrowRight, Handshake, Building2, GraduationCap, Users } from "lucide-react";
import { Link } from "react-router-dom";

const PartnerHero = () => {
    return (
        <section
            id="partner-hero"
            className="min-h-[calc(100svh-5rem)] bg-off-white px-3 pb-3 pt-4 sm:px-5 sm:pb-5 sm:pt-5 lg:h-[calc(100svh-7.5rem)] lg:min-h-[460px]"
        >
            <div className="mx-auto grid min-h-[calc(100svh-6.5rem)] max-w-[1320px] overflow-hidden rounded-[28px] bg-white shadow-sm lg:min-h-0 lg:h-full lg:grid-cols-2">

                {/* Left Content */}
                <div className="flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-14 lg:px-12 xl:px-16">

                    <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <Handshake size={16} />
                        <span>Building Partnerships for Education</span>
                    </div>

                    <h1 className="max-w-xl text-4xl font-bold leading-[1.12] tracking-tight text-navy sm:text-5xl xl:text-[58px]">
                        Together, We Can Create{" "}
                        <span className="text-teal">
                            Greater Educational Opportunities.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                        We believe meaningful collaboration can help expand
                        access to quality education. Join ScaleZen Foundation
                        as a school, organisation, institution or corporate
                        partner to help create more learning opportunities
                        for students.
                    </p>

                    {/* Supporting Points */}
                    <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-navy">
                            <Building2 size={17} className="text-teal" />
                            School Partnerships
                        </div>

                        <div className="flex items-center gap-2 text-sm font-medium text-navy">
                            <Users size={17} className="text-teal" />
                            Community Collaboration
                        </div>

                        <div className="flex items-center gap-2 text-sm font-medium text-navy">
                            <GraduationCap size={17} className="text-teal" />
                            Institutional Support
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <a
                            href="#partnership-opportunities"
                            className="inline-flex items-center justify-center gap-3 rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-dark-teal"
                        >
                            Explore Partnerships
                            <ArrowRight size={17} />
                        </a>

                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-3 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-navy transition-all duration-300 hover:border-teal hover:bg-light-teal"
                        >
                            Contact Our Team
                        </Link>
                    </div>

                    <p className="mt-5 max-w-lg text-xs leading-6 text-slate-500">
                        Partnership enquiries are subject to discussion,
                        suitability review and mutually agreed terms.
                    </p>
                </div>

                {/* Right Image */}
                <div className="relative min-h-[340px] p-3 sm:min-h-[420px] lg:min-h-0 lg:p-5">
                    <div className="relative h-full min-h-[320px] overflow-hidden rounded-[22px]">
                        <img
                            src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85"
                            alt="Community members collaborating to support educational opportunities"
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />

                        {/* Image Caption */}
                        <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8">
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                                <Handshake size={14} />
                                Shared Purpose, Greater Impact
                            </div>

                            <h2 className="max-w-md text-2xl font-bold leading-snug text-white sm:text-3xl">
                                Stronger Together for a More Inclusive Future.
                            </h2>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default PartnerHero;
