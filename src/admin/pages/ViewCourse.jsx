
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  FileText,
  Image as ImageIcon,
  Tag,
  CalendarDays,
  LoaderCircle,
  ExternalLink,
  Clock,
  IndianRupee,
  BookOpen,
} from "lucide-react";

import courseApi from "../api/courseApi";
import { categoryApi } from "../api/categoryApi";
import EditCourseModal from "../modals/EditCourseModal";

// Extract the course from common API response formats.
const getCourseFromResponse = (response) => {
  let result = response?.data ?? response;

  if (result?.course) return result.course;
  if (result?.data?.course) return result.data.course;

  if (result?.data && !Array.isArray(result.data)) {
    result = result.data;
  }

  return result;
};

// Extract categories from common API response formats.
const getCategoriesFromResponse = (response) => {
  const result = response?.data ?? response;

  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.categories)) return result.categories;
  if (Array.isArray(result?.data)) return result.data;
  if (Array.isArray(result?.data?.categories)) {
    return result.data.categories;
  }

  return [];
};

// Get a usable URL from a file field.
const getFileUrl = (value) => {
  if (!value) return "";

  if (typeof value === "string") return value;

  if (typeof value === "object") {
    return (
      value.url ||
      value.secure_url ||
      value.path ||
      value.location ||
      value.fileUrl ||
      ""
    );
  }

  return "";
};

const getCategoryId = (course) => {
  const category =
    course?.categoryId ??
    course?.category ??
    course?.categoryID;

  if (typeof category === "string") return category;

  return (
    category?._id ||
    category?.id ||
    category?.categoryId ||
    ""
  );
};

const formatPrice = (price) => {
  if (price === null || price === undefined || price === "") {
    return "Not specified";
  }

  const numericPrice = Number(price);

  if (!Number.isFinite(numericPrice)) {
    return String(price);
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(numericPrice);
};

export default function ViewCourse() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Edit modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Fetch course details
  const fetchCourse = useCallback(async () => {
    if (!id) {
      setError("Course ID is missing.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const [courseResponse, categoryResult] =
        await Promise.allSettled([
          courseApi.getById(id),
          categoryApi.getAll(),
        ]);

      if (courseResponse.status === "rejected") {
        throw courseResponse.reason;
      }

      const courseData = getCourseFromResponse(
        courseResponse.value
      );

      const fetchedCourse =
        courseData?.course || courseData;

      if (
        !fetchedCourse ||
        typeof fetchedCourse !== "object" ||
        !(
          fetchedCourse._id ||
          fetchedCourse.id ||
          fetchedCourse.title
        )
      ) {
        throw new Error(
          "Course details were not found in the API response."
        );
      }

      setCourse({
        ...fetchedCourse,
        _id: fetchedCourse._id || fetchedCourse.id || id,

        imageUrl: getFileUrl(
          fetchedCourse.imageUrl ||
          fetchedCourse.courseImage ||
          fetchedCourse.image ||
          fetchedCourse.imageURL
        ),

        syllabusUrl: getFileUrl(
          fetchedCourse.syllabusUrl ||
          fetchedCourse.syllabusPdf ||
          fetchedCourse.syllabus ||
          fetchedCourse.syllabusURL
        ),
      });

      if (categoryResult.status === "fulfilled") {
        setCategories(
          getCategoriesFromResponse(categoryResult.value)
        );
      } else {
        setCategories([]);
      }
    } catch (err) {
      console.error("Failed to load course:", err);

      setCourse(null);
      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load course details."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchCourse();
  }, [fetchCourse]);

  // Category details
  const categoryId = getCategoryId(course);

  const categoryName =
    (typeof course?.category === "object"
      ? course.category?.name
      : "") ||
    (typeof course?.categoryId === "object"
      ? course.categoryId?.name
      : "") ||
    categories.find(
      (category) =>
        String(category._id || category.id) ===
        String(categoryId)
    )?.name ||
    course?.categoryName ||
    "Uncategorized";

  const courseImage = course?.imageUrl || "";
  const syllabusPdf = course?.syllabusUrl || "";

  // Navigate back
  const backToCourses = () => {
    navigate("/admin/course");
  };

  // Open edit modal
  const editCourse = () => {
    if (course?._id) {
      setIsEditModalOpen(true);
    }
  };

  // Close edit modal
  const closeEditModal = () => {
    setIsEditModalOpen(false);
  };

  // After successful update
  const handleCourseUpdated = async () => {
    setIsEditModalOpen(false);
    await fetchCourse();
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <LoaderCircle
          className="animate-spin text-blue-600"
          size={28}
        />

        <span className="ml-3 text-sm text-slate-500">
          Loading course details...
        </span>
      </div>
    );
  }

  // Error state
  if (error || !course) {
    return (
      <div className="min-h-screen w-full bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-8">
          <p className="text-sm text-red-600">
            {error || "Course not found."}
          </p>

          <button
            type="button"
            onClick={backToCourses}
            className="mb-2 cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft size={17} />
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-slate-50 px-4 py-3 sm:px-6 lg:px-8">

      {/* Full width page content */}
      <div className="w-full">

        {/* Navigation */}
        <button
          type="button"
          onClick={backToCourses}
          className="mb-2 cursor-pointer inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Courses
        </button>

        {/* Page header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              View Course
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Review the course information and learning materials.
            </p>
          </div>

          <button
            type="button"
            onClick={editCourse}
            className="inline-flex items-center cursor-pointer justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Pencil size={17} />
            Edit Course
          </button>
        </div>

        {/* Course content */}
        <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Course image */}
          <div className="flex min-h-56 w-full items-center justify-center overflow-hidden bg-slate-100 sm:min-h-80 lg:min-h-96">
            {courseImage ? (
              <img
                src={courseImage}
                alt={course.title || "Course image"}
                loading="lazy"
                decoding="async"
                className="h-56 w-full object-cover sm:h-80 lg:h-96"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-slate-400">
                <ImageIcon size={52} strokeWidth={1.3} />

                <span className="text-sm">
                  No course image available
                </span>
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 lg:p-10">

            {/* Title and category */}
            <div className="border-b border-slate-100 pb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                <Tag size={14} />
                {categoryName}
              </span>

              <div className="mt-4 flex flex-wrap items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
                  {course.title || "Untitled Course"}
                </h2>

                {/* Course Status */}
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${course.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                    }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${course.isActive ? "bg-green-600" : "bg-red-600"
                      }`}
                  />
                  {course.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              {course.type && (
                <p className="mt-3 text-sm text-slate-500">
                  Course type:{" "}
                  <span className="font-medium capitalize text-slate-700">
                    {course.type}
                  </span>
                </p>
              )}

              {course.duration && (
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                  <Clock size={16} />

                  Duration:{" "}
                  <span className="font-medium text-slate-700">
                    {course.duration}
                  </span>
                </p>
              )}

              {course.createdAt && (
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={16} />

                  Created{" "}
                  {Number.isNaN(
                    new Date(course.createdAt).getTime()
                  )
                    ? "date unavailable"
                    : new Date(
                      course.createdAt
                    ).toLocaleDateString()}
                </p>
              )}
            </div>

            {/* Pricing */}
            <section className="border-b border-slate-100 py-8">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <IndianRupee size={20} />
                Course Pricing
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">
                    Original Price
                  </p>

                  <p className="mt-2 text-xl font-semibold text-slate-500 line-through">
                    {formatPrice(course.Originalprice)}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-5">
                  <p className="text-sm font-medium text-emerald-700">
                    Discount Price
                  </p>

                  <p className="mt-2 text-2xl font-bold text-emerald-700">
                    {formatPrice(course.discountPrice)}
                  </p>
                </div>
              </div>
            </section>

            {/* Description */}
            <section className="py-8">
              <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <BookOpen size={20} />
                Course Description
              </h3>

              <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
                {course.description || "No description provided."}
              </p>
            </section>

            {/* Syllabus */}
            <section className="border-t border-slate-100 py-8">
              <h3 className="mb-4 text-lg font-semibold text-slate-900">
                Course Syllabus
              </h3>

              {syllabusPdf ? (
                <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-red-50 p-3 text-red-600">
                      <FileText size={25} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Course Syllabus PDF
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        View the course learning materials
                      </p>
                    </div>
                  </div>

                  <a
                    href={syllabusPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    View PDF
                    <ExternalLink size={15} />
                  </a>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center">
                  <FileText
                    size={30}
                    className="mx-auto text-slate-400"
                  />

                  <p className="mt-3 text-sm font-medium text-slate-600">
                    No syllabus PDF uploaded
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    You can add one by editing this course.
                  </p>

                  <button
                    type="button"
                    onClick={editCourse}
                    className="mt-4 cursor-pointer text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Upload Syllabus
                  </button>
                </div>
              )}
            </section>

            {/* Bottom actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={backToCourses}
                className="rounded-xl cursor-pointer border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Back to Courses
              </button>

              <button
                type="button"
                onClick={editCourse}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Pencil size={17} />
                Edit Course
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Course Modal */}
      <EditCourseModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        courseId={course?._id}
        onUpdated={handleCourseUpdated}
      />
    </div>
  );
}
