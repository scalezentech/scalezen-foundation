import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Send } from "lucide-react";
import { publicApi } from "../../../services/foundationApi";
import { getApiError } from "../../../lib/api";
import PortalNotice from "./PortalNotice";
const StructuredEnquiryForm = ({
  type,
  title,
  description,
  fields,
  consentText = "I confirm I am authorised to submit this enquiry.",
}) => {
  const initial = Object.fromEntries(fields.map((field) => [field.name, ""]));
  const [form, setForm] = useState(initial);
  const [consent, setConsent] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const inquiryMutation = useMutation({
    mutationFn: publicApi.submitInquiry,
    onSuccess: (inquiry) => {
      setError("");
      setResult(inquiry);
    },
    onError: (err) => {
      setError(getApiError(err, "Unable to submit enquiry. Please try again."));
    },
  });

  const submit = (event) => {
    event.preventDefault();
    if (!consent)
      return setError("Please confirm the declaration before submitting.");
    const phone = form.phone || form.mobile;
    if (phone && !/^[6-9]\d{9}$/.test(phone))
      return setError("Enter a valid 10-digit Indian mobile number.");
    setError("");

    const summaryLines = Object.entries(form)
      .filter(([, val]) => String(val).trim())
      .map(([k, val]) => `${k}: ${val}`)
      .join("\n");

    inquiryMutation.mutate({
      name: form.name || form.contactPerson || form.schoolName || "Applicant",
      email: form.email || "",
      phone: phone || "",
      type,
      subject: type,
      message: summaryLines || type,
    });
  };
  const input =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal focus:ring-4 focus:ring-teal/10";
  return (
    <section className="bg-off-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[.16em] text-teal">
            Public participation
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-navy sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
          <div className="mt-7">
            <PortalNotice />
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {result ? (
            <div className="py-10 text-center">
              <CheckCircle2 size={42} className="mx-auto text-emerald-600" />
              <h2 className="mt-4 text-xl font-bold text-navy">
                Enquiry submitted successfully
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Reference: <strong>{result.reference || result.id}</strong>
              </p>
              <p className="mt-3 text-xs leading-6 text-slate-500">
                Your submission has been recorded by ScaleZen Foundation.
              </p>
              <button
                onClick={() => {
                  setResult(null);
                  setForm(initial);
                  setConsent(false);
                }}
                className="mt-6 text-sm font-semibold text-teal underline"
              >
                Submit another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((field) => (
                  <div
                    key={field.name}
                    className={field.full ? "sm:col-span-2" : ""}
                  >
                    <label
                      htmlFor={field.name}
                      className="mb-2 block text-sm font-semibold text-navy"
                    >
                      {field.label}
                      {field.required ? " *" : ""}
                    </label>
                    {field.options ? (
                      <select
                        id={field.name}
                        required={field.required}
                        className={input}
                        value={form[field.name]}
                        onChange={(e) => update(field.name, e.target.value)}
                      >
                        <option value="">
                          Select {field.label.toLowerCase()}
                        </option>
                        {field.options.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    ) : field.multiline ? (
                      <textarea
                        id={field.name}
                        required={field.required}
                        rows={4}
                        className={input}
                        value={form[field.name]}
                        onChange={(e) => update(field.name, e.target.value)}
                        placeholder={field.placeholder || ""}
                      />
                    ) : (
                      <input
                        id={field.name}
                        required={field.required}
                        type={field.type || "text"}
                        maxLength={field.maxLength}
                        inputMode={field.inputMode}
                        className={input}
                        value={form[field.name]}
                        onChange={(e) =>
                          update(
                            field.name,
                            field.numeric
                              ? e.target.value.replace(/\D/g, "")
                              : e.target.value,
                          )
                        }
                        placeholder={field.placeholder || ""}
                      />
                    )}
                  </div>
                ))}
              </div>
              <label className="flex items-start gap-3 text-xs leading-6 text-slate-600">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 accent-teal"
                />
                {consentText}
              </label>
              {error && (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              )}
              <button className="inline-flex items-center gap-2 rounded-xl bg-teal px-6 py-3.5 text-sm font-semibold text-white hover:bg-dark-teal">
                Submit demo enquiry <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
export default StructuredEnquiryForm;
