import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, BookOpen, Printer } from "lucide-react";
import { resources } from "../data/portalData";
const ResourceDetailPage = () => {
  const { slug } = useParams();
  const resource = resources.find((item) => item.slug === slug);
  useEffect(() => {
    document.title = resource
      ? `${resource.title} | ScaleZen Foundation`
      : "Resource Not Found | ScaleZen Foundation";
  }, [resource]);
  const downloadGuide = () => {
    if (!resource) return;
    const content = `${resource.title}\n${resource.description}\n\n${resource.content.map((item, index) => `${index + 1}. ${item}`).join("\n")}\n\nScaleZen Foundation — demonstration learning resource`;
    const file = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${resource.slug}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };
  if (!resource)
    return (
      <div className="px-6 py-24 text-center">
        <h1 className="text-3xl font-bold text-navy">Resource not found</h1>
        <Link to="/resources" className="mt-5 inline-flex text-teal">
          Back to resources
        </Link>
      </div>
    );
  return (
    <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-12">
        <Link
          to="/resources"
          className="inline-flex items-center gap-2 text-sm font-semibold text-teal"
        >
          <ArrowLeft size={16} /> All resources
        </Link>
        <span className="mt-8 inline-flex rounded-full bg-light-teal px-3 py-1.5 text-xs font-bold text-teal">
          {resource.tag}
        </span>
        <h1 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
          {resource.title}
        </h1>
        <p className="mt-4 text-base leading-8 text-slate-600">
          {resource.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-slate-100 py-4">
          <div className="flex flex-wrap gap-3 text-xs text-slate-500">
            <span>{resource.type}</span>
            <span>·</span>
            <span>{resource.audience}</span>
            <span>·</span>
            <span>Demo learning content</span>
          </div>
          <div className="flex gap-4">
            <button
              onClick={downloadGuide}
              className="inline-flex items-center gap-2 text-xs font-semibold text-teal hover:text-dark-teal"
            >
              Download text guide
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 text-xs font-semibold text-teal hover:text-dark-teal"
            >
              <Printer size={15} /> Print guide
            </button>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-100 pt-8">
          <h2 className="text-xl font-bold text-navy">Guide</h2>
          <ol className="mt-6 space-y-5">
            {resource.content.map((item, index) => (
              <li key={item} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-light-teal text-sm font-bold text-teal">
                  {index + 1}
                </span>
                <p className="pt-1 text-sm leading-7 text-slate-600">{item}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-10 rounded-2xl bg-mint p-5">
          <p className="flex items-center gap-2 font-semibold text-navy">
            <BookOpen size={17} /> Use this as a starting point
          </p>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            This is sample educational content for the frontend phase. The
            downloadable plain-text file is designed to be small for
            low-bandwidth access; it is not an official publication or a
            substitute for school guidance.
          </p>
        </div>
      </article>
    </section>
  );
};
export default ResourceDetailPage;
