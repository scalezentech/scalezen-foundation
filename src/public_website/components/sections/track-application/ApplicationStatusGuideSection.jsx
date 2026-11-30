
import {
    CheckCircle2,
    Clock,
    FileSearch,
    FileQuestion,
    CheckCheck,
    Hourglass,
    XCircle,
    GraduationCap,
    BookOpen,
    ArrowRight,
} from "lucide-react";

const ApplicationStatusGuideSection = () => {
    const statuses = [
        {
            number: "01",
            icon: CheckCircle2,
            title: "Submitted",
            color: "bg-blue-50 text-blue-600",
            description:
                "Your application has been successfully submitted and a reference number has been generated.",
            action: "Keep your application reference number safe.",
        },
        {
            number: "02",
            icon: FileSearch,
            title: "Under Review",
            color: "bg-amber-50 text-amber-600",
            description:
                "The Foundation is reviewing your application against the eligibility criteria of the selected programme.",
            action: "Wait for the review outcome.",
        },
        {
            number: "03",
            icon: FileQuestion,
            title: "More Information Required",
            color: "bg-orange-50 text-orange-600",
            description:
                "Additional information or clarification is needed before the application review can continue.",
            action: "Follow the instructions provided by the Foundation.",
        },
        {
            number: "04",
            icon: CheckCheck,
            title: "Approved",
            color: "bg-emerald-50 text-emerald-600",
            description:
                "Your application has been approved for the specific educational support programme.",
            action: "Follow the instructions for the next steps.",
        },
        {
            number: "05",
            icon: Hourglass,
            title: "Waitlisted",
            color: "bg-violet-50 text-violet-600",
            description:
                "Your application meets the relevant requirements but is currently awaiting available programme capacity.",
            action: "Wait for further communication. Selection is not guaranteed.",
        },
        {
            number: "06",
            icon: XCircle,
            title: "Not Approved",
            color: "bg-rose-50 text-rose-600",
            description:
                "Your application has not been selected for the programme based on its eligibility requirements or available capacity.",
            action: "Review the decision communication for further information.",
        },
        {
            number: "07",
            icon: GraduationCap,
            title: "Access Activated",
            color: "bg-teal/10 text-teal",
            description:
                "Your approved educational support or programme access has been activated.",
            action: "Follow the programme instructions to begin.",
        },
        {
            number: "08",
            icon: BookOpen,
            title: "Completed",
            color: "bg-slate-100 text-slate-600",
            description:
                "Your participation in the approved programme has been completed or formally closed.",
            action: "Review any completion information shared with you.",
        },
    ];

    return (
        <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <FileSearch size={16} />
                        Understanding Application Status
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                        Know What Every
                        <span className="block text-teal">
                            Application Status Means
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600">
                        Your application may move through different
                        stages during the review process. Here's what
                        each status means and what you should do next.
                    </p>
                </div>

                {/* Status Cards */}
                <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {statuses.map((status) => {
                        const Icon = status.icon;

                        return (
                            <article
                                key={status.number}
                                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="flex items-center justify-between">
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${status.color}`}>
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-bold text-gold">
                                        {status.number}
                                    </span>
                                </div>

                                <h3 className="mt-5 text-lg font-bold text-navy">
                                    {status.title}
                                </h3>

                                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                                    {status.description}
                                </p>

                                <div className="mt-5 border-t border-slate-100 pt-4">
                                    <p className="text-xs font-bold uppercase tracking-wider text-teal">
                                        What to do
                                    </p>

                                    <p className="mt-2 text-sm leading-6 text-slate-500">
                                        {status.action}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Important Note */}
                <div className="mt-10 rounded-2xl border border-teal/15 bg-light-teal/50 p-6 sm:p-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-navy">
                                Important: Approval and Access Are Different Stages
                            </h3>

                            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
                                An approved application does not necessarily
                                mean that programme access has already been
                                activated. Follow the official instructions
                                provided for your selected programme.
                            </p>
                        </div>

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-teal">
                            <GraduationCap size={24} />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ApplicationStatusGuideSection;
