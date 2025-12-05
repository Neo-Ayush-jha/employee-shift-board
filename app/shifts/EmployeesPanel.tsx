export default function EmployeesPanel({ employees, selectedEmployeeId, onSelect, onAddClick }: any) {
  return (
    <aside className="bg-white rounded shadow p-4 max-h-[70vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-sm">Employees</h2>
        <button className="text-xs bg-slate-900 px-2 py-1 rounded text-white"
          onClick={onAddClick}>
          + Add
        </button>
      </div>
      <ul className="space-y-1">
        {employees.map((emp: any) => (
          <li key={emp.id}>
            <button
              className={`w-full text-left px-3 py-2 rounded border text-sm
                ${selectedEmployeeId === emp.id
                  ? "bg-slate-900 text-white"
                  : "bg-slate-50 hover:bg-slate-100"}`}
              onClick={() => onSelect(emp.id)}
            >
              {emp.employee_code} - {emp.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
