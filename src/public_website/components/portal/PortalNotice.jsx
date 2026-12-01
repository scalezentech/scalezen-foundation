const PortalNotice = ({
  children = "Submissions are securely recorded by the ScaleZen Foundation portal. Please keep your reference number for tracking.",
}) => (
  <div
    className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900"
    role="note"
  >
    <strong className="font-semibold">Portal Notice: </strong>
    {children}
  </div>
);
export default PortalNotice;
