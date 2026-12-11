import { useDispatch, useSelector } from 'react-redux'
import {
  selectPaginatedInverters,
  toggleInverterStatus,
  setPage,
  WARNING_TEMP,
} from '../features/inverters/inverterSlice'

const badgeColor = {
  ONLINE: 'bg-green-100 text-green-800',
  WARNING: 'bg-yellow-100 text-yellow-800',
  OFFLINE: 'bg-red-100 text-red-800',
}

const cell = 'border border-gray-300 px-3 py-2'

export default function InverterTable() {
  const dispatch = useDispatch()
  const { data, totalRecords, totalPages, currentPage } = useSelector(selectPaginatedInverters)

  return (
    <div className="border border-gray-300 rounded bg-white p-4">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 text-left text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className={cell}>Inverter ID</th>
              <th className={cell}>Plant Name</th>
              <th className={cell}>Power (kW)</th>
              <th className={cell}>Temp (°C)</th>
              <th className={cell}>Status</th>
              <th className={cell}>Last Updated</th>
              <th className={cell}>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && (
              <tr>
                <td className={`${cell} text-center text-gray-500`} colSpan={7}>
                  No inverters match your filters.
                </td>
              </tr>
            )}
            {data.map((inv) => (
              <tr key={inv.id}>
                <td className={cell}>{inv.inverterId}</td>
                <td className={cell}>{inv.plantName}</td>
                <td className={cell}>{inv.powerOutputKw}</td>
                <td className={`${cell} ${inv.temperatureC > WARNING_TEMP ? 'text-red-600 font-semibold' : ''}`}>
                  {inv.temperatureC}
                </td>
                <td className={cell}>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${badgeColor[inv.status]}`}>
                    {inv.status}
                  </span>
                </td>
                <td className={cell}>{new Date(inv.recordedAt).toLocaleTimeString()}</td>
                <td className={cell}>
                  <button
                    onClick={() => dispatch(toggleInverterStatus(inv.id))}
                    className="border border-gray-300 rounded px-2 py-1 hover:bg-gray-100"
                  >
                    {inv.status === 'OFFLINE' ? 'Mark Online' : 'Mark Offline'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-3 text-sm">
        <span className="text-gray-500">{totalRecords} records</span>
        <div className="flex items-center gap-3">
          <button
            disabled={currentPage <= 1}
            onClick={() => dispatch(setPage(currentPage - 1))}
            className="border border-gray-300 rounded px-3 py-1 hover:bg-gray-100 disabled:opacity-50"
          >
            Prev
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button
            disabled={currentPage >= totalPages}
            onClick={() => dispatch(setPage(currentPage + 1))}
            className="border border-gray-300 rounded px-3 py-1 hover:bg-gray-100 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
