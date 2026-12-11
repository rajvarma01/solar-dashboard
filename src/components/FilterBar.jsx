import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setStatusFilter, setSearchFilter } from '../features/inverters/inverterSlice'
import useDebounce from '../hooks/useDebounce'

export default function FilterBar() {
  const dispatch = useDispatch()
  const status = useSelector((s) => s.inverters.filters.status)
  const [text, setText] = useState('') // local state = instant typing
  const debouncedText = useDebounce(text, 400) // delayed value goes to Redux

  useEffect(() => {
    dispatch(setSearchFilter(debouncedText))
  }, [debouncedText, dispatch])

  return (
    <div className="flex flex-col sm:flex-row gap-2 border border-gray-300 rounded bg-white p-4">
      <select
        className="border border-gray-300 rounded px-2 py-1"
        value={status}
        onChange={(e) => dispatch(setStatusFilter(e.target.value))}
      >
        <option value="ALL">ALL</option>
        <option value="ONLINE">ONLINE</option>
        <option value="WARNING">WARNING</option>
        <option value="OFFLINE">OFFLINE</option>
      </select>
      <input
        type="text"
        className="border border-gray-300 rounded px-2 py-1 flex-1"
        placeholder="Search by inverter ID or plant name"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  )
}
