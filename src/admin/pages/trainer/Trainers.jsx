
import { useEffect, useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Search,
  Plus,
  MoreHorizontal,
  Eye,
  Pencil,
  X,
  Trash,
} from "lucide-react";

import { deleteTrainer, getAllTrainers } from "../../api/trainerApi";
import RefreshButton from "../../../common/components/RefreshButton";
import Button from "../../../common/components/Button";
import Pagination from "../../../common/components/Pagination";

const Trainer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeMenu, setActiveMenu] = useState(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  // Fetch trainers
  const fetchTrainers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllTrainers();
      setTrainers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Failed to load trainers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrainers();
  }, [location.key]);

  // Filter trainers
  const filteredTrainers = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    if (!searchTerm) return trainers;

    return trainers.filter((trainer) =>
      [
        trainer.name,
        trainer.email,
        trainer.designation,
        trainer.specialization,
        trainer.expertise,
        trainer._id,
      ].some((value) =>
        String(value || "").toLowerCase().includes(searchTerm)
      )
    );
  }, [trainers, search]);

  // Reset page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredTrainers.length / itemsPerPage
  );

  // Trainers for current page
  const paginatedTrainers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;

    return filteredTrainers.slice(
      startIndex,
      startIndex + itemsPerPage
    );
  }, [filteredTrainers, currentPage]);

  // Adjust page after deletion
  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // Delete trainer
  const handleDelete = async (trainer) => {
    setActiveMenu(null);

    const confirmed = window.confirm(
      `Are you sure you want to delete ${trainer.name}?`
    );

    if (!confirmed) return;

    try {
      await deleteTrainer(trainer._id);

      setTrainers((previous) =>
        previous.filter((item) => item._id !== trainer._id)
      );
    } catch (err) {
      window.alert(err.message || "Failed to delete trainer");
    }
  };

  // Trainer actions
  const handleAction = (action, trainer) => {
    setActiveMenu(null);

    if (action === "view") {
      navigate(`/admin/view-trainer/${trainer._id}`);
    } else if (action === "edit") {
      navigate(`/admin/edit-trainer/${trainer._id}`);
    } else if (action === "delete") {
      handleDelete(trainer);
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-slate-50 px-4 sm:px-6 lg:px-8">

      {/* Fixed Page Header */}
      <div className="mb-5 flex shrink-0 flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Trainers
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your trainers and their information.
          </p>
        </div>

        <Button
          text=" Add Trainer"
          icon={Plus}
          onClick={() => navigate("/admin/add-trainer")}
        />
      </div>

      {/* Main Content Container */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Fixed Search, Refresh & Count */}
        <div className="flex shrink-0 flex-col justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-6">

          {/* Search */}
          <div className="relative w-full sm:max-w-md sm:flex-1">

            <Search
              size={18}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, specialization..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-10 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Refresh */}
          <RefreshButton
            onClick={fetchTrainers}
            loading={loading}
          />

          {/* Count */}
          <p className="whitespace-nowrap text-sm font-medium text-slate-600 sm:ml-2">
            {trainers.length} Trainers
          </p>
        </div>

        {/* Search Results Count */}
        {search && (
          <div className="shrink-0 border-b border-slate-100 px-5 py-2 sm:px-6">
            <p className="text-xs text-slate-500">
              Found {filteredTrainers.length} matching trainer
              {filteredTrainers.length !== 1 ? "s" : ""}
            </p>
          </div>
        )}

        {/* Scrollable Content Area */}
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-auto overscroll-contain">

          {/* Loading State */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="h-9 w-9 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

              <p className="mt-4 text-sm text-slate-500">
                Loading trainers...
              </p>
            </div>
          ) : error ? (
            /* Error State */
            <div className="px-6 py-16 text-center">
              <p className="font-medium text-red-600">
                {error}
              </p>

              <button
                type="button"
                onClick={fetchTrainers}
                className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Try Again
              </button>
            </div>
          ) : filteredTrainers.length === 0 ? (
            /* Empty State */
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <Search size={25} />
              </div>

              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {search ? "No matching trainers" : "No trainers yet"}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {search
                  ? "Try another name, email, or specialization."
                  : "Add your first trainer to get started."}
              </p>

              {search ? (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Clear search
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate("/admin/add-trainer")}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Add Trainer
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Trainers Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-212.5 text-left">

                  <thead className="sticky top-0 z-10 bg-slate-50">
                    <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <th className="px-6 py-4">Trainer</th>
                      <th className="px-6 py-4">Designation</th>
                      <th className="px-6 py-4">Specialization</th>
                      <th className="px-6 py-4">Experience</th>
                      <th className="px-6 py-4 text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {paginatedTrainers.map((trainer) => (
                      <tr
                        key={trainer._id}
                        className="transition hover:bg-slate-50"
                      >

                        {/* Trainer Details */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">

                            {trainer.avatar ? (
                              <img
                                src={trainer.avatar}
                                alt={trainer.name || "Trainer"}
                                loading="lazy"
                                decoding="async"
                                className="h-11 w-11 rounded-full border border-slate-200 object-cover"
                              />
                            ) : (
                              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                                {trainer.name?.charAt(0)?.toUpperCase() || "T"}
                              </div>
                            )}

                            <div>
                              <p className="font-semibold text-slate-800">
                                {trainer.name || "Unnamed Trainer"}
                              </p>

                              <p className="mt-1 text-xs text-slate-400">
                                ID: {trainer._id?.slice(-6)}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Designation */}
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {trainer.designation || "—"}
                        </td>

                        {/* Specialization */}
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {trainer.specialization || trainer.expertise || "—"}
                        </td>

                        {/* Experience */}
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {trainer.experienceYears != null
                            ? `${trainer.experienceYears} years`
                            : "—"}
                        </td>

                        {/* Actions Menu */}
                        <td className="px-6 py-4 text-center">
                          <div className="relative inline-block text-left">

                            <button
                              type="button"
                              aria-label={`Actions for ${trainer.name || "trainer"}`}
                              aria-expanded={activeMenu === trainer._id}
                              onClick={() =>
                                setActiveMenu((current) =>
                                  current === trainer._id
                                    ? null
                                    : trainer._id
                                )
                              }
                              className="inline-flex cursor-pointer h-9 w-9 items-center justify-center rounded-lg border border-transparent text-slate-500 transition hover:border-slate-200 hover:bg-white hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                            >
                              <MoreHorizontal size={21} />
                            </button>

                            {activeMenu === trainer._id && (
                              <div className="absolute right-10 -top-15 z-30 w-30 origin-top-right rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">

                                <button
                                  type="button"
                                  onClick={() => handleAction("view", trainer)}
                                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50 cursor-pointer"
                                >
                                  <Eye size={16} className="text-slate-500" />
                                  View
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleAction("edit", trainer)}
                                  className="flex w-full items-center gap-3 rounded-lg px-3  text-sm text-slate-700 transition hover:bg-slate-50"
                                >
                                  <Pencil size={16} className="text-slate-500" />
                                  Edit
                                </button>

                                <div className="border-t border-slate-100" />

                                <button
                                  type="button"
                                  onClick={() => handleAction("delete", trainer)}
                                  className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
                                >
                                  <Trash size={16} />
                                  Delete
                                </button>
                              </div>
                            )}

                          </div>
                        </td>
                      </tr>
                    ))}

                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="border-t border-slate-100">
                <Pagination
                  currentPage={currentPage}
                  totalItems={filteredTrainers.length}
                  itemsPerPage={itemsPerPage}
                  onPageChange={setCurrentPage}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Trainer;
