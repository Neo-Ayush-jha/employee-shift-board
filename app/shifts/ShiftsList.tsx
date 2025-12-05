export default function ShiftsList({
  shifts,
  isAdmin,
  loading,
  error,
  onDeleteShift,
}: any) {
  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="font-semibold mb-3">Shifts</h3>

      {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : shifts.length === 0 ? (
        <p>No shifts found.</p>
      ) : (
        <table className="w-full border text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="border px-3 py-2">ID</th>
              {isAdmin && (
                <>
                  <th className="border px-3 py-2">Code</th>
                  <th className="border px-3 py-2">Name</th>
                </>
              )}
              <th className="border px-3 py-2">Date</th>
              <th className="border px-3 py-2">Start</th>
              <th className="border px-3 py-2">End</th>
              {isAdmin && <th className="border px-3 py-2">Actions</th>}
            </tr>
          </thead>

          <tbody>
            {shifts.map((s: any) => (
              <tr key={s.id}>
                <td className="border px-3 py-2 text-center">{s.id}</td>
                {isAdmin && (
                  <>
                    <td className="border px-3 py-2 text-center">
                      {s.employee?.employee_code}
                    </td>
                    <td className="border px-3 py-2">{s.employee?.name}</td>
                  </>
                )}
                <td className="border px-3 py-2 text-center">{s.start_time}</td>
                <td className="border px-3 py-2 text-center">{s.end_time}</td>

                {isAdmin && (
                  <td className="border px-3 py-2 text-center">
                    <button
                      onClick={() => onDeleteShift(s.id)}
                      className="px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
