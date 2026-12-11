# IntelliSolar Dashboard

React 19 + Vite + Redux Toolkit + Tailwind CSS (v4).

## Run
    npm install
    npm run dev      # http://localhost:5173
    npm run build    # production build

## Structure
- `src/features/inverters/inverterSlice.js` - state, reducers, memoized selectors, business rules
- `src/services/mockWebSocket.js` - MockTelemetrySocket (connect / disconnect / onMessage), 3s telemetry
- `src/App.jsx` - socket lifecycle in one useEffect with cleanup (no duplicate intervals)
- `src/hooks/useDebounce.js` - 400ms debounce for search
- `src/components/` - Header, SummaryCards, AddInverterForm, FilterBar, InverterTable

Swapping to a real Socket.io backend: replace `MockTelemetrySocket` in App.jsx with a socket client
exposing the same `onMessage / connect / disconnect`; the UI and Redux code stay unchanged.
