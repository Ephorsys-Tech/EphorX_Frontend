import { RefreshCw } from "lucide-react";

const RefreshButton = ({
  onClick,
  loading = false,
  label = "Refresh",
  className = "",
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className={`inline-flex  shrink-0 items-center justify-center gap-2 rounded-xl border bg-blue-600 px-3 py-2 font-medium text-white transition hover:bg-blue-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <RefreshCw
        size={16}
        className={loading ? " cursor-pointer" : ""}
      />
      {label}
    </button>
  );
};

export default RefreshButton;
