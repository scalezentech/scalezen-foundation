
import { ArrowRight, HeartHandshake, BookOpen, Users, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

const SupportHero = () => {
    return (
        <section className="bg-off-white px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12 lg:pb-24 lg:pt-36">
            <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-2 lg:gap-16">

                {/* Content */}
                <div>
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <HeartHandshake size={16} />
                        Support Our Mission
                    </div>

                    <h1 className="text-4xl font-bold leading-tight text-navy sm:text-5xl lg:text-[58px]">
                        Help Make Quality Education
                        <span className="text-teal"> Accessible to Every Student.</span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                        Every student deserves the opportunity to learn,
                        grow and pursue their ambitions. Join us in building
                        a future where financial limitations do not stand
                        in the way of educational opportunities.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <a
                            href="#ways-to-support"
                            className="group inline-flex items-center gap-3 rounded-full bg-teal px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-dark-teal"
                        >
                            Explore How You Can Help
                            <ArrowRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </a>

                        <a
                            href="#support-enquiry"
                            className="inline-flex items-center rounded-full border border-teal/25 bg-white px-7 py-4 text-sm font-semibold text-teal transition-colors hover:bg-light-teal"
                        >
                            Express Your Interest
                        </a>
                    </div>

                    <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-7">
                        <div>
                            <BookOpen className="mb-3 text-teal" size={23} />
                            <p className="text-xs font-semibold leading-5 text-navy sm:text-sm">
                                Learning Access
                            </p>
                        </div>

                        <div>
                            <GraduationCap className="mb-3 text-teal" size={23} />
                            <p className="text-xs font-semibold leading-5 text-navy sm:text-sm">
                                Student Support
                            </p>
                        </div>

                        <div>
                            <Users className="mb-3 text-teal" size={23} />
                            <p className="text-xs font-semibold leading-5 text-navy sm:text-sm">
                                Community Impact
                            </p>
                        </div>
                    </div>
                </div>

                {/* Image */}
                <div className="relative">
                    <div className="overflow-hidden rounded-[28px] shadow-xl">
                        <img
                            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85"
                            alt="Students learning together in a classroom"
                            className="h-[420px] w-full object-cover sm:h-[520px]"
                        />
                    </div>

                    <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:left-8 sm:right-8">
                        <div className="flex items-start gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal">
                                <HeartHandshake size={22} />
                            </div>

                            <div>
                                <h3 className="font-bold text-navy">
                                    Education Without Financial Barriers
                                </h3>
                                <p className="mt-1 text-sm leading-6 text-slate-500">
                                    Working towards more accessible learning
                                    opportunities for students.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default SupportHero;
