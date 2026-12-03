
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Plus,
  Search,
  RefreshCw,
  BriefcaseBusiness,
  X,
  AlertCircle,
  Trash2,
} from "lucide-react";

import {
  getAllJobs,
  deleteJob,
} from "../../api/jobApi.js";

import JobCard from "../../components/JobCard.jsx";
import RefreshButton from "../../../common/components/RefreshButton.jsx";
import Button from "../../../common/components/Button.jsx";

// Normalize different possible API response structures
const normalizeJobs = (response) => {
  const possibleResponses = [
    response,
    response?.jobs,
    response?.data?.jobs,
    response?.data,
    response?.data?.data?.jobs,
    response?.results,
  ];

  return possibleResponses.find(Array.isArray) ?? null;
};

export default function Job() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [deletingJob, setDeletingJob] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch jobs - initial load and refresh both show loading UI
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllJobs();

      console.log("Jobs API response:", response);

      const jobsData = normalizeJobs(response);

      if (jobsData === null) {
        throw new Error("Unexpected jobs API response format.");
      }

      setJobs(jobsData);
    } catch (err) {
      console.error("Error fetching jobs:", err);

      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load jobs. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // Search jobs
  const filteredJobs = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) {
      return jobs;
    }

    return jobs.filter((job) => {
      return (
        job?.title?.toLowerCase().includes(search) ||
        job?.employmentType?.toLowerCase().includes(search) ||
        job?.experience?.toLowerCase().includes(search) ||
        job?.location?.toLowerCase().includes(search) ||
        job?.jobDescription?.toLowerCase().includes(search)
      );
    });
  }, [jobs, searchTerm]);

  // View job
  const handleView = (job) => {
    navigate(`/admin/view-job/${job._id}`);
  };

  // Edit job
  const handleEdit = (job) => {
    navigate(`/admin/edit-job/${job._id}`);
  };

  // Delete job
  const handleDelete = async () => {
    if (!deletingJob?._id) {
      return;
    }

    try {
      setDeleting(true);
      setError("");

      await deleteJob(deletingJob._id);

      setJobs((prevJobs) =>
        prevJobs.filter((job) => job._id !== deletingJob._id)
      );

      setDeletingJob(null);
    } catch (err) {
      console.error("Error deleting job:", err);

      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Failed to delete job. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col">

        {/* Page Header - Fixed */}
        <div className="mb-6 flex shrink-0 flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Jobs Management
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage, view, edit and delete job openings.
            </p>
          </div>

          <Button
            text="Add Jobs"
            icon={Plus}
            onClick={() => navigate("/admin/add-job")}
          />
        </div>

        {/* Error Message - Fixed */}
        {error && (
          <div className="mb-5 flex shrink-0 items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
            <AlertCircle
              size={20}
              className="mt-0.5 shrink-0 text-red-600"
            />

            <p className="flex-1 text-sm text-red-700">
              {error}
            </p>

            <button
              type="button"
              onClick={() => setError("")}
              className="text-red-500 transition hover:text-red-700 cursor-pointer"
              aria-label="Close error message"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* Search, Refresh and Total Jobs - Fixed */}
        <div className="mb-5 shrink-0 rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            {/* Search */}
            <div className="relative w-full sm:max-w-md">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search jobs..."
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-10 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer transition hover:text-gray-700"
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            {/* Refresh and Total Jobs */}
            <div className="flex items-center justify-end gap-4">
              <RefreshButton
                onClick={fetchJobs}
                loading={loading}
              />

              <div className="flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-indigo-50 px-5 py-3">
                <span className="text-sm font-medium text-gray-600">
                  Total Jobs:
                </span>

                <span className="text-lg font-bold text-indigo-700">
                  {jobs.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain pb-5">

          {/* Loading State */}
          {loading ? (
            <div className="flex min-h-75 flex-col items-center justify-center rounded-xl border border-gray-200 bg-white">
              <RefreshCw
                size={32}
                className="animate-spin text-blue-600"
              />

              <p className="mt-4 text-sm font-medium text-gray-500">
                Loading jobs...
              </p>
            </div>
          ) : filteredJobs.length === 0 ? (

            /* Empty State */
            <div className="flex min-h-75 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-4 text-center">

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
                <BriefcaseBusiness
                  size={30}
                  className="text-blue-600"
                />
              </div>

              <h2 className="mt-5 text-lg font-semibold text-gray-900">
                {searchTerm
                  ? "No matching jobs found"
                  : "No jobs available"}
              </h2>

              <p className="mt-2 max-w-md text-sm text-gray-500">
                {searchTerm
                  ? "Try changing your search keyword."
                  : "You haven't added any jobs yet. Start by creating your first job opening."}
              </p>

              {searchTerm ? (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="mt-5 rounded-lg border border-gray-300 px-4 cursor-pointer py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Clear Search
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate("/admin/add-job")}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg cursor-pointer bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Plus size={17} />
                  Add New Job
                </button>
              )}
            </div>

          ) : (

            /* Jobs Grid */
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job._id}
                  job={job}
                  onView={handleView}
                  onEdit={handleEdit}
                  onDelete={setDeletingJob}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deletingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6">

          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                <Trash2
                  size={22}
                  className="text-red-600"
                />
              </div>

              <button
                type="button"
                onClick={() => !deleting && setDeletingJob(null)}
                disabled={deleting}
                className="text-gray-400 transition hover:text-gray-600 cursor-pointer disabled:opacity-50"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-900">
              Delete Job?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-gray-800">
                {deletingJob.title}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() => setDeletingJob(null)}
                disabled={deleting}
                className="rounded-lg border border-gray-300 px-5 py-2.5 cursor-pointer text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Delete Job
                  </>
                )}
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
