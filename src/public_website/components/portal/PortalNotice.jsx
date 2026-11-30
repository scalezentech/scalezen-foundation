const PortalNotice = ({
  children = "Demonstration only — this frontend stores sample submissions in this browser. No information is sent to ScaleZen Foundation.",
}) => (
  <div
    className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900"
    role="note"
  >
    <strong className="font-semibold">Demo mode: </strong>
    {children}
  </div>
);
export default PortalNotice;
