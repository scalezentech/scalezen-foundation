
import { Link } from "react-router-dom";
import {
    ArrowRight,
    BookOpen,
    GraduationCap,
    MessageCircle,
    ShieldCheck,
} from "lucide-react";

const ApplicationCTASection = () => {
    const points = [
        "No application fee",
        "Clear programme eligibility criteria",
        "A transparent review process",
    ];

    return (
        <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">
                <div className="relative overflow-hidden rounded-[28px] bg-navy px-6 py-12 sm:px-10 sm:py-16 lg:px-16">

                    <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">

                        {/* Content */}
                        <div>
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-gold">
                                <GraduationCap size={16} />
                                Your Learning Journey Matters
                            </span>

                            <h2 className="mt-6 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                                Every Student Deserves
                                <span className="block text-gold">
                                    an Opportunity to Learn.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-xl text-base leading-8 text-white/75">
                                ScaleZen Foundation aims to help students
                                access educational resources, learning
                                opportunities and guidance without financial
                                barriers.
                            </p>

                            <div className="mt-8 space-y-4">
                                {points.map((point) => (
                                    <div
                                        key={point}
                                        className="flex items-center gap-3 text-sm text-white/85"
                                    >
                                        <ShieldCheck
                                            size={19}
                                            className="shrink-0 text-gold"
                                        />
                                        {point}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-9 flex flex-wrap gap-3">
                                <Link
                                    to="/programs"
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-navy transition hover:bg-white"
                                >
                                    Explore Programmes
                                    <ArrowRight size={17} />
                                </Link>

                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                                >
                                    <MessageCircle size={17} />
                                    Contact Us
                                </Link>
                            </div>
                        </div>

                        {/* Supporting Card */}
                        <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm sm:p-8">
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gold text-navy">
                                <BookOpen size={27} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-white">
                                Applications Coming Soon
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-white/75">
                                The Foundation is preparing its
                                registration and educational programme
                                framework. Application opportunities
                                will be announced once programmes are
                                formally approved.
                            </p>

                            <div className="mt-6 rounded-xl border border-white/10 bg-white/10 p-4">
                                <p className="text-sm font-semibold text-gold">
                                    Education Without Financial Barriers
                                </p>

                                <p className="mt-2 text-xs leading-6 text-white/65">
                                    Submitting an application in the future
                                    will not guarantee selection or
                                    programme access.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default ApplicationCTASection;
