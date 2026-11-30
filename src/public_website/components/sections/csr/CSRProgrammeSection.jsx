
import {
    ClipboardList,
    Users,
    BookOpen,
    GraduationCap,
    ChartNoAxesCombined,
    ArrowRight,
    ShieldCheck,
} from "lucide-react";

const programmeStages = [
    {
        number: "01",
        icon: ClipboardList,
        title: "Identify Educational Needs",
        description:
            "Understand the learning needs of students and communities through discussions with schools, educators and relevant stakeholders.",
        points: [
            "Understand local educational challenges",
            "Identify potential beneficiary groups",
            "Define programme priorities",
        ],
    },
    {
        number: "02",
        icon: Users,
        title: "Define Eligibility & Reach",
        description:
            "Establish transparent eligibility criteria and identify the intended student groups based on the approved programme scope.",
        points: [
            "Define student eligibility",
            "Establish selection criteria",
            "Determine programme capacity",
        ],
    },
    {
        number: "03",
        icon: BookOpen,
        title: "Plan Learning Support",
        description:
            "Develop an appropriate learning-support structure based on the educational objectives and resources committed to the initiative.",
        points: [
            "Prepare learning resources",
            "Plan assessments and activities",
            "Organise academic guidance",
        ],
    },
    {
        number: "04",
        icon: GraduationCap,
        title: "Implement Student Support",
        description:
            "Coordinate programme activities and provide approved educational support to selected students through suitable delivery methods.",
        points: [
            "Coordinate student participation",
            "Provide planned learning support",
            "Monitor programme engagement",
        ],
    },
    {
        number: "05",
        icon: ChartNoAxesCombined,
        title: "Review & Report Outcomes",
        description:
            "Evaluate programme participation and available learning indicators, then communicate verified progress to relevant stakeholders.",
        points: [
            "Review participation records",
            "Assess learning engagement",
            "Prepare appropriate reports",
        ],
    },
];

const CSRProgrammeSection = () => {
    return (
        <section className="bg-off-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
                    <div>
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                            <GraduationCap size={16} />
                            Programme Implementation
                        </div>

                        <h2 className="max-w-2xl text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                            From Educational Need
                            <span className="text-teal">
                                {" "}to Measurable Progress.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end">
                        A well-planned educational initiative needs clear
                        objectives, appropriate beneficiary selection,
                        structured implementation and responsible outcome
                        monitoring. This is the proposed approach for
                        developing future collaborations.
                    </p>
                </div>

                {/* Programme Stages */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {programmeStages.map((stage) => {
                        const Icon = stage.icon;

                        return (
                            <article
                                key={stage.number}
                                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-bold tracking-widest text-gold">
                                        {stage.number}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-xl font-bold leading-snug text-navy">
                                    {stage.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {stage.description}
                                </p>

                                <div className="mt-6 border-t border-slate-200 pt-5">
                                    <p className="mb-4 text-xs font-bold uppercase tracking-wider text-teal">
                                        Key Activities
                                    </p>

                                    <ul className="space-y-3">
                                        {stage.points.map((point) => (
                                            <li
                                                key={point}
                                                className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-auto flex justify-end pt-6">
                                    <ArrowRight
                                        size={19}
                                        className="text-teal transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Responsibility Note */}
                <div className="mt-10 rounded-2xl border border-teal/15 bg-light-teal/50 p-6 sm:p-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal">
                            <ShieldCheck size={22} />
                        </div>

                        <div>
                            <h3 className="font-bold text-navy">
                                Responsible Programme Planning
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                Each initiative would be developed with
                                defined objectives, approved budgets,
                                documented responsibilities and appropriate
                                student safeguards. Implementation and
                                reporting would be subject to applicable
                                legal requirements, available resources
                                and agreed programme arrangements.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default CSRProgrammeSection;
