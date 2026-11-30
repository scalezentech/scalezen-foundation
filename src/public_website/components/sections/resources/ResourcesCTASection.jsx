
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    GraduationCap,
    HeartHandshake,
    Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const ResourcesCTASection = () => {
    return (
        <section className="bg-white px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <div className="mx-auto max-w-[1320px]">
                <div className="relative overflow-hidden rounded-[28px] bg-navy px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">

                    {/* Decorative Elements */}
                    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/10" />

                    <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">

                        {/* Content */}
                        <div>
                            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-2 text-xs font-semibold tracking-wide text-gold">
                                <Sparkles size={15} />
                                Keep Learning. Keep Growing.
                            </span>

                            <h2 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[44px]">
                                Every Step Towards Learning
                                <span className="text-gold"> Opens New Possibilities.</span>
                            </h2>

                            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                                Explore educational opportunities, discover available
                                learning support, and stay connected with ScaleZen
                                Foundation as we work towards making quality education
                                more accessible.
                            </p>

                            {/* Values */}
                            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4">
                                {[
                                    { icon: BookOpen, label: "Accessible Learning" },
                                    { icon: GraduationCap, label: "Student Growth" },
                                    { icon: HeartHandshake, label: "Community Support" },
                                ].map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.label}
                                            className="flex items-center gap-2 text-sm font-medium text-white/85"
                                        >
                                            <Icon size={17} className="text-gold" />
                                            {item.label}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Buttons */}
                            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    to="/programs"
                                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold py-2 pl-6 pr-2 text-sm font-bold text-navy transition-all duration-300 hover:bg-white"
                                >
                                    Explore Our Programs
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white transition-transform duration-300 group-hover:translate-x-1">
                                        <ArrowRight size={17} />
                                    </span>
                                </Link>

                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-gold hover:bg-white/10"
                                >
                                    Get in Touch
                                    <ArrowUpRight size={16} />
                                </Link>
                            </div>
                        </div>

                        {/* Supporting Card */}
                        <div className="relative mx-auto w-full max-w-sm">
                            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm sm:p-8">
                                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-navy">
                                    <BookOpen size={27} />
                                </div>

                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                                    Our Commitment
                                </p>

                                <h3 className="mt-3 text-2xl font-bold leading-snug text-white">
                                    Education Without Financial Barriers.
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-white/70">
                                    We believe every student deserves the opportunity
                                    to learn, grow, and work towards a brighter future.
                                </p>

                                <div className="mt-7 h-px bg-white/15" />

                                <p className="mt-5 text-sm font-medium text-white/85">
                                    Creating opportunities through accessible education.
                                </p>
                            </div>

                            <div className="absolute -bottom-4 -right-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-navy shadow-lg">
                                <GraduationCap size={24} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ResourcesCTASection;
