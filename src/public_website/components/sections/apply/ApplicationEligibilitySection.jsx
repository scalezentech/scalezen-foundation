
import {
    ArrowRight,
    CheckCircle2,
    GraduationCap,
    MapPin,
    Users,
    ClipboardList,
    ShieldCheck,
    Info,
} from "lucide-react";

const ApplicationEligibilitySection = () => {
    const criteria = [
        {
            icon: GraduationCap,
            title: "Student Eligibility",
            description:
                "Applicants must meet the class, age or educational requirements specified for the particular programme.",
        },
        {
            icon: Users,
            title: "Financial Need",
            description:
                "Some initiatives may prioritise students from financially disadvantaged backgrounds who need additional educational support.",
        },
        {
            icon: MapPin,
            title: "Location & Accessibility",
            description:
                "Programme availability may depend on the geographical areas, schools or communities covered by the initiative.",
        },
        {
            icon: ClipboardList,
            title: "Programme Requirements",
            description:
                "Students must satisfy the specific participation conditions and provide accurate information during the application process.",
        },
    ];

    const preparation = [
        "Student's full name and date of birth",
        "Current class and school information",
        "Parent or guardian contact details",
        "Basic information about educational needs",
        "Any programme-specific information requested",
    ];

    return (
        <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <ShieldCheck size={16} />
                        Eligibility & Requirements
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                        Who Can Apply for
                        <span className="block text-teal">
                            Educational Support?
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600">
                        Our proposed initiatives aim to make learning
                        opportunities more accessible. Eligibility will
                        be determined by the objectives and requirements
                        of each approved programme.
                    </p>
                </div>

                {/* Eligibility Cards */}
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {criteria.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                                    <Icon size={23} />
                                </div>

                                <h3 className="mt-5 text-lg font-bold text-navy">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Preparation Information */}
                <div className="mt-12 grid gap-8 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">

                    <div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                            <ClipboardList size={24} />
                        </div>

                        <h3 className="mt-5 text-2xl font-bold text-navy">
                            What Information Should You Prepare?
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-slate-600">
                            When applications open, students and parents
                            may need to provide basic information to help
                            the Foundation understand their educational
                            needs and assess programme eligibility.
                        </p>

                        <div className="mt-6 space-y-4">
                            {preparation.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2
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

                    <div className="rounded-2xl bg-mint p-6 sm:p-8">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-teal">
                            <ShieldCheck size={24} />
                        </div>

                        <h3 className="mt-5 text-xl font-bold text-navy">
                            Your Information & Privacy Matter
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-600">
                            The initial application process is intended
                            to collect only the information necessary
                            for programme assessment.
                        </p>

                        <div className="mt-6 rounded-xl border border-teal/15 bg-white p-5">
                            <div className="flex items-start gap-3">
                                <Info
                                    size={19}
                                    className="mt-0.5 shrink-0 text-teal"
                                />

                                <div>
                                    <h4 className="text-sm font-bold text-navy">
                                        No Initial Document Upload
                                    </h4>

                                    <p className="mt-2 text-sm leading-7 text-slate-600">
                                        Supporting documents will not be
                                        required during the initial
                                        application. If verification is
                                        necessary, the Foundation may
                                        request relevant information
                                        through an appropriate process.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 flex items-start gap-3 text-sm leading-6 text-slate-500">
                            <Users
                                size={18}
                                className="mt-0.5 shrink-0 text-teal"
                            />
                            Parent or guardian involvement and consent
                            will be required where applicable for minors.
                        </div>
                    </div>
                </div>

                {/* Bottom Note */}
                <div className="mt-8 text-center">
                    <p className="text-sm leading-7 text-slate-500">
                        Meeting general eligibility expectations does
                        not guarantee selection. Final criteria will
                        be published separately for each approved
                        programme.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default ApplicationEligibilitySection;
