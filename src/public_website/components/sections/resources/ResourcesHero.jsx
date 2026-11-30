
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    Newspaper,
    GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";

const ResourcesHero = () => {
    return (
        <section
            id="resources"
            className="min-h-[calc(100svh-5rem)] bg-off-white px-3 pb-3 pt-4 sm:px-5 sm:pb-5 sm:pt-5 lg:h-[calc(100svh-7.5rem)] lg:min-h-[460px]"
        >
            <div className="mx-auto grid h-full max-w-[1320px] gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10">

                {/* Left Content */}
                <div className="flex flex-col justify-center px-3 py-8 sm:px-5 lg:py-10">
                    <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <BookOpen size={16} />
                        Learning & Knowledge Hub
                    </div>

                    <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-navy sm:text-5xl lg:text-[58px]">
                        Knowledge That
                        <span className="block text-teal">
                            Supports Every Learner.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                        Explore educational information, learning resources,
                        exam preparation guidance, and updates from ScaleZen
                        Foundation to support students, parents, and educators.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a
                            href="#resource-categories"
                            className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold py-3.5 pl-7 pr-3.5 text-sm font-bold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal hover:text-white"
                        >
                            Explore Resources
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-white/15">
                                <ArrowRight size={16} />
                            </span>
                        </a>

                        <Link
                            to="/programs"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-navy transition-all duration-300 hover:border-teal hover:text-teal"
                        >
                            Explore Programs
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    {/* Supporting Points */}
                    <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t border-slate-200 pt-6">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                            <BookOpen size={19} className="text-teal" />
                            Learning Materials
                        </div>

                        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                            <GraduationCap size={19} className="text-teal" />
                            Exam Guidance
                        </div>

                        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                            <Newspaper size={19} className="text-teal" />
                            Foundation Updates
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative min-h-[380px] overflow-hidden rounded-[24px] sm:min-h-[460px] lg:min-h-0">
                    <img
                        src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=85"
                        alt="Bookshelves in a learning and reading space"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/10 to-transparent" />

                    <div className="absolute bottom-6 left-5 right-5 rounded-2xl border border-white/30 bg-white/95 p-5 shadow-xl backdrop-blur-sm sm:bottom-8 sm:left-8 sm:right-8 sm:p-6">
                        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-teal">
                            <BookOpen size={17} />
                            Learn. Prepare. Progress.
                        </div>

                        <h2 className="text-xl font-bold leading-snug text-navy sm:text-2xl">
                            The Right Knowledge Can Open New Possibilities.
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            Find information and educational guidance to
                            support your learning journey.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ResourcesHero;
