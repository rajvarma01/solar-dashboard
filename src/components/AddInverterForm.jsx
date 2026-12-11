import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addInverter } from '../features/inverters/inverterSlice'

const empty = { inverterId: '', plantName: '', powerOutputKw: '', temperatureC: '', status: 'ONLINE' }
const inputClass = 'border border-gray-300 rounded px-2 py-1 w-full'

export default function AddInverterForm() {
  const dispatch = useDispatch()
  const [form, setForm] = useState(empty)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(
      addInverter({
        ...form,
        inverterId: form.inverterId.trim(),
        plantName: form.plantName.trim(),
        powerOutputKw: Number(form.powerOutputKw),
        temperatureC: Number(form.temperatureC),
      })
    )
    setForm(empty)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-2 md:grid-cols-6 gap-2 items-end border border-gray-300 rounded bg-white p-4"
    >
      <input className={inputClass} name="inverterId" placeholder="Inverter ID" value={form.inverterId} onChange={handleChange} required />
      <input className={inputClass} name="plantName" placeholder="Plant Name" value={form.plantName} onChange={handleChange} required />
      <input className={inputClass} name="powerOutputKw" type="number" min="0" step="0.1" placeholder="Power kW" value={form.powerOutputKw} onChange={handleChange} required />
      <input className={inputClass} name="temperatureC" type="number" placeholder="Temp °C" value={form.temperatureC} onChange={handleChange} required />
      <select className={inputClass} name="status" value={form.status} onChange={handleChange}>
        <option value="ONLINE">ONLINE</option>
        <option value="WARNING">WARNING</option>
        <option value="OFFLINE">OFFLINE</option>
      </select>
      <button type="submit" className="border border-gray-300 rounded px-3 py-1 bg-gray-100 hover:bg-gray-200">
        Add Reading
      </button>
    </form>
  )
}
