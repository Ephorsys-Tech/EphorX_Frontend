
import AmbassadorActionMenu from "./AmbassadorActionMenu";

export default function AmbassadorTable({
  ambassadors = [],
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="flex-1 min-h-0 overflow-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-212.5 text-left">
        <thead className="sticky top-0 z-10 bg-slate-100">
          <tr className="text-sm font-semibold text-slate-600">
            <th className="px-6 py-4">Full Name</th>
            <th className="px-6 py-4">Email Address</th>
            <th className="px-6 py-4">Phone Number</th>
            <th className="px-6 py-4">College Name</th>
            <th className="px-6 py-4">Qualification</th>
            <th className="px-6 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {ambassadors.length > 0 ? (
            ambassadors.map((ambassador) => (
              <tr
                key={ambassador._id || ambassador.id}
                className="text-sm text-slate-700 hover:bg-slate-50"
              >
                <td className="px-6 py-4 font-medium text-slate-800">
                  {ambassador.fullName || ambassador.name || "—"}
                </td>

                <td className="px-6 py-4">
                  {ambassador.email || "—"}
                </td>

                <td className="px-6 py-4">
                  {ambassador.phoneNumber || ambassador.phone || "—"}
                </td>

                <td className="px-6 py-4">
                  {ambassador.collegeName || ambassador.college || "—"}
                </td>

                <td className="px-6 py-4">
                  {ambassador.qualification || "—"}
                </td>

                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center">
                    <AmbassadorActionMenu
                      onView={() => onView(ambassador)}
                      onEdit={() => onEdit(ambassador)}
                      onDelete={() => onDelete(ambassador)}
                    />
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={6}
                className="px-6 py-10 text-center text-slate-500"
              >
                No ambassadors found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
