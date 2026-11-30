import { useEffect } from "react";
import Hero from "../components/sections/home/Hero";
import AboutSection from "../components/sections/home/AboutSection";
import ProgramsSection from "../components/sections/home/ProgramsSection";
import ImpactSection from "../components/sections/home/ImpactSection";
import GetInvolvedSection from "../components/sections/home/GetInvolvedSection";
import HowItWorksSection from "../components/sections/home/HowItWorksSection";
import FAQSection from "../components/sections/home/FAQSection";
import { Link } from "react-router-dom";
import { ArrowRight, SearchCheck, CalendarDays, Newspaper } from "lucide-react";
const HomePage = () => {
  useEffect(() => {
    document.title =
      "ScaleZen Foundation | Education Without Financial Barriers";
  }, []);
  return (
    <>
      <Hero />
      <AboutSection />
      <ProgramsSection />
      <HowItWorksSection />
      <ImpactSection />
      <GetInvolvedSection />
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-teal">
              Stay informed
            </p>
            <h2 className="mt-3 text-2xl font-bold text-navy">
              Programme notices and important dates.
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Check the sample announcements and exam calendar. Official dates
              will be added only after verification.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/updates"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-navy"
            >
              <Newspaper size={16} /> News & updates
            </Link>
            <Link
              to="/exam-calendar"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-navy"
            >
              <CalendarDays size={16} /> Exam calendar
            </Link>
          </div>
        </div>
      </section>
      <FAQSection />
      <section className="bg-navy px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-gold">
              Student portal
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Your next step, made clear.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">
              Explore programme information, try the sample application journey
              or see how application tracking will work.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/apply"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-navy"
            >
              Apply demo <ArrowRight size={16} />
            </Link>
            <Link
              to="/track-application"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white"
            >
              <SearchCheck size={16} /> Track application
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
export default HomePage;
