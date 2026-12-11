import { useSelector } from 'react-redux'
import { selectSummaryMetrics } from '../features/inverters/inverterSlice'

function Card({ label, value }) {
  return (
    <div className="border border-gray-300 rounded bg-white p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  )
}

export default function SummaryCards() {
  const { totalOnlinePowerKw, online, warning, offline } = useSelector(selectSummaryMetrics)

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card label="Total Online Power (kW)" value={totalOnlinePowerKw.toFixed(1)} />
      <Card label="Online" value={online} />
      <Card label="Warning" value={warning} />
      <Card label="Offline" value={offline} />
    </div>
  )
}
