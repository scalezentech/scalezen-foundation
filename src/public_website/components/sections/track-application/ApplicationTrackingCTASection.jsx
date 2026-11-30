
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ClipboardCheck,
    MessageCircle,
    ShieldCheck,
} from "lucide-react";

const ApplicationTrackingCTASection = () => {
    return (
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">
                <div className="relative overflow-hidden rounded-[28px] bg-navy px-6 py-12 sm:px-10 lg:px-16 lg:py-16">

                    <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">

                        {/* Content */}
                        <div>
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-gold">
                                <ClipboardCheck size={16} />
                                Application Tracking
                            </span>

                            <h2 className="mt-6 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                                Stay Informed at
                                <span className="block text-gold">
                                    Every Step
                                </span>
                            </h2>

                            <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">
                                We are preparing the application tracking
                                facility to help students and parents stay
                                informed about their application progress.
                                Tracking will become available when the
                                application system is operational.
                            </p>

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    to="/apply"
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-navy transition hover:bg-white"
                                >
                                    Explore Applications
                                    <ArrowRight size={17} />
                                </Link>

                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                                >
                                    Contact Us
                                    <MessageCircle size={17} />
                                </Link>
                            </div>
                        </div>

                        {/* Information Card */}
                        <div className="rounded-2xl border border-white/15 bg-white/10 p-6 sm:p-7">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold">
                                <ShieldCheck size={25} />
                            </div>

                            <h3 className="mt-5 text-xl font-bold text-white">
                                Secure Tracking Is Our Priority
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-white/70">
                                Student application information must be
                                accessible only through appropriate
                                verification and privacy safeguards.
                            </p>

                            <div className="mt-6 border-t border-white/15 pt-5">
                                <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                                    Current Availability
                                </p>

                                <p className="mt-2 text-sm font-medium leading-6 text-white">
                                    Application tracking is not yet
                                    operational. Updates will be published
                                    when the system is ready.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default ApplicationTrackingCTASection;
