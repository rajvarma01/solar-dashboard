import { useDispatch, useSelector } from 'react-redux'
import { toggleLiveStream } from '../features/inverters/inverterSlice'

export default function Header() {
  const dispatch = useDispatch()
  const { isLive, wsStatus } = useSelector((s) => s.inverters)
  const connected = wsStatus === 'CONNECTED'

  return (
    <header className="flex items-center justify-between border border-gray-300 rounded bg-white p-4">
      <h1 className="text-xl font-bold">IntelliSolar Dashboard</h1>
      <div className="flex items-center gap-4">
        <span className={connected ? 'text-green-600 font-medium' : 'text-gray-500 font-medium'}>
          {connected ? 'WS: Connected' : 'WS: Paused'}
        </span>
        <button
          onClick={() => dispatch(toggleLiveStream())}
          className="border border-gray-300 rounded px-3 py-1 hover:bg-gray-100"
        >
          Live: {isLive ? 'ON' : 'OFF'}
        </button>
      </div>
    </header>
  )
}
