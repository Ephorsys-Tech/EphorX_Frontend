import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Trash2,
  X,
  FolderOpen,
  Eye,
  Edit,
} from "lucide-react";

import { categoryApi } from "../api/categoryApi";
import RefreshButton from "../../common/components/RefreshButton";
import Button from "../../common/components/Button";

export default function Category() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [existingImage, setExistingImage] = useState("");
  const [imagePreview, setImagePreview] = useState("");

  // Preview selected image and release temporary URLs.
  useEffect(() => {
    if (!image) {
      setImagePreview(existingImage);
      return;
    }

    const url = URL.createObjectURL(image);
    setImagePreview(url);

    return () => URL.revokeObjectURL(url);
  }, [image, existingImage]);

  // Load categories
  const loadCategories = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await categoryApi.getAll();

      if (result?.success && Array.isArray(result.categories)) {
        setCategories(
          result.categories.map((category) => ({
            ...category,
            id: category.id ?? category._id,
            name: category.name ?? "",
            description: category.description ?? "",
            image: category.image ?? "",
          }))
        );
      } else {
        throw new Error("Invalid category response.");
      }
    } catch (err) {
      setError(err.message || "Failed to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Search categories
  const filteredCategories = useMemo(() => {
    const term = search.trim().toLowerCase();

    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(term) ||
        category.description.toLowerCase().includes(term)
    );
  }, [categories, search]);

  // Open create form
  const openCreateForm = () => {
    setEditingId(null);
    setName("");
    setDescription("");
    setImage(null);
    setExistingImage("");
    setImagePreview("");
    setError("");
    setShowForm(true);
  };

  // Open edit form
  const openEditForm = async (category) => {
    try {
      setError("");

      const id = category.id ?? category._id;

      if (!id) {
        throw new Error("Category ID is missing.");
      }

      const result = await categoryApi.getById(id);

      const item =
        result?.category ??
        result?.data?.category ??
        result?.data ??
        result;

      if (!item || typeof item !== "object") {
        throw new Error("Category details were not returned.");
      }

      setEditingId(item.id ?? item._id ?? id);
      setName(item.name ?? category.name ?? "");
      setDescription(
        item.description ?? category.description ?? ""
      );

      setImage(null);
      setExistingImage(item.image ?? category.image ?? "");
      setShowForm(true);
    } catch (err) {
      setError(err.message || "Failed to load category details.");
    }
  };

  // Close form
  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setName("");
    setDescription("");
    setImage(null);
    setExistingImage("");
    setImagePreview("");
  };

  // Select image
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (
      !allowedTypes.includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      setError("Choose a JPEG, PNG, or WebP image up to 5 MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setImage(file);
  };

  // Submit create/update
  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();

    if (!trimmedName) {
      setError("Category name is required.");
      return;
    }

    const duplicate = categories.some(
      (category) =>
        String(category.id) !== String(editingId) &&
        category.name.trim().toLowerCase() ===
        trimmedName.toLowerCase()
    );

    if (duplicate) {
      setError("A category with this name already exists.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const formData = new FormData();

      formData.append("name", trimmedName);
      formData.append("description", trimmedDescription);

      if (image) {
        formData.append("image", image);
      }

      if (editingId !== null) {
        await categoryApi.update(editingId, formData);
      } else {
        await categoryApi.create(formData);
      }

      closeForm();
      await loadCategories();
    } catch (err) {
      setError(err.message || "Failed to save category.");
    } finally {
      setSaving(false);
    }
  };

  // Delete category
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    setDeletingId(id);
    setError("");

    try {
      await categoryApi.remove(id);
      await loadCategories();
    } catch (err) {
      setError(err.message || "Failed to delete category.");
    } finally {
      setDeletingId(null);
    }
  };

  // View category details
  const handleViewCourses = (category) => {
    const id = category.id ?? category._id;

    if (!id) {
      setError("Category ID is missing.");
      return;
    }

    navigate(`/admin/category-details/${encodeURIComponent(id)}`);
  };

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-slate-50 px-4 sm:px-6 lg:px-8">

      {/* Page Header */}
      <div className="mb-5 flex shrink-0 flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            Categories
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage and organize your course categories.
          </p>
        </div>

        <Button
          text="Create Category"
          icon={Plus}
          onClick={openCreateForm}
        />
      </div>

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="mb-4 flex shrink-0 items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
            className="cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Main Container */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Search and Actions */}
        <div className="flex shrink-0 flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="relative w-full flex-1 sm:max-w-md">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search categories..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-10 text-sm outline-none focus:border-blue-500"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="flex items-center justify-end gap-4">
            <RefreshButton
              onClick={loadCategories}
              loading={loading}
            />

            <div className="rounded-lg bg-indigo-50 px-4 py-3 text-sm text-slate-600">
              Total Categories:{" "}
              <strong className="text-indigo-700">
                {categories.length}
              </strong>
            </div>
          </div>
        </div>

        {/* Category List */}
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
          {loading ? (
            <div className="flex flex-col items-center py-20 text-sm text-slate-500">
              <div className="h-9 w-9 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
              <p className="mt-4">Loading categories...</p>
            </div>
          ) : filteredCategories.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredCategories.map((category) => (
                <article
                  key={category.id}
                  className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  {/* Category Image */}
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      className="mb-4 h-44 w-full rounded-xl object-cover"
                    />
                  ) : (
                    <div className="mb-4 flex h-44 w-full items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                      <FolderOpen size={40} />
                    </div>
                  )}

                  <h2 className="wrap-break-word text-lg font-semibold text-slate-800">
                    {category.name}
                  </h2>

                  <p className="mt-2 min-h-12 flex-1 wrap-break-word text-sm leading-6 text-slate-500">
                    {category.description || "No description added."}
                  </p>

                  {/* Actions */}
                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => handleViewCourses(category)}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border px-2 py-2 text-sm cursor-pointer"
                    >
                      <Eye size={16} />
                      View
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditForm(category)}
                      className="inline-flex items-center justify-center gap-1 rounded-lg cursor-pointer border border-blue-200 bg-blue-50 px-2 py-2 text-sm text-blue-700"
                    >
                      <Edit size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(category.id)}
                      disabled={deletingId !== null}
                      className="inline-flex items-center justify-center gap-1 rounded-lg cursor-pointer border border-red-200 bg-red-50 px-2 py-2 text-sm text-red-600 disabled:opacity-50"
                    >
                      <Trash2 size={15} />
                      {deletingId === category.id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 py-16 text-center">
              <FolderOpen size={40} className="text-slate-400" />

              <h2 className="mt-4 text-lg font-semibold">
                No categories found
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {search
                  ? "Try a different search."
                  : "Create your first category to get started."}
              </p>

              {!search && (
                <button
                  type="button"
                  onClick={openCreateForm}
                  className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-white cursor-pointer"
                >
                  Create Category
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Create / Edit Modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !saving) {
              closeForm();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-modal-title"
            className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2
                  id="category-modal-title"
                  className="text-xl font-bold text-slate-800"
                >
                  {editingId !== null
                    ? "Edit Category"
                    : "Create Category"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {editingId !== null
                    ? "Update the category details below."
                    : "Add a new category to your collection."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div className="mb-5">
                <label
                  htmlFor="category-name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Category Name *
                </label>

                <input
                  id="category-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Surgical Courses"
                  required
                  autoFocus
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Description */}
              <div className="mb-5">
                <label
                  htmlFor="category-description"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Description
                </label>

                <textarea
                  id="category-description"
                  value={description}
                  onChange={(event) =>
                    setDescription(event.target.value)
                  }
                  rows={3}
                  placeholder="Write a short description..."
                  className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Image */}
              <div className="mb-6">
                <label
                  htmlFor="category-image"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Category Image
                </label>

                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Category preview"
                    className="mb-3 h-40 w-full rounded-lg object-cover"
                  />
                )}

                <input
                  id="category-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="w-full rounded-lg border border-slate-200 p-3 text-sm"
                />

                <p className="mt-2 text-xs text-slate-500">
                  JPEG, PNG, or WebP. Maximum size: 5 MB.
                </p>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="rounded-lg border border-slate-200 px-5 py-3 text-sm cursor-pointer font-semibold text-slate-600"
                >
                  Cancel
                </button>

                <Button
                  text={
                    saving
                      ? "Saving..."
                      : editingId !== null
                        ? "Save Changes"
                        : "Create Category"
                  }
                  type="submit"
                  disabled={saving}
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}