export default function ShiftsPanel({ isAdmin, shifts, setDateFilter, selectedEmployeeId, loadShifts, error }: any) {
  return (
    <section className="bg-white rounded shadow p-4">
      <h2 className="font-semibold text-base mb-3">
        {isAdmin ? "Employee Shifts" : "Your Shifts"}
      </h2>

      <div className="flex gap-3 mb-4">
        <input type="date" className="border px-2 py-1 rounded"
          onChange={(e) => setDateFilter(e.target.value)} />
        <button onClick={loadShifts}
          className="px-3 py-1 bg-slate-900 text-white rounded">
          Reload
        </button>
      </div>

      {error && <p className="text-red-600 mb-2 text-xs">{error}</p>}

      <table className="w-full border text-sm">
        <thead className="bg-slate-100">
          <tr>
            {isAdmin && (
              <>
                <th className="border px-3 py-2">Code</th>
                <th className="border px-3 py-2">Name</th>
              </>
            )}
            <th className="border px-3 py-2">Date</th>
            <th className="border px-3 py-2">Start</th>
            <th className="border px-3 py-2">End</th>
          </tr>
        </thead>
        <tbody>
          {shifts.map((sh: any) => (
            <tr key={sh.id}>
              {isAdmin && (
                <>
                  <td className="border px-3 py-2">{sh.employee?.employee_code}</td>
                  <td className="border px-3 py-2">{sh.employee?.name}</td>
                </>
              )}
              <td className="border px-3 py-2">{sh.date}</td>
              <td className="border px-3 py-2">{sh.start_time}</td>
              <td className="border px-3 py-2">{sh.end_time}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </section>
  );
}
