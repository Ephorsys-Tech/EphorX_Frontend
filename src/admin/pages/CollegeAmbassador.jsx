
import { useCallback, useEffect, useMemo, useState } from "react";
import { Search, RefreshCw, Users } from "lucide-react";

import { ambassadorApi } from "../../admin/api/ambassadorApi.js";
import AmbassadorTable from "../../admin/components/ambassadors/AmbassadorTable.jsx";
import EditAmbassadorModal from "../../admin/modals/EditAmbassadorModal.jsx";
import RefreshButton from "../../common/components/RefreshButton.jsx";

export default function CollegeAmbassadors() {
  const [ambassadors, setAmbassadors] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [selectedAmbassador, setSelectedAmbassador] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Fetch all ambassadors
  const loadAmbassadors = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const result = await ambassadorApi.getAll();

      // Supports common API response structures
      const list = Array.isArray(result)
        ? result
        : [
          result?.data?.ambassadors,
          result?.ambassadors,
          result?.data?.data,
          result?.data,
        ].find(Array.isArray) || [];

      setAmbassadors(list);
    } catch (err) {
      console.error("Failed to load ambassadors:", err);
      setError(err.message || "Failed to load ambassadors.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadAmbassadors();
  }, [loadAmbassadors]);

  // Search across application fields
  const filteredAmbassadors = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    if (!searchText) return ambassadors;

    return ambassadors.filter((ambassador) => {
      const fullName =
        ambassador.fullName || ambassador.name || "";

      const email = ambassador.email || "";

      const phoneNumber =
        ambassador.phoneNumber || ambassador.phone || "";

      const collegeName =
        ambassador.collegeName || ambassador.college || "";

      const qualification = ambassador.qualification || "";

      return [
        fullName,
        email,
        phoneNumber,
        collegeName,
        qualification,
      ].some((value) =>
        String(value).toLowerCase().includes(searchText)
      );
    });
  }, [ambassadors, search]);

  // Open edit modal
  const handleEdit = (ambassador) => {
    setSelectedAmbassador(ambassador);
    setIsEditOpen(true);
  };

  // Close edit modal
  const handleCloseEdit = () => {
    if (isSaving) return;

    setIsEditOpen(false);
    setSelectedAmbassador(null);
  };

  // Update ambassador
  const handleUpdateAmbassador = async (formData) => {
    try {
      setIsSaving(true);

      const id =
        selectedAmbassador?._id || selectedAmbassador?.id;

      if (!id) {
        throw new Error("Ambassador ID not found.");
      }

      await ambassadorApi.update(id, formData);

      setIsEditOpen(false);
      setSelectedAmbassador(null);

      await loadAmbassadors(true);
    } catch (err) {
      console.error("Failed to update ambassador:", err);
      alert(err.message || "Failed to update ambassador.");
    } finally {
      setIsSaving(false);
    }
  };

  // Delete ambassador
  const handleDelete = async (ambassador) => {
    const id = ambassador?._id || ambassador?.id;

    if (!id) {
      alert("Ambassador ID not found.");
      return;
    }

    const name =
      ambassador.fullName || ambassador.name || "this ambassador";

    const confirmed = window.confirm(
      `Are you sure you want to delete ${name}?`
    );

    if (!confirmed) return;

    try {
      setError("");

      await ambassadorApi.remove(id);

      await loadAmbassadors(true);
    } catch (err) {
      console.error("Failed to delete ambassador:", err);
      setError(err.message || "Failed to delete ambassador.");
    }
  };

  // View action placeholder
  const handleView = (ambassador) => {
    console.log("View ambassador:", ambassador);

    // You can connect a View modal here later.
  };

  return (
    <div className="flex h-full min-h-0 flex-col gap-5 bg-slate-50 px-4 sm:px-6 lg:px-8 py-2">

      {/* Page heading */}
      <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            College Ambassadors
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage college ambassador applications.
          </p>
        </div>
      </div>


      {/* Search and Refresh */}
      <div className="mb-5 shrink-0 rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          {/* Search Input */}
          <div className="relative w-full sm:max-w-md">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, phone or college..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-10 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          {/* Refresh and Total Count */}
          <div className="flex items-center justify-end gap-4">
            {/* <RefreshButton
              onClick={loadAmbassadors}
              loading={refreshing}
            /> */}

            <div className="flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-indigo-50 px-5 py-3">
              <span className="text-sm font-medium text-gray-600">
                Total Ambassadors:
              </span>

              <span className="text-lg font-bold text-indigo-700">
                {ambassadors.length}
              </span>
            </div>
          </div>
        </div>
      </div>


      {/* Error message */}
      {error && (
        <div className="shrink-0 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Table section */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">

        {loading ? (
          <div className="flex flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white">
            <div className="text-center">
              <RefreshCw
                size={28}
                className="mx-auto animate-spin text-indigo-600"
              />

              <p className="mt-3 text-sm text-slate-500">
                Loading ambassadors...
              </p>
            </div>
          </div>
        ) : (
          <AmbassadorTable
            ambassadors={filteredAmbassadors}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>

      {/* Edit Ambassador Modal */}
      <EditAmbassadorModal
        isOpen={isEditOpen}
        onClose={handleCloseEdit}
        ambassador={selectedAmbassador}
        onSave={handleUpdateAmbassador}
        saving={isSaving}
      />

    </div>
  );
}
