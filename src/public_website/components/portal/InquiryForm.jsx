import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { publicApi } from "../../../services/foundationApi";
import { getApiError } from "../../../lib/api";
import PortalNotice from "./PortalNotice";

const formatWhatsAppNumber = (rawPhone = "") => {
  const digits = String(rawPhone).replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return `91${digits}`;
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return `91${digits.slice(1)}`;
  }
  return digits;
};

const buildPartnershipWhatsAppUrl = ({
  targetPhone,
  type,
  name,
  email,
  phone,
  topic,
  message,
  reference,
}) => {
  const waNumber = formatWhatsAppNumber(
    targetPhone || import.meta.env.VITE_WHATSAPP_NUMBER || "",
  );
  const lines = [
    `Hello ScaleZen Foundation,`,
    ``,
    `*${type}*`,
    reference ? `Reference: ${reference}` : null,
    `Full Name: ${name}`,
    `Email: ${email || "Not provided"}`,
    `Mobile Number: ${phone}`,
    `Enquiry Type: ${topic}`,
    `Message: ${message}`,
  ].filter((line) => line !== null);

  const query = `text=${encodeURIComponent(lines.join("\n"))}`;
  return waNumber
    ? `https://wa.me/${waNumber}?${query}`
    : `https://wa.me/?${query}`;
};

const InquiryForm = ({
  id,
  title = "Send an enquiry",
  description = "Share a few details and choose the topic that best describes your enquiry.",
  type = "General enquiry",
  redirectToWhatsApp = false,
  topics = [
    "Student and parent enquiry",
    "Programme information",
    "Volunteering",
    "School collaboration",
    "Other",
  ],
}) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: topics[0],
    message: "",
    consent: false,
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const { data: contactSettings } = useQuery({
    queryKey: ["public", "settings"],
    queryFn: publicApi.getSettings,
    enabled: redirectToWhatsApp,
  });

  const inquiryMutation = useMutation({
    mutationFn: publicApi.submitInquiry,
    onSuccess: (inquiry, submittedPayload) => {
      setError("");

      if (redirectToWhatsApp) {
        const whatsappUrl = buildPartnershipWhatsAppUrl({
          targetPhone: contactSettings?.phone,
          type,
          name: submittedPayload.name,
          email: submittedPayload.email,
          phone: submittedPayload.phone,
          topic: submittedPayload.topic,
          message: submittedPayload.message,
          reference: inquiry?.reference || inquiry?.id,
        });
        setResult({ ...inquiry, whatsappUrl });
        window.location.assign(whatsappUrl);
        return;
      }

      setResult(inquiry);
    },
    onError: (err) => {
      setError(getApiError(err, "Unable to submit enquiry. Please try again."));
    },
  });

  const submit = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(form.phone))
      return setError("Enter a valid 10-digit Indian mobile number.");
    if (!form.consent)
      return setError("Please confirm the declaration before submitting.");
    setError("");
    inquiryMutation.mutate({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      type,
      topic: form.topic,
      message: form.message.trim(),
    });
  };
  const input =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal focus:ring-4 focus:ring-teal/10";
  return (
    <section id={id} className="bg-off-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[.16em] text-teal">
            Connect with us
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-navy">
            {title}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
          <div className="mt-7">
            <PortalNotice />
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {result ? (
            <div className="py-8 text-center">
              <CheckCircle2 size={42} className="mx-auto text-emerald-600" />
              <h3 className="mt-4 text-xl font-bold text-navy">
                Enquiry submitted successfully
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Reference: <strong>{result.reference || result.id}</strong>
              </p>
              <p className="mt-3 text-xs leading-6 text-slate-500">
                {result.whatsappUrl
                  ? "Your enquiry has been recorded and prepared for WhatsApp."
                  : "Your enquiry has been recorded by ScaleZen Foundation."}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                {result.whatsappUrl && (
                  <a
                    href={result.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle size={16} />
                    Open WhatsApp
                  </a>
                )}
                <button
                  onClick={() => {
                    setResult(null);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      topic: topics[0],
                      message: "",
                      consent: false,
                    });
                  }}
                  className="text-sm font-semibold text-teal underline"
                >
                  Submit another enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold text-navy"
                    htmlFor="inq-name"
                  >
                    Full name *
                  </label>
                  <input
                    id="inq-name"
                    required
                    className={input}
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold text-navy"
                    htmlFor="inq-email"
                  >
                    Email address
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    className={input}
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold text-navy"
                    htmlFor="inq-phone"
                  >
                    Mobile number *
                  </label>
                  <input
                    id="inq-phone"
                    required
                    maxLength={10}
                    inputMode="numeric"
                    className={input}
                    value={form.phone}
                    onChange={(e) =>
                      update("phone", e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="10-digit mobile"
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold text-navy"
                    htmlFor="inq-topic"
                  >
                    Enquiry type
                  </label>
                  <select
                    id="inq-topic"
                    className={input}
                    value={form.topic}
                    onChange={(e) => update("topic", e.target.value)}
                  >
                    {topics.map((topic) => (
                      <option key={topic}>{topic}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label
                  className="mb-2 block text-sm font-semibold text-navy"
                  htmlFor="inq-message"
                >
                  Message *
                </label>
                <textarea
                  id="inq-message"
                  required
                  rows={5}
                  className={input}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="How can we help?"
                />
              </div>
              <label className="flex items-start gap-3 text-xs leading-6 text-slate-600">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => update("consent", e.target.checked)}
                  className="mt-1 accent-teal"
                />
                {redirectToWhatsApp
                  ? "I confirm I am authorised to submit this partnership enquiry and continue to WhatsApp with these details."
                  : "I confirm that the information provided above is accurate and consent to submit this enquiry."}
              </label>
              {error && (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              )}
              <button
                disabled={inquiryMutation.isPending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3.5 text-sm font-semibold text-white hover:bg-dark-teal disabled:opacity-60 sm:w-auto"
              >
                {inquiryMutation.isPending ? (
                  "Submitting..."
                ) : redirectToWhatsApp ? (
                  <>
                    Continue on WhatsApp <MessageCircle size={16} />
                  </>
                ) : (
                  <>
                    Submit enquiry <Send size={16} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
export default InquiryForm;
