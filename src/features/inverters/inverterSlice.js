import { createSlice, createSelector, nanoid } from '@reduxjs/toolkit'
import mockInverters from './mockData'

export const WARNING_TEMP = 75

// Business rule: ONLINE + temp > 75 -> WARNING
const applyWarningRule = (inv) => {
  if (inv.status === 'ONLINE' && inv.temperatureC > WARNING_TEMP) {
    inv.status = 'WARNING'
  }
}

const initialState = {
  items: mockInverters,
  filters: { status: 'ALL', search: '' },
  pagination: { currentPage: 1, pageSize: 8 },
  isLive: true,
  wsStatus: 'DISCONNECTED', // "CONNECTED" | "DISCONNECTED"
}

const inverterSlice = createSlice({
  name: 'inverters',
  initialState,
  reducers: {
    addInverter: {
      // prepare() keeps the reducer pure: random id + timestamp are created here
      prepare: (form) => ({
        payload: {
          id: `inv-${nanoid(6)}`,
          ...form,
          recordedAt: new Date().toISOString(),
        },
      }),
      reducer(state, action) {
        const inv = action.payload
        applyWarningRule(inv)
        if (inv.status === 'OFFLINE') inv.powerOutputKw = 0
        state.items.unshift(inv)
      },
    },

    toggleInverterStatus(state, action) {
      const inv = state.items.find((i) => i.id === action.payload)
      if (!inv) return
      if (inv.status === 'OFFLINE') {
        inv.status = 'ONLINE'
        applyWarningRule(inv) // coming back hot -> WARNING
      } else {
        inv.status = 'OFFLINE'
        inv.powerOutputKw = 0 // Offline power rule
      }
      inv.recordedAt = new Date().toISOString()
    },

    // packet: { id, powerOutputKw, temperatureC, recordedAt }
    receiveTelemetryPacket(state, action) {
      const { id, powerOutputKw, temperatureC, recordedAt } = action.payload
      const inv = state.items.find((i) => i.id === id)
      if (!inv || inv.status === 'OFFLINE') return
      inv.powerOutputKw = powerOutputKw
      inv.temperatureC = temperatureC
      inv.recordedAt = recordedAt
      applyWarningRule(inv)
    },

    setStatusFilter(state, action) {
      state.filters.status = action.payload
      state.pagination.currentPage = 1
    },
    setSearchFilter(state, action) {
      state.filters.search = action.payload
      state.pagination.currentPage = 1
    },
    setPage(state, action) {
      state.pagination.currentPage = action.payload
    },
    toggleLiveStream(state) {
      state.isLive = !state.isLive
    },
    setWsStatus(state, action) {
      state.wsStatus = action.payload
    },
  },
})

export const {
  addInverter,
  toggleInverterStatus,
  receiveTelemetryPacket,
  setStatusFilter,
  setSearchFilter,
  setPage,
  toggleLiveStream,
  setWsStatus,
} = inverterSlice.actions

export default inverterSlice.reducer

// ---------- Selectors ----------
const selectItems = (state) => state.inverters.items
const selectFilters = (state) => state.inverters.filters
const selectPagination = (state) => state.inverters.pagination

export const selectSummaryMetrics = createSelector([selectItems], (items) => {
  const summary = { totalOnlinePowerKw: 0, online: 0, warning: 0, offline: 0 }
  for (const inv of items) {
    if (inv.status === 'ONLINE') {
      summary.online++
      summary.totalOnlinePowerKw += inv.powerOutputKw
    } else if (inv.status === 'WARNING') {
      summary.warning++
    } else {
      summary.offline++
    }
  }
  return summary
})

export const selectFilteredInverters = createSelector(
  [selectItems, selectFilters],
  (items, { status, search }) => {
    const term = search.trim().toLowerCase()
    return items.filter((inv) => {
      const statusOk = status === 'ALL' || inv.status === status
      const searchOk =
        !term ||
        inv.inverterId.toLowerCase().includes(term) ||
        inv.plantName.toLowerCase().includes(term)
      return statusOk && searchOk
    })
  }
)

export const selectPaginatedInverters = createSelector(
  [selectFilteredInverters, selectPagination],
  (filtered, { currentPage, pageSize }) => {
    const totalRecords = filtered.length
    const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize))
    const page = Math.min(currentPage, totalPages) // guard against stale page
    const start = (page - 1) * pageSize
    return {
      data: filtered.slice(start, start + pageSize),
      totalRecords,
      totalPages,
      currentPage: page,
    }
  }
)
