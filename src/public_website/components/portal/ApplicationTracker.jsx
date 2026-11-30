import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  Search,
  CheckCircle2,
  FileText,
  AlertCircle,
  ArrowRight,
  Circle,
} from "lucide-react";
import { findApplication, findDemoApplication } from "../../data/portalData";
import PortalNotice from "./PortalNotice";

const sampleStatuses = [
  { label: "Submitted", tone: "bg-sky-50 text-sky-700" },
  { label: "Under Review", tone: "bg-amber-50 text-amber-800" },
  { label: "More Information Required", tone: "bg-orange-50 text-orange-800" },
  { label: "Approved", tone: "bg-emerald-50 text-emerald-700" },
  { label: "Not Approved", tone: "bg-rose-50 text-rose-700" },
  { label: "Waitlisted", tone: "bg-violet-50 text-violet-700" },
  { label: "Access Activated", tone: "bg-teal/10 text-teal" },
  { label: "Completed", tone: "bg-emerald-50 text-emerald-800" },
];
const formatDate = (date) =>
  date
    ? new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
        new Date(date),
      )
    : "Pending";

const ApplicationTracker = () => {
  const { reference } = useParams();
  const navigate = useNavigate();
  const [id, setId] = useState(reference ? reference.toUpperCase() : "");
  const [phone, setPhone] = useState("");
  const [record, setRecord] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [prevRef, setPrevRef] = useState(reference);
  if (reference !== prevRef) {
    setPrevRef(reference);
    setId(reference ? reference.toUpperCase() : "");
  }
  const track = (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    const normalizedId = id.trim().toUpperCase();
    const found =
      findApplication(normalizedId, phone) ||
      findDemoApplication(normalizedId, phone);
    setRecord(found);
    if (found)
      navigate(
        `/track-application/${encodeURIComponent(normalizedId.toLowerCase())}`,
        { replace: true },
      );
    setLoading(false);
    if (!found)
      setError(
        "We could not find a matching demo application. Check the reference number and mobile number, then try again.",
      );
  };
  const status = record
    ? sampleStatuses.find((item) => item.label === record.status) ||
      sampleStatuses[0]
    : null;
  return (
    <section className="bg-off-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[.16em] text-teal">
            Application tracking
          </p>
          <h1 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Know where your application stands.
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Enter the reference number and the mobile number used during
            submission to view the application timeline.
          </p>
        </div>
        <div className="mx-auto mt-9 max-w-2xl rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <PortalNotice />
          <form onSubmit={track} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="reference"
                className="mb-2 block text-sm font-semibold text-navy"
              >
                Application reference number
              </label>
              <input
                id="reference"
                required
                value={id}
                onChange={(e) => setId(e.target.value.toUpperCase())}
                placeholder="e.g. SZF2026110001"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm uppercase outline-none focus:border-teal focus:ring-4 focus:ring-teal/10"
              />
            </div>
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-semibold text-navy"
              >
                Registered mobile number
              </label>
              <input
                id="phone"
                required
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="10-digit mobile number"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal focus:ring-4 focus:ring-teal/10"
              />
            </div>
            {error && (
              <p
                role="alert"
                className="flex items-start gap-2 rounded-xl bg-rose-50 p-3 text-sm text-rose-700"
              >
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                {error}
              </p>
            )}
            <button
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 text-sm font-semibold text-white hover:bg-dark-teal disabled:opacity-60"
            >
              <Search size={17} />
              {loading ? "Checking…" : "Track application"}
            </button>
          </form>
          <div className="mt-6 rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Demo records to try
            </p>
            <div className="mt-3 grid gap-2 text-xs text-slate-600 sm:grid-cols-3">
              {[
                {
                  id: "SZF2026110001",
                  phone: "9876543210",
                  status: "Under Review",
                },
                {
                  id: "SZF2026110002",
                  phone: "9876543211",
                  status: "More Information Required",
                },
                {
                  id: "SZF2026110003",
                  phone: "9876543212",
                  status: "Approved",
                },
                {
                  id: "SZF2026110004",
                  phone: "9876543213",
                  status: "Waitlisted",
                },
                {
                  id: "SZF2026110005",
                  phone: "9876543214",
                  status: "Not Approved",
                },
                {
                  id: "SZF2026110006",
                  phone: "9876543215",
                  status: "Access Activated",
                },
                {
                  id: "SZF2026110007",
                  phone: "9876543216",
                  status: "Completed",
                },
              ].map((x) => (
                <button
                  type="button"
                  key={x.id}
                  onClick={() => {
                    setId(x.id);
                    setPhone(x.phone);
                    setError("");
                    setRecord(null);
                  }}
                  className="rounded-lg border border-slate-200 bg-white p-3 text-left hover:border-teal"
                >
                  <span className="block font-semibold text-navy">
                    {x.status}
                  </span>
                  <span className="mt-1 block">{x.id}</span>
                  <span className="mt-1 block text-slate-400">{x.phone}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        {record && (
          <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Application reference
                </p>
                <p className="mt-1 text-xl font-bold tracking-wide text-navy">
                  {record.id}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {record.studentName || record.name} ·{" "}
                  {record.programTitle || record.program}
                </p>
              </div>
              <span
                className={`w-fit rounded-full px-4 py-2 text-xs font-bold ${status?.tone}`}
              >
                {record.status}
              </span>
            </div>
            <div className="grid gap-4 border-b border-slate-100 p-6 sm:grid-cols-3 sm:px-8">
              <div>
                <p className="text-xs text-slate-500">Submitted on</p>
                <p className="mt-1 text-sm font-semibold text-navy">
                  {formatDate(record.submittedAt)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Applicant</p>
                <p className="mt-1 text-sm font-semibold text-navy">
                  {record.studentName || record.name}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Programme</p>
                <p className="mt-1 text-sm font-semibold text-navy">
                  {record.programTitle || record.program}
                </p>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <h2 className="font-bold text-navy">Application timeline</h2>
              <div className="mt-6 space-y-0">
                {record.timeline.map((item, index) => (
                  <div
                    key={item.title}
                    className="relative flex gap-4 pb-7 last:pb-0"
                  >
                    <div className="relative flex w-7 shrink-0 justify-center">
                      {index < record.timeline.length - 1 && (
                        <span
                          className={`absolute top-7 h-full w-px ${item.complete ? "bg-teal" : "bg-slate-200"}`}
                        />
                      )}
                      {item.complete ? (
                        <CheckCircle2
                          className="relative z-10 text-teal"
                          size={22}
                        />
                      ) : (
                        <Circle
                          className="relative z-10 text-slate-300"
                          size={22}
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <h3
                          className={`text-sm font-semibold ${item.complete ? "text-navy" : "text-slate-400"}`}
                        >
                          {item.title}
                        </h3>
                        <span className="text-xs text-slate-400">
                          {formatDate(item.date)}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {record.status === "More Information Required" && (
                <div className="mt-6 flex gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-900">
                  <FileText size={19} className="mt-0.5 shrink-0" />
                  <p>
                    This sample status indicates that additional information may
                    be requested. In a live system, the Foundation would specify
                    the exact documents and secure submission method.
                  </p>
                </div>
              )}
              <div className="mt-7 border-t border-slate-100 pt-5">
                <p className="text-xs leading-6 text-slate-500">
                  This record is demonstration data. It is not an actual
                  application decision or communication from the Foundation.
                </p>
              </div>
            </div>
          </div>
        )}
        <div className="mx-auto mt-10 max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-navy">
            Understand application statuses
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              {
                name: "Submitted",
                detail:
                  "The form has been received and a reference number created.",
              },
              {
                name: "Under Review",
                detail:
                  "The application is awaiting or undergoing an eligibility and information review.",
              },
              {
                name: "More Information Required",
                detail:
                  "Additional information may be needed before the review can continue.",
              },
              {
                name: "Approved / Waitlisted / Not Approved",
                detail:
                  "A decision has been recorded and should be communicated privately to the applicant.",
              },
              {
                name: "Access Activated",
                detail:
                  "Approved learners receive the access included in the relevant programme.",
              },
              {
                name: "Completed",
                detail:
                  "The learner's participation in the programme has concluded.",
              },
            ].map((item) => (
              <div key={item.name} className="border-l-2 border-teal pl-4">
                <h3 className="text-sm font-semibold text-navy">{item.name}</h3>
                <p className="mt-1 text-xs leading-6 text-slate-500">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-6 text-slate-500">
            These descriptions are illustrative. The live application process
            may use different statuses and review steps.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-5 text-center">
          <Link
            to="/application-appeal"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-dark-teal"
          >
            Request a correction or appeal <ArrowRight size={16} />
          </Link>
          <Link
            to="/apply"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-dark-teal"
          >
            Need to submit an application? Start here <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};
export default ApplicationTracker;
