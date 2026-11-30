
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ArrowUpRight,
    Handshake,
    Users,
    GraduationCap,
} from "lucide-react";

const partnershipValues = [
    {
        icon: GraduationCap,
        label: "Education",
    },
    {
        icon: Users,
        label: "Community",
    },
    {
        icon: Handshake,
        label: "Collaboration",
    },
];

const PartnerCTASection = () => {
    return (
        <section className="bg-white px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
            <div className="mx-auto max-w-[1320px]">
                <div className="relative overflow-hidden rounded-[28px] bg-navy px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">

                    {/* Decorative Accent */}
                    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />

                    <div className="relative z-10 grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">

                        {/* Main Content */}
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold">
                                <Handshake size={16} />
                                Let's Build Something Meaningful
                            </div>

                            <h2 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[44px]">
                                Together, We Can Create
                                <span className="text-gold">
                                    {" "}More Educational Opportunities.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                                Every meaningful partnership starts with
                                a conversation. Connect with ScaleZen
                                Foundation to explore how your organisation
                                can contribute to making education more
                                accessible and inclusive.
                            </p>

                            {/* Partnership Values */}
                            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4">
                                {partnershipValues.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.label}
                                            className="flex items-center gap-2 text-sm font-medium text-white/90"
                                        >
                                            <Icon
                                                size={18}
                                                className="text-gold"
                                            />
                                            {item.label}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* CTA Actions */}
                        <div className="flex flex-col gap-4 lg:items-start lg:pl-8">
                            <Link
                                to="/contact"
                                className="group inline-flex w-full items-center justify-between gap-5 rounded-full bg-gold py-2 pl-6 pr-2 text-sm font-bold text-navy transition-all duration-300 hover:bg-white sm:w-fit sm:min-w-[245px]"
                            >
                                <span>Discuss a Partnership</span>

                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white transition-transform duration-300 group-hover:translate-x-1">
                                    <ArrowRight size={19} />
                                </span>
                            </Link>

                            <Link
                                to="/programs"
                                className="group inline-flex w-full items-center justify-between gap-5 rounded-full border border-white/30 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-gold hover:text-gold sm:w-fit sm:min-w-[245px]"
                            >
                                <span>Explore Our Programs</span>
                                <ArrowUpRight
                                    size={18}
                                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </Link>

                            <p className="mt-2 max-w-xs text-xs leading-6 text-white/55">
                                Partnership enquiries are subject to review,
                                available resources and mutually agreed terms.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default PartnerCTASection;
