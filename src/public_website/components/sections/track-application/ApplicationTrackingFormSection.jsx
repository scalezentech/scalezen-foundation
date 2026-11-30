
import {
    Search,
    ClipboardCheck,
    ShieldCheck,
    Info,
    LockKeyhole,
    Clock,
} from "lucide-react";

const ApplicationTrackingFormSection = () => {
    const requirements = [
        "A valid application reference number",
        "A secure applicant verification process",
        "An operational application database",
    ];

    return (
        <section
            id="track-application"
            className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <Search size={16} />
                        Check Application Status
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                        Track Your Application
                        <span className="block text-teal">
                            With Confidence
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600">
                        Applicants will be able to check their application
                        progress using the reference number provided after
                        a successful application submission.
                    </p>
                </div>

                {/* Tracking Portal */}
                <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">

                    <div className="border-b border-slate-200 bg-off-white px-6 py-6 sm:px-8">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal">
                                    <ClipboardCheck size={24} />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-navy">
                                        Application Tracking Portal
                                    </h3>

                                    <p className="mt-1 text-sm text-slate-500">
                                        ScaleZen Foundation
                                    </p>
                                </div>
                            </div>

                            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-700">
                                <Clock size={14} />
                                Coming Soon
                            </span>
                        </div>
                    </div>

                    <div className="px-6 py-8 sm:px-8 sm:py-10">
                        <div className="mx-auto max-w-xl text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-light-teal text-teal">
                                <LockKeyhole size={29} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-navy">
                                Application Tracking Is Being Prepared
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-slate-600">
                                Our secure tracking system is not yet
                                operational. Once applications officially
                                open and the system is ready, applicants
                                will be able to enter their reference
                                number and view their application status.
                            </p>
                        </div>

                        {/* Disabled Input Preview */}
                        <div className="mx-auto mt-8 max-w-xl">
                            <label
                                htmlFor="application-reference"
                                className="mb-2 block text-sm font-semibold text-navy"
                            >
                                Application Reference Number
                            </label>

                            <div className="flex flex-col gap-3 sm:flex-row">
                                <input
                                    id="application-reference"
                                    type="text"
                                    disabled
                                    placeholder="Tracking will be available soon"
                                    className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-off-white px-4 py-3.5 text-sm text-slate-400 outline-none"
                                />

                                <button
                                    type="button"
                                    disabled
                                    className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-300 px-6 py-3.5 text-sm font-semibold text-white"
                                >
                                    <Search size={17} />
                                    Track
                                </button>
                            </div>

                            <p className="mt-3 text-xs leading-6 text-slate-400">
                                This field is a preview only and does not
                                accept or process reference numbers.
                            </p>
                        </div>

                        {/* Notice */}
                        <div className="mt-8 rounded-2xl border border-teal/15 bg-light-teal/50 p-5">
                            <div className="flex items-start gap-3">
                                <Info
                                    size={20}
                                    className="mt-0.5 shrink-0 text-teal"
                                />

                                <div>
                                    <h4 className="font-semibold text-navy">
                                        No Tracking Available Yet
                                    </h4>

                                    <p className="mt-2 text-sm leading-7 text-slate-600">
                                        Applications are not currently
                                        open, and no application reference
                                        numbers are being issued through
                                        this website. Please do not enter
                                        personal information into
                                        unofficial tracking services.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Requirements */}
                        <div className="mt-9 border-t border-slate-200 pt-7">
                            <h4 className="text-sm font-bold text-navy">
                                What will you need to track an application?
                            </h4>

                            <div className="mt-5 space-y-4">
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

            </div>
        </section>
    );
};

export default ApplicationTrackingFormSection;
