
import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  BookOpen,
  Edit,
  Trash2,
  Eye,
  X,
  RefreshCw,
  AlertCircle,
  Image as ImageIcon,
  FileText,
} from "lucide-react";

import courseApi from "../api/courseApi";
import { categoryApi } from "../api/categoryApi";
import RefreshButton from "../../common/components/RefreshButton";

import AddCourseModal from "../modals/AddCourseModal";
import EditCourseModal from "../modals/EditCourseModal";
import Button from "../../common/components/Button";

const getId = (value) => {
  if (!value) return "";

  if (typeof value === "object") {
    return String(value._id || value.id || "");
  }

  return String(value);
};

const getResponseArray = (response, keys = []) => {
  if (Array.isArray(response)) return response;

  for (const key of keys) {
    if (Array.isArray(response?.[key])) return response[key];
    if (Array.isArray(response?.data?.[key])) {
      return response.data[key];
    }
  }

  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.results)) return response.results;

  return [];
};

const getCourseImage = (course) => {
  return course?.imageUrl || "";
};

const getSyllabusUrl = (course) => {
  return course?.syllabusUrl || "";
};

export default function Course() {
  const navigate = useNavigate();
  const location = useLocation();

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [deletingCourse, setDeletingCourse] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Add and Edit modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  const [updatingStatusId, setUpdatingStatusId] = useState(null);

  // Fetch courses and categories
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [courseResponse, categoryResponse] = await Promise.all([
        courseApi.getAll(),
        categoryApi.getAll(),
      ]);

      const courseList = getResponseArray(courseResponse, [
        "courses",
        "data",
      ]);

      const categoryList = getResponseArray(categoryResponse, [
        "categories",
        "data",
      ]);

      setCourses(courseList);
      setCategories(categoryList);
    } catch (err) {
      console.error("Failed to load courses:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to load courses. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData, location.key]);

  // Category name
  const getCategoryName = useCallback(
    (course) => {
      const category = course?.categoryId || course?.category;

      if (category && typeof category === "object") {
        return (
          category.name ||
          category.title ||
          categories.find(
            (item) => getId(item) === getId(category)
          )?.name ||
          "Uncategorized"
        );
      }

      const foundCategory = categories.find(
        (item) => getId(item) === getId(category)
      );

      return (
        foundCategory?.name ||
        foundCategory?.title ||
        course?.categoryName ||
        "Uncategorized"
      );
    },
    [categories]
  );

  // Search and category filtering
  const filteredCourses = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return courses.filter((course) => {
      const title = String(course?.title || "").toLowerCase();

      const description = String(
        course?.description || ""
      ).toLowerCase();

      const categoryName = getCategoryName(course).toLowerCase();

      const matchesSearch =
        !query ||
        title.includes(query) ||
        description.includes(query) ||
        categoryName.includes(query);

      const courseCategoryId = getId(
        course?.categoryId || course?.category
      );

      const matchesCategory =
        selectedCategory === "all" ||
        courseCategoryId === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [courses, searchTerm, selectedCategory, getCategoryName]);

  // Open Add modal
  const handleAdd = () => {
    setError("");
    setIsAddModalOpen(true);
  };

  // Close Add modal
  const handleCloseAdd = () => {
    setIsAddModalOpen(false);
  };

  // Called after successful course creation
  const handleCourseCreated = () => {
    setIsAddModalOpen(false);
    fetchData();
  };

  // Open Edit modal
  const handleEdit = (course) => {
    const courseId = getId(course);

    if (!courseId) {
      setError("Unable to edit this course. Course ID is missing.");
      return;
    }

    setError("");
    setSelectedCourseId(courseId);
    setIsEditModalOpen(true);
  };

  // Close Edit modal
  const handleCloseEdit = () => {
    setIsEditModalOpen(false);
    setSelectedCourseId(null);
  };

  // Called after successful course update
  const handleCourseUpdated = () => {
    setIsEditModalOpen(false);
    setSelectedCourseId(null);
    fetchData();
  };

  const handleStatusToggle = async (course) => {
  const courseId = getId(course);
  const newStatus = !course.isActive;

  if (!courseId) return;

  setUpdatingStatusId(courseId);
  setError("");

  try {
    await courseApi.updateStatus(courseId, newStatus);

    setCourses((currentCourses) =>
      currentCourses.map((item) =>
        getId(item) === courseId
          ? { ...item, isActive: newStatus }
          : item
      )
    );
  } catch (err) {
    setError(err.message || "Failed to update course status.");
  } finally {
    setUpdatingStatusId(null);
  }
};

  // Delete course
  const handleDelete = async () => {
    if (!deletingCourse?._id) return;

    setDeleting(true);
    setError("");

    try {
      await courseApi.delete(deletingCourse._id);

      setCourses((currentCourses) =>
        currentCourses.filter(
          (course) => getId(course) !== getId(deletingCourse)
        )
      );

      setDeletingCourse(null);
    } catch (err) {
      console.error("Failed to delete course:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to delete course. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };

  // View course
  const handleView = (course) => {
    navigate(`/admin/view-course/${getId(course)}`);
  };

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col">

        {/* Fixed page header */}
        <div className="mb-6 flex shrink-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Courses
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your courses, categories, images, and syllabus files.
            </p>
          </div>

          <Button
            text="Add Course"
            icon={Plus}
            onClick={handleAdd}
          />
        </div>

        {/* Fixed error message */}
        {error && (
          <div className="mb-4 flex shrink-0 items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            <AlertCircle size={20} className="mt-0.5 shrink-0" />

            <div className="flex-1 text-sm">{error}</div>

            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss error"
              className="rounded p-1 cursor-pointer hover:bg-red-100"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Fixed search and filters */}
        <div className="mb-4 shrink-0 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search courses..."
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">

              <RefreshButton
                onClick={fetchData}
                loading={loading}
              />
            </div>
          </div>
        </div>

        {/* Only this section scrolls */}
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain pb-4">

          {/* Loading state */}
          {loading ? (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-gray-200 bg-white">
              <RefreshCw
                size={30}
                className="animate-spin text-blue-600"
              />

              <p className="mt-4 text-sm text-gray-500">
                Loading courses...
              </p>
            </div>
          ) : filteredCourses.length === 0 ? (
            /* Empty state */
            <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
                <BookOpen size={26} className="text-blue-600" />
              </div>

              <h2 className="mt-4 text-lg font-semibold text-gray-900">
                {courses.length === 0
                  ? "No courses yet"
                  : "No matching courses"}
              </h2>

              <p className="mt-2 max-w-md text-sm text-gray-500">
                {courses.length === 0
                  ? "Create your first course to get started."
                  : "Try changing your search or category filter."}
              </p>

              {courses.length === 0 ? (
                <button
                  type="button"
                  onClick={handleAdd}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Plus size={17} />
                  Add Course
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                  }}
                  className="mt-5 rounded-lg  cursor-pointer border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            /* Course cards */
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredCourses.map((course) => {
                const categoryName = getCategoryName(course);
                const imageUrl = getCourseImage(course);
                const syllabusUrl = getSyllabusUrl(course);

                return (
                  <article
                    key={getId(course)}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {/* Course image */}
                    <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gray-100">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={course.title || "Course"}
                          loading="eager"
                          decoding="async"
                          className="h-full w-full object-cover"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="flex flex-col items-center text-gray-400">
                          <ImageIcon size={38} strokeWidth={1.5} />

                          <span className="mt-2 text-xs">
                            No course image
                          </span>
                        </div>
                      )}

                      <span className="absolute left-3 top-3 max-w-[80%] truncate rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-blue-700 shadow-sm">
                        {categoryName}
                      </span>
                    </div>

                    {/* Course details */}
                    <div className="p-5">
                      <h2 className="line-clamp-1 text-lg font-bold text-gray-900">
                        {course.title || "Untitled Course"}
                      </h2>

                      <div className="mt-3 flex items-center justify-between">
  <span
    className={`rounded-full px-3 py-1 text-xs font-semibold ${
      course.isActive
        ? "bg-green-100 text-green-700"
        : "bg-red-100 text-red-700"
    }`}
  >
    {course.isActive ? "Active" : "Inactive"}
  </span>

  <button
    type="button"
    onClick={() => handleStatusToggle(course)}
    disabled={updatingStatusId === getId(course)}
    className={`rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
      course.isActive
        ? "bg-red-50 text-red-600 hover:bg-red-100"
        : "bg-green-50 text-green-700 hover:bg-green-100"
    }`}
  >
    {updatingStatusId === getId(course)
      ? "Updating..."
      : course.isActive
        ? "Deactivate"
        : "Activate"}
  </button>
</div>

                      <p className="mt-2 min-h-10 line-clamp-2 text-sm leading-5 text-gray-500">
                        {course.description ||
                          "No description provided."}
                      </p>

                      

                      {/* Prices */}
                      <div className="mt-4">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="text-xl font-bold text-blue-700">
                            ₹{course.discountPrice || "0"}
                          </span>

                          {course.Originalprice && (
                            <span className="text-sm text-gray-400 line-through">
                              ₹{course.Originalprice}
                            </span>
                          )}
                        </div>

                        {course.duration && (
                          <p className="mt-2 text-sm text-gray-600">
                            <span className="font-medium">
                              Duration:
                            </span>{" "}
                            {course.duration}
                          </p>
                        )}
                      </div>

                      {/* Course type and syllabus */}
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {course.type && (
                          <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium capitalize text-blue-700">
                            {course.type}
                          </span>
                        )}

                        {syllabusUrl ? (
                          <a
                            href={syllabusUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(event) =>
                              event.stopPropagation()
                            }
                            className="inline-flex items-center gap-1 rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600 transition hover:bg-gray-200"
                          >
                            <FileText size={13} />
                            View syllabus
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-md bg-gray-100 px-2.5 py-1 text-xs text-gray-500">
                            <FileText size={13} />
                            No syllabus
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4">
                        <button
                          type="button"
                          onClick={() => handleView(course)}
                          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                        >
                          <Eye size={16} />
                          View
                        </button>

                        <button
                          type="button"
                          onClick={() => handleEdit(course)}
                          className="inline-flex cursor-pointer flex-1 items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
                        >
                          <Edit size={16} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeletingCourse(course)}
                          aria-label={`Delete ${course.title || "course"}`}
                          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-red-600 transition hover:bg-red-100"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Add Course Modal */}
      <AddCourseModal
        isOpen={isAddModalOpen}
        onClose={handleCloseAdd}
        onCreated={handleCourseCreated}
      />

      {/* Edit Course Modal */}
      <EditCourseModal
        isOpen={isEditModalOpen}
        courseId={selectedCourseId}
        onClose={handleCloseEdit}
        onUpdated={handleCourseUpdated}
      />

      {/* Delete confirmation modal */}
      {deletingCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !deleting
            ) {
              setDeletingCourse(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-course-title"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100">
                <Trash2 size={21} className="text-red-600" />
              </div>

              <button
                type="button"
                onClick={() => setDeletingCourse(null)}
                disabled={deleting}
                aria-label="Close delete dialog"
                className="rounded-lg p-2 cursor-pointer text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
              >
                <X size={19} />
              </button>
            </div>

            <h2
              id="delete-course-title"
              className="mt-4 text-lg font-bold text-gray-900"
            >
              Delete course?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-gray-800">
                {deletingCourse.title || "this course"}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingCourse(null)}
                disabled={deleting}
                className="rounded-lg cursor-pointer border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center  cursor-pointer gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting && (
                  <RefreshCw
                    size={15}
                    className="animate-spin"
                  />
                )}

                {deleting ? "Deleting..." : "Delete Course"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
