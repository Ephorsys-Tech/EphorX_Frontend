
import { useEffect, useState } from "react";
import Modal from "../../ui/Modal.jsx";

const initialForm = {
  fullName: "",
  email: "",
  phoneNumber: "",
  collegeName: "",
  qualification: "",
};

export default function EditAmbassadorModal({
  isOpen,
  onClose,
  ambassador,
  onSave,
  saving = false,
}) {
  const [formData, setFormData] = useState(initialForm);

 
useEffect(() => {
  if (isOpen && ambassador) {
    setFormData({
      fullName: ambassador.name || "",
      email: ambassador.email || "",
      phoneNumber: ambassador.phone || "",
      collegeName: ambassador.collegeName || "",
      qualification: ambassador.qualification || "",
    });
  }
}, [isOpen, ambassador]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 
const handleSubmit = (e) => {
  e.preventDefault();

  const data = {
    name: formData.fullName.trim(),
    email: formData.email.trim(),
    phone: formData.phoneNumber.trim(),
    collegeName: formData.collegeName.trim(),
    qualification: formData.qualification.trim(),
  };

  console.log("Updating candidate:", data);

  onSave(data);
};

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-700";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Ambassador"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className={labelClass}>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter full name"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className={labelClass}>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className={labelClass}>Phone Number</label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter phone number"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className={labelClass}>College Name</label>
          <input
            type="text"
            name="collegeName"
            value={formData.collegeName}
            onChange={handleChange}
            placeholder="Enter college name"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className={labelClass}>Qualification</label>
          <input
            type="text"
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
            placeholder="e.g. B.Tech, B.Sc, M.Tech"
            className={inputClass}
            required
          />
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
