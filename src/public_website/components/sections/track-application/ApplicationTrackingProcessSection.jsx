
import { Link } from "react-router-dom";
import {
    ClipboardList,
    Mail,
    Search,
    ShieldCheck,
    Bell,
    CheckCircle2,
    ArrowRight,
} from "lucide-react";

const ApplicationTrackingProcessSection = () => {
    const steps = [
        {
            number: "01",
            icon: ClipboardList,
            title: "Submit Your Application",
            description:
                "Complete an application for an officially open educational support programme.",
        },
        {
            number: "02",
            icon: Mail,
            title: "Receive a Reference Number",
            description:
                "After successful submission, receive a unique application reference and tracking instructions.",
        },
        {
            number: "03",
            icon: Search,
            title: "Verify Your Details",
            description:
                "Use the secure verification method provided by the Foundation to access your application information.",
        },
        {
            number: "04",
            icon: Bell,
            title: "View Status Updates",
            description:
                "Check the latest application status and review any instructions or information requests.",
        },
        {
            number: "05",
            icon: CheckCircle2,
            title: "Follow the Next Steps",
            description:
                "Follow the official communication provided for your application decision and, where approved, programme access.",
        },
    ];

    return (
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <ClipboardList size={16} />
                        Tracking Process
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                        Follow Your Application
                        <span className="block text-teal">
                            Step by Step
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600">
                        Once the application and tracking systems are
                        operational, applicants will be able to follow
                        a straightforward process to stay informed.
                    </p>
                </div>

                {/* Steps */}
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.number}
                                className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-off-white p-6"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-bold text-gold">
                                        {step.number}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-navy">
                                    {step.title}
                                </h3>

                                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                                    {step.description}
                                </p>

                                {index !== steps.length - 1 && (
                                    <div className="absolute -right-3 top-11 z-10 hidden h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-teal lg:flex">
                                        <ArrowRight size={13} />
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>

                {/* Security Information */}
                <div className="mt-12 grid gap-6 rounded-[28px] border border-slate-200 bg-off-white p-6 sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10">

                    <div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                            <ShieldCheck size={24} />
                        </div>

                        <h3 className="mt-5 text-2xl font-bold text-navy">
                            Your Application Information Stays Protected
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-slate-600">
                            Application tracking should be designed to
                            protect student information and prevent
                            unauthorised access.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {[
                            "Secure applicant verification",
                            "Access limited to authorised applicants and guardians",
                            "Protected application information",
                            "Clear communication about status changes",
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
                            >
                                <ShieldCheck
                                    size={19}
                                    className="mt-0.5 shrink-0 text-teal"
                                />

                                <span className="text-sm leading-6 text-slate-600">
                                    {item}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Link */}
                <div className="mt-10 text-center">
                    <p className="text-sm leading-7 text-slate-500">
                        Have questions about applications or tracking?
                    </p>

                    <Link
                        to="/contact"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal transition hover:text-dark-teal"
                    >
                        Contact the Foundation
                        <ArrowRight size={16} />
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default ApplicationTrackingProcessSection;
