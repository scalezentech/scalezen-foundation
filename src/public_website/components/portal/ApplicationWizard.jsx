import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  ShieldCheck,
} from "lucide-react";
import { publicApi } from "../../../services/foundationApi";
import { getApiError } from "../../../lib/api";
import { normalizePublicProgramme } from "../../data/portalData";
import PortalNotice from "./PortalNotice";

const initial = {
  programId: "",
  studentName: "",
  dob: "",
  gender: "",
  className: "",
  school: "",
  board: "",
  district: "",
  taluka: "",
  village: "",
  pincode: "",
  parentName: "",
  relationship: "",
  parentPhone: "",
  studentPhone: "",
  email: "",
  reason: "",
  consent: false,
};
const steps = [
  "Programme",
  "Student",
  "Education",
  "Location",
  "Guardian",
  "Review",
];
const field =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal focus:ring-4 focus:ring-teal/10";
const label = "mb-2 block text-sm font-semibold text-navy";

const ApplicationWizard = () => {
  const { slug } = useParams();

  const { data: rawProgrammes = [], isPending: loadingProgrammes } = useQuery({
    queryKey: ["public", "programmes"],
    queryFn: () => publicApi.getProgrammes(),
  });

  const programs = useMemo(
    () => rawProgrammes.map(normalizePublicProgramme).filter(Boolean),
    [rawProgrammes],
  );

  const routeProgram = programs.find((program) => program.slug === slug);

  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    ...initial,
    programId: "",
  });
  const [prevSlug, setPrevSlug] = useState(slug);
  const [syncedRouteId, setSyncedRouteId] = useState(null);

  if (slug !== prevSlug) {
    setPrevSlug(slug);
    setSyncedRouteId(null);
    setStep(0);
    setForm((current) => ({ ...current, programId: "" }));
  }

  if (routeProgram && syncedRouteId !== routeProgram.id) {
    setSyncedRouteId(routeProgram.id);
    setForm((current) => ({ ...current, programId: routeProgram.id }));
  }

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [otpError, setOtpError] = useState("");

  const submitMutation = useMutation({
    mutationFn: publicApi.submitApplication,
    onSuccess: (application) => {
      setSubmitError("");
      setSubmitted(application);
    },
    onError: (err) => {
      setSubmitError(getApiError(err, "Unable to submit application."));
    },
  });

  const selectedProgram = useMemo(
    () => programs.find((p) => String(p.id) === String(form.programId)),
    [programs, form.programId],
  );
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const validationRules = [
    [["programId", "Choose a programme"]],
    [
      ["studentName", "Enter the student's full name"],
      ["dob", "Enter date of birth"],
      ["gender", "Select gender"],
    ],
    [
      ["className", "Enter current class"],
      ["school", "Enter school name"],
    ],
    [
      ["district", "Enter district"],
      ["taluka", "Enter taluka"],
      ["village", "Enter village or town"],
      ["pincode", "Enter a valid six-digit PIN code"],
    ],
    [
      ["parentName", "Enter parent or guardian name"],
      ["relationship", "Select relationship"],
      ["parentPhone", "Enter a valid 10-digit mobile number"],
    ],
    [["consent", "Parent or guardian consent is required to continue."]],
  ];
  const validate = (stepIndex) => {
    const next = {};
    validationRules[stepIndex].forEach(([key, message]) => {
      const value = form[key];
      if (
        !value ||
        (key === "programId" &&
          !programs.some((item) => String(item.id) === String(value))) ||
        (key === "pincode" && !/^\d{6}$/.test(value)) ||
        (key === "parentPhone" && !/^[6-9]\d{9}$/.test(value))
      )
        next[key] = message;
    });
    if (stepIndex === 1 && form.studentPhone && !/^[6-9]\d{9}$/.test(form.studentPhone))
      next.studentPhone = "Enter a valid 10-digit student mobile number";
    if (stepIndex === 4 && !phoneVerified)
      next.phoneVerified =
        "Verify the parent or guardian mobile number using the verification code.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const submit = () => {
    if (!validate(5)) return;
    setSubmitError("");
    submitMutation.mutate({
      programmeId: Number(form.programId),
      applicantName: form.studentName.trim(),
      email: form.email.trim(),
      phone: form.parentPhone.trim(),
      studentPhone: form.studentPhone.trim(),
      dateOfBirth: form.dob || null,
      school: form.school.trim(),
      className: form.className,
      district: form.district.trim(),
      taluka: form.taluka.trim(),
      village: form.village.trim(),
      pincode: form.pincode.trim(),
      parentName: form.parentName.trim(),
      relationship: form.relationship,
      reason: form.reason.trim(),
    });
  };
  const next = () => {
    if (!validate(step)) return;
    if (step === 5) return submit();
    setErrors({});
    setStep((current) => Math.min(5, current + 1));
  };
  const error = (key) =>
    errors[key] && <p className="mt-1 text-xs text-red-600">{errors[key]}</p>;
  const input = (key, title, props = {}) => (
    <div>
      <label className={label} htmlFor={key}>
        {title}
      </label>
      <input
        id={key}
        className={field}
        value={form[key]}
        onChange={(e) => update(key, e.target.value)}
        {...props}
      />
      {error(key)}
    </div>
  );
  const select = (key, title, options) => (
    <div>
      <label className={label} htmlFor={key}>
        {title}
      </label>
      <select
        id={key}
        className={field}
        value={form[key]}
        onChange={(e) => update(key, e.target.value)}
      >
        <option value="">Select {title.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error(key)}
    </div>
  );

  if (loadingProgrammes) {
    return (
      <section className="bg-off-white px-4 py-20 text-center text-sm text-slate-500">
        Loading active programmes...
      </section>
    );
  }

  if (slug && !routeProgram)
    return (
      <section className="bg-off-white px-4 py-20 text-center">
        <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-10">
          <h1 className="text-2xl font-bold text-navy">Programme not found</h1>
          <p className="mt-3 text-sm text-slate-600">
            The programme link may be incorrect or the programme is no longer
            listed.
          </p>
          <Link
            to="/programs"
            className="mt-6 inline-flex rounded-full bg-teal px-5 py-3 text-sm font-semibold text-white"
          >
            Browse programmes
          </Link>
        </div>
      </section>
    );

  if (submitted)
    return (
      <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
            <CheckCircle2 size={34} />
          </div>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[.16em] text-teal">
            Submission complete
          </p>
          <h1 className="mt-3 text-3xl font-bold text-navy">
            Your application has been submitted.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600">
            Save your private reference number below. Use it along with your
            registered mobile number to track status updates anytime.
          </p>
          <div className="mx-auto mt-8 max-w-md rounded-2xl bg-off-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Application Reference ID
            </p>
            <p className="mt-2 text-2xl font-bold tracking-wider text-teal">
              {submitted.applicationNumber || submitted.id}
            </p>
            <button
              onClick={() =>
                navigator.clipboard?.writeText(
                  submitted.applicationNumber || submitted.id,
                )
              }
              className="mt-3 text-sm font-semibold text-teal underline underline-offset-4"
            >
              Copy reference number
            </button>
          </div>
          <PortalNotice />
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to={`/track-application/${(submitted.applicationNumber || submitted.id).toLowerCase()}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3 font-semibold text-white hover:bg-dark-teal"
            >
              Track this application <ArrowRight size={17} />
            </Link>
            <Link
              to="/programs"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3 font-semibold text-navy hover:bg-off-white"
            >
              Back to programmes
            </Link>
          </div>
        </div>
      </section>
    );

  return (
    <section className="bg-off-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 navbar-hide flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-teal">
              Student application
            </p>
            <h1 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">
              Apply for educational support
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Complete the steps below. Fields marked as required must be filled
              in before submission.
            </p>
          </div>
          <span className="w-fit rounded-full bg-light-teal px-4 py-2 text-xs font-semibold text-teal">
            Frontend demo
          </span>
        </div>
        <PortalNotice />
        <div className="mt-7 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-6 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-light-teal text-teal">
                <ClipboardList />
              </div>
              <div>
                <h2 className="font-bold text-navy">Application form</h2>
                <p className="text-xs text-slate-500">
                  Step {step + 1} of {steps.length}
                </p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-6 gap-2">
              {steps.map((title, index) => (
                <div key={title}>
                  <div
                    className={`h-1.5 rounded-full ${index <= step ? "bg-teal" : "bg-slate-100"}`}
                  />
                  <p
                    className={`mt-2 hidden text-[11px] font-medium sm:block ${index === step ? "text-teal" : "text-slate-400"}`}
                  >
                    {title}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="p-5 sm:p-8">
            {step === 0 && (
              <div>
                <h3 className="text-xl font-bold text-navy">
                  {routeProgram ? "Selected programme" : "Choose a programme"}
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  {routeProgram
                    ? "You are applying for the programme shown below."
                    : "Select the initiative you want to apply for."}
                </p>
                {routeProgram ? (
                  <div className="mt-6 rounded-2xl border border-teal bg-light-teal/40 p-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-teal">
                      {routeProgram.category}
                    </span>
                    <h4 className="mt-2 text-lg font-bold text-navy">
                      {routeProgram.title}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {routeProgram.description}
                    </p>
                    <Link
                      to={`/programs/${routeProgram.slug}`}
                      className="mt-4 inline-flex text-sm font-semibold text-teal underline"
                    >
                      View programme details
                    </Link>
                  </div>
                ) : (
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {programs.map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        onClick={() => update("programId", p.id)}
                        className={`rounded-2xl border p-5 text-left transition ${form.programId === p.id ? "border-teal bg-light-teal/50 ring-2 ring-teal/10" : "border-slate-200 hover:border-teal/40"}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-xs font-semibold uppercase tracking-wider text-teal">
                              {p.category}
                            </span>
                            <h4 className="mt-2 font-bold text-navy">
                              {p.title}
                            </h4>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                              {p.description}
                            </p>
                          </div>
                          {form.programId === p.id && (
                            <CheckCircle2 className="shrink-0 text-teal" />
                          )}
                        </div>
                        <p className="mt-4 text-xs text-slate-500">
                          {p.audience}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
                {!routeProgram && error("programId")}
              </div>
            )}
            {step === 1 && (
              <div>
                <h3 className="text-xl font-bold text-navy">
                  Student information
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Enter details exactly as they should appear on the
                  application.
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {input("studentName", "Student full name", {
                    placeholder: "Enter full name",
                  })}
                  {input("dob", "Date of birth", { type: "date" })}
                  {select("gender", "Gender", [
                    "Female",
                    "Male",
                    "Prefer not to say",
                  ])}
                  {input("studentPhone", "Student mobile (optional)", {
                    type: "tel",
                    inputMode: "numeric",
                    maxLength: 10,
                    placeholder: "10-digit mobile number",
                    onChange: (e) =>
                      update("studentPhone", e.target.value.replace(/\D/g, "")),
                  })}
                </div>
              </div>
            )}
            {step === 2 && (
              <div>
                <h3 className="text-xl font-bold text-navy">
                  Education details
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Tell us about the student's current school and class.
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {select("className", "Current class", [
                    "Class 4",
                    "Class 5",
                    "Class 6",
                    "Class 7",
                    "Class 8",
                    "Class 9",
                    "Class 10",
                    "Class 11",
                    "Class 12",
                  ])}
                  {select("board", "School board", [
                    "Maharashtra State Board",
                    "CBSE",
                    "ICSE",
                    "Other",
                  ])}
                  <div className="sm:col-span-2">
                    {input("school", "School name", {
                      placeholder: "Enter school name",
                    })}
                  </div>
                </div>
              </div>
            )}
            {step === 3 && (
              <div>
                <h3 className="text-xl font-bold text-navy">Your location</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Location details help determine programme reach and
                  accessibility.
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {input("district", "District", {
                    placeholder: "Enter district",
                  })}
                  {input("taluka", "Taluka", { placeholder: "Enter taluka" })}
                  {input("village", "Village / Town", {
                    placeholder: "Enter village or town",
                  })}
                  {input("pincode", "PIN code", {
                    inputMode: "numeric",
                    maxLength: 6,
                    placeholder: "6-digit PIN code",
                  })}
                </div>
              </div>
            )}
            {step === 4 && (
              <div>
                <h3 className="text-xl font-bold text-navy">
                  Parent or guardian details
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  A parent or guardian should complete this section for
                  applicants under 18.
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {input("parentName", "Parent / guardian full name", {
                    placeholder: "Enter full name",
                  })}
                  {select("relationship", "Relationship", [
                    "Mother",
                    "Father",
                    "Guardian",
                    "Other",
                  ])}
                  {input("parentPhone", "Mobile number", {
                    type: "tel",
                    inputMode: "numeric",
                    maxLength: 10,
                    placeholder: "10-digit mobile number",
                    onBlur: () => {
                      setPhoneVerified(false);
                      setOtpSent(false);
                      setOtpCode("");
                    },
                  })}
                  <div className="sm:col-span-2 rounded-xl border border-slate-200 bg-off-white p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-navy">
                          Verify parent / guardian mobile
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Demo verification only. No SMS is sent.
                        </p>
                      </div>
                      {phoneVerified ? (
                        <span className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700">
                          <CheckCircle2 size={16} /> Verified
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            if (/^[6-9]\d{9}$/.test(form.parentPhone)) {
                              setOtpSent(true);
                              setOtpError("");
                            } else {
                              setOtpError(
                                "Enter a valid 10-digit mobile number first.",
                              );
                            }
                          }}
                          className="rounded-lg bg-teal px-4 py-2.5 text-xs font-semibold text-white"
                        >
                          Send demo OTP
                        </button>
                      )}
                    </div>
                    {otpSent && !phoneVerified && (
                      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
                        <div>
                          <label
                            htmlFor="demo-otp"
                            className="mb-2 block text-xs font-semibold text-navy"
                          >
                            Enter demo OTP: 123456
                          </label>
                          <input
                            id="demo-otp"
                            inputMode="numeric"
                            maxLength={6}
                            value={otpCode}
                            onChange={(e) =>
                              setOtpCode(e.target.value.replace(/\D/g, ""))
                            }
                            className={field}
                            placeholder="6-digit code"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (otpCode === "123456") {
                              setPhoneVerified(true);
                              setOtpError("");
                            } else
                              setOtpError("Incorrect demo code. Use 123456.");
                          }}
                          className="self-end rounded-lg border border-teal px-4 py-3 text-xs font-semibold text-teal"
                        >
                          Verify number
                        </button>
                      </div>
                    )}
                    {otpError && (
                      <p className="mt-2 text-xs text-red-600">{otpError}</p>
                    )}
                    {error("phoneVerified")}
                  </div>
                  {input("email", "Email address (optional)", {
                    type: "email",
                    placeholder: "name@example.com",
                  })}
                  <div className="sm:col-span-2">
                    <label className={label} htmlFor="reason">
                      Why are you interested in this programme? (optional)
                    </label>
                    <textarea
                      id="reason"
                      rows="4"
                      className={field}
                      value={form.reason}
                      onChange={(e) => update("reason", e.target.value)}
                      placeholder="Share a little about the support you are looking for."
                    />
                  </div>
                </div>
              </div>
            )}
            {step === 5 && (
              <div>
                <h3 className="text-xl font-bold text-navy">
                  Review your application
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Check your details before creating the demo application
                  record.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Programme", selectedProgram?.title],
                    ["Student", form.studentName],
                    ["Date of birth", form.dob],
                    ["Gender", form.gender],
                    ["Class", form.className],
                    ["School", form.school],
                    ["Board", form.board],
                    [
                      "Location",
                      `${form.village}, ${form.taluka}, ${form.district} – ${form.pincode}`,
                    ],
                    ["Parent / guardian", form.parentName],
                    ["Relationship", form.relationship],
                    ["Parent / guardian mobile", form.parentPhone],
                    ...(form.studentPhone
                      ? [["Student mobile", form.studentPhone]]
                      : []),
                    ["Email", form.email || "Not provided"],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-off-white p-4">
                      <p className="text-xs text-slate-500">{k}</p>
                      <p className="mt-1 text-sm font-semibold text-navy">
                        {v || "—"}
                      </p>
                    </div>
                  ))}
                </div>
                <label className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 p-4">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => update("consent", e.target.checked)}
                    className="mt-1 h-4 w-4 accent-teal"
                  />
                  <span className="text-sm leading-6 text-slate-600">
                    I confirm that the information provided is accurate and that
                    I am the parent or legal guardian, or have their permission,
                    to submit these details. I understand this is a frontend
                    demonstration and does not create a real application with
                    the Foundation.
                  </span>
                </label>
                <p className="mt-3 text-xs text-slate-500">
                  Please review the{" "}
                  <Link
                    to="/privacy-policy"
                    className="font-semibold text-teal underline"
                  >
                    privacy notice
                  </Link>{" "}
                  before continuing.
                </p>
                {error("consent")}
                {submitError && (
                  <p role="alert" className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
                    {submitError}
                  </p>
                )}
              </div>
            )}
            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-navy disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={16} /> Back
              </button>
              <button
                type="button"
                disabled={submitMutation.isPending}
                onClick={next}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-dark-teal disabled:opacity-60"
              >
                {step === 5
                  ? submitMutation.isPending
                    ? "Submitting..."
                    : "Submit application"
                  : "Continue"}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
        <p className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={14} /> Avoid entering Aadhaar, bank details or
          sensitive documents in this demo form.
        </p>
      </div>
    </section>
  );
};
export default ApplicationWizard;
