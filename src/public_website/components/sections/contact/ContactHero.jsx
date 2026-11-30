
import {
    ArrowDown,
    ArrowRight,
    Mail,
    MessageCircle,
    Handshake,
} from "lucide-react";
import { Link } from "react-router-dom";

const ContactHero = () => {
    return (
        <section
            className="min-h-[calc(100svh-5rem)] bg-off-white px-3 pb-3 pt-4 sm:px-5 sm:pb-5 sm:pt-5 lg:h-[calc(100svh-7.5rem)] lg:min-h-[460px]"
        >
            <div className="mx-auto grid min-h-[calc(100svh-6.25rem)] max-w-[1320px] overflow-hidden rounded-[28px] bg-white shadow-sm lg:h-full lg:min-h-0 lg:grid-cols-2">

                {/* Left Content */}
                <div className="flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16 xl:px-16">
                    <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-light-teal px-4 py-2 text-xs font-semibold tracking-wide text-teal">
                        <MessageCircle size={15} />
                        We're Here to Connect
                    </span>

                    <h1 className="max-w-xl text-4xl font-bold leading-[1.15] tracking-tight text-navy sm:text-5xl xl:text-[58px]">
                        Let's Start a
                        <span className="block text-teal">Conversation.</span>
                    </h1>

                    <p className="mt-6 max-w-lg text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                        Have a question about our educational initiatives, want to
                        explore a partnership, or need guidance about available
                        opportunities? We'd be glad to hear from you.
                    </p>

                    {/* Quick Contact Points */}
                    <div className="mt-8 flex flex-wrap gap-3">
                        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-off-white px-4 py-3">
                            <Mail size={17} className="text-teal" />
                            <span className="text-xs font-semibold text-navy sm:text-sm">
                                General Enquiries
                            </span>
                        </div>

                        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-off-white px-4 py-3">
                            <Handshake size={17} className="text-teal" />
                            <span className="text-xs font-semibold text-navy sm:text-sm">
                                Partnerships
                            </span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <a
                            href="#contact-options"
                            className="group inline-flex items-center justify-center gap-3 rounded-full bg-teal py-2 pl-6 pr-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-dark-teal"
                        >
                            Contact Our Team
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                                <ArrowRight size={17} />
                            </span>
                        </a>

                        <Link
                            to="/programs"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-navy transition-all duration-300 hover:border-teal hover:text-teal"
                        >
                            Explore Programs
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative min-h-[360px] overflow-hidden sm:min-h-[440px] lg:min-h-0">
                    <img
                        src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85"
                        alt="People working together and having a discussion"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/10 to-transparent" />

                    {/* Image Caption */}
                    <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                        <div className="max-w-sm rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md sm:p-6">
                            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                                Let's Work Together
                            </span>

                            <h2 className="mt-3 text-xl font-bold leading-snug text-white sm:text-2xl">
                                Every Meaningful Initiative Begins With a Conversation.
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-white/75">
                                Connect with us to discuss questions, ideas, and
                                opportunities for collaboration.
                            </p>
                        </div>
                    </div>

                    <a
                        href="#contact-options"
                        aria-label="Scroll to contact options"
                        className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-navy sm:right-8 sm:top-8"
                    >
                        <ArrowDown size={19} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ContactHero;
