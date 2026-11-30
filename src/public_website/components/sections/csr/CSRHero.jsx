
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ArrowUpRight,
    Building2,
    GraduationCap,
    Handshake,
    ShieldCheck,
} from "lucide-react";

const CSRHero = () => {
    return (
        <section
            className="min-h-[calc(100svh-5rem)] bg-off-white px-3 pb-3 pt-4 sm:px-5 sm:pb-5 sm:pt-5 lg:h-[calc(100svh-7.5rem)] lg:min-h-[460px]"
        >
            <div className="mx-auto grid min-h-[calc(100svh-6.25rem)] max-w-[1320px] overflow-hidden rounded-[28px] bg-white shadow-sm lg:h-full lg:min-h-0 lg:grid-cols-2">

                {/* Left Content */}
                <div className="flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-12">

                    <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <Building2 size={16} />
                        Corporate & CSR Partnerships
                    </div>

                    <h1 className="max-w-xl text-4xl font-bold leading-[1.15] tracking-tight text-navy sm:text-5xl lg:text-[52px]">
                        Partner With Us to
                        <span className="text-teal">
                            {" "}Expand Access to Education.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
                        Explore potential collaborations with ScaleZen
                        Foundation to support educational access, student
                        development and learning opportunities for
                        underserved communities.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a
                            href="#csr-opportunities"
                            className="group inline-flex items-center justify-center gap-3 rounded-full bg-teal px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-dark-teal"
                        >
                            Explore CSR Opportunities
                            <ArrowRight
                                size={18}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </a>

                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-7 py-4 text-sm font-semibold text-navy transition-colors duration-300 hover:border-teal hover:text-teal"
                        >
                            Contact Our Team
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>

                    {/* Supporting Points */}
                    <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3 sm:gap-3">
                        <div className="flex items-center gap-2">
                            <GraduationCap size={19} className="shrink-0 text-teal" />
                            <span className="text-xs font-semibold text-slate-600">
                                Educational Access
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Handshake size={19} className="shrink-0 text-teal" />
                            <span className="text-xs font-semibold text-slate-600">
                                Institutional Collaboration
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <ShieldCheck size={19} className="shrink-0 text-teal" />
                            <span className="text-xs font-semibold text-slate-600">
                                Responsible Engagement
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative min-h-[340px] p-3 pt-0 sm:min-h-[420px] sm:p-4 lg:min-h-0 lg:pl-0">
                    <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl lg:min-h-0">
                        <img
                            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85"
                            alt="Students learning together in a classroom"
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-transparent" />

                        {/* Image Caption */}
                        <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8">
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
                                <span className="h-2 w-2 rounded-full bg-gold" />
                                Creating Opportunities Through Collaboration
                            </div>

                            <h2 className="mt-4 max-w-md text-2xl font-bold leading-snug text-white sm:text-3xl">
                                Every Student Deserves the Opportunity to Learn.
                            </h2>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default CSRHero;
