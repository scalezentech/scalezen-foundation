import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import {
  Search,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Circle,
} from "lucide-react";
import { publicApi } from "../../../services/foundationApi";
import { getApiError } from "../../../lib/api";
import PortalNotice from "./PortalNotice";

const sampleStatuses = [
  { key: "submitted", label: "Submitted", tone: "bg-sky-50 text-sky-700" },
  {
    key: "under-review",
    label: "Under Review",
    tone: "bg-amber-50 text-amber-800",
  },
  {
    key: "approved",
    label: "Approved",
    tone: "bg-emerald-50 text-emerald-700",
  },
  { key: "rejected", label: "Not Approved", tone: "bg-rose-50 text-rose-700" },
];

const formatDate = (date) =>
  date
    ? new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
        new Date(date),
      )
    : "Pending";

const ApplicationTracker = () => {
  const { reference } = useParams();
  const [id, setId] = useState(reference ? reference.toUpperCase() : "");
  const [prevRef, setPrevRef] = useState(reference);
  if (reference !== prevRef) {
    setPrevRef(reference);
    setId(reference ? reference.toUpperCase() : "");
  }

  const [phone, setPhone] = useState("");
  const [record, setRecord] = useState(null);
  const [error, setError] = useState("");

  const trackMutation = useMutation({
    mutationFn: publicApi.trackApplication,
    onSuccess: (application) => {
      setError("");
      setRecord(application);
    },
    onError: (err) => {
      setRecord(null);
      setError(
        getApiError(
          err,
          "We could not find a matching application. Check the reference number and mobile number, then try again.",
        ),
      );
    },
  });

  const track = (event) => {
    event.preventDefault();
    setError("");
    trackMutation.mutate({
      applicationNumber: id.trim().toUpperCase(),
      phone: phone.trim(),
    });
  };

  const statusMeta = useMemo(() => {
    if (!record) return null;
    const normalized = String(record.status).toLowerCase().replaceAll("_", "-");
    return (
      sampleStatuses.find((item) => item.key === normalized) || sampleStatuses[0]
    );
  }, [record]);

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
            Enter the reference number and either the student or parent mobile
            number used during submission to view your application timeline.
          </p>
        </div>

        {!record ? (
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
                  placeholder="e.g. SZF-2026-K8M4P2"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm uppercase outline-none focus:border-teal focus:ring-4 focus:ring-teal/10"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-navy"
                >
                  Student or parent mobile number
                </label>
                <input
                  id="phone"
                  required
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="10-digit student or parent mobile"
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
                disabled={trackMutation.isPending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 text-sm font-semibold text-white hover:bg-dark-teal disabled:opacity-60"
              >
                <Search size={17} />
                {trackMutation.isPending ? "Checking…" : "Track application"}
              </button>
            </form>
          </div>
        ) : (
          <div className="mx-auto mt-9 max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Application reference
                </p>
                <p className="mt-1 text-xl font-bold tracking-wide text-navy">
                  {record.applicationNumber}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {record.applicantName} · {record.programme}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`w-fit rounded-full px-4 py-2 text-xs font-bold ${statusMeta?.tone}`}
                >
                  {statusMeta?.label || record.status}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setRecord(null);
                    setError("");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal"
                >
                  <Search size={14} />
                  Track another
                </button>
              </div>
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
                  {record.applicantName}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Programme</p>
                <p className="mt-1 text-sm font-semibold text-navy">
                  {record.programme}
                </p>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <h2 className="font-bold text-navy">Application timeline</h2>
              <div className="mt-6 space-y-0">
                {(record.timeline || []).map((item, index) => {
                  const itemStatus =
                    sampleStatuses.find(
                      (s) =>
                        s.key ===
                        String(item.status).toLowerCase().replaceAll("_", "-"),
                    ) || sampleStatuses[0];
                  return (
                    <div
                      key={item.id || `${item.status}-${index}`}
                      className="relative flex gap-4 pb-7 last:pb-0"
                    >
                      <div className="relative flex w-7 shrink-0 justify-center">
                        {index < record.timeline.length - 1 && (
                          <span className="absolute top-7 h-full w-px bg-teal" />
                        )}
                        {item.date ? (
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
                          <h3 className="text-sm font-semibold text-navy">
                            {itemStatus.label}
                          </h3>
                          <span className="text-xs text-slate-400">
                            {formatDate(item.date)}
                          </span>
                        </div>
                        {item.note && (
                          <p className="mt-1 text-sm leading-6 text-slate-500">
                            {item.note}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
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
                  "The application is currently undergoing eligibility and information review.",
              },
              {
                name: "Approved",
                detail:
                  "Your application has been approved for zero-fee support.",
              },
              {
                name: "Not Approved",
                detail:
                  "The application did not meet the current cycle criteria or capacity.",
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
