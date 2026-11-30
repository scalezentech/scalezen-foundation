
import { Link } from "react-router-dom";
import {
    ClipboardList,
    Clock,
    ShieldCheck,
    GraduationCap,
    ArrowRight,
    Info,
} from "lucide-react";

const StudentApplicationFormSection = () => {
    const requirements = [
        "An officially approved educational programme",
        "Published eligibility criteria and application dates",
        "A secure application submission system",
        "A clear process for parent or guardian consent",
        "A way to check application status",
    ];

    return (
        <section
            id="student-application"
            className="bg-off-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <ClipboardList size={16} />
                        Student Application
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                        Your Educational Journey
                        <span className="block text-teal">
                            Starts With an Application
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600">
                        We are preparing a transparent and accessible
                        application process for students and families
                        seeking educational support.
                    </p>
                </div>

                {/* Application Status */}
                <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">

                    <div className="border-b border-slate-200 px-6 py-6 sm:px-9">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal">
                                    <GraduationCap size={25} />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-navy">
                                        Application Portal
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        ScaleZen Foundation
                                    </p>
                                </div>
                            </div>

                            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-700">
                                <Clock size={14} />
                                Applications Not Open
                            </span>
                        </div>
                    </div>

                    <div className="px-6 py-8 sm:px-9 sm:py-10">
                        <div className="mx-auto max-w-2xl text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-light-teal text-teal">
                                <ClipboardList size={30} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-navy sm:text-3xl">
                                We Are Getting Ready to Welcome Applications
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                                Our application system is being prepared.
                                Once an educational programme is approved
                                and officially announced, eligible students
                                and parents will be able to submit their
                                applications through this portal.
                            </p>

                            <div className="mt-7 rounded-2xl border border-teal/15 bg-light-teal/50 p-5 text-left">
                                <div className="flex items-start gap-3">
                                    <Info
                                        size={20}
                                        className="mt-0.5 shrink-0 text-teal"
                                    />

                                    <div>
                                        <h4 className="font-semibold text-navy">
                                            Please note
                                        </h4>

                                        <p className="mt-2 text-sm leading-7 text-slate-600">
                                            No applications or supporting
                                            documents are being collected
                                            through this page at present.
                                            There is no application fee.
                                            Please do not send personal
                                            documents or sensitive student
                                            information through general
                                            contact channels.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8">
                                <Link
                                    to="/programs"
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-dark-teal"
                                >
                                    Explore Educational Programmes
                                    <ArrowRight size={17} />
                                </Link>
                            </div>
                        </div>

                        <div className="mt-10 border-t border-slate-200 pt-8">
                            <h4 className="text-sm font-bold text-navy">
                                What will be ready before applications open?
                            </h4>

                            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                {requirements.map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-start gap-3"
                                    >
                                        <ShieldCheck
                                            size={18}
                                            className="mt-0.5 shrink-0 text-teal"
                                        />

                                        <span className="text-sm leading-6 text-slate-600">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact */}
                <div className="mt-8 text-center">
                    <p className="text-sm text-slate-500">
                        Have a question about future educational opportunities?
                    </p>

                    <Link
                        to="/contact"
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-teal transition hover:text-dark-teal"
                    >
                        Contact the Foundation
                        <ArrowRight size={16} />
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default StudentApplicationFormSection;
