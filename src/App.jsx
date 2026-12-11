import { useEffect } from 'react'
import { useDispatch, useSelector, useStore } from 'react-redux'
import { MockTelemetrySocket } from './services/mockWebSocket'
import { receiveTelemetryPacket, setWsStatus } from './features/inverters/inverterSlice'
import Header from './components/Header'
import SummaryCards from './components/SummaryCards'
import AddInverterForm from './components/AddInverterForm'
import FilterBar from './components/FilterBar'
import InverterTable from './components/InverterTable'

export default function App() {
  const dispatch = useDispatch()
  const store = useStore()
  const isLive = useSelector((s) => s.inverters.isLive)

  useEffect(() => {
    if (!isLive) {
      dispatch(setWsStatus('DISCONNECTED'))
      return
    }

    const socket = new MockTelemetrySocket(() => store.getState().inverters.items)
    socket.onMessage((packet) => dispatch(receiveTelemetryPacket(packet)))
    socket.connect()
    dispatch(setWsStatus('CONNECTED'))

    // Cleanup runs on Live OFF and on unmount -> no leaked intervals
    return () => socket.disconnect()
  }, [isLive, dispatch, store])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-4 space-y-4">
        <Header />
        <SummaryCards />
        <AddInverterForm />
        <FilterBar />
        <InverterTable />
      </div>
    </div>
  )
}
