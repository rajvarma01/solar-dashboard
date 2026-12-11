// [inverterId, plantName, powerOutputKw, temperatureC, status]
const rows = [
  ['INV-101', 'Sanand Solar Park', 48.5, 62, 'ONLINE'],
  ['INV-102', 'Sanand Solar Park', 51.2, 66, 'ONLINE'],
  ['INV-103', 'Sanand Solar Park', 39.8, 71, 'ONLINE'],
  ['INV-104', 'Sanand Solar Park', 0, 55, 'OFFLINE'],
  ['INV-105', 'Sanand Solar Park', 44.1, 78, 'WARNING'],
  ['INV-106', 'Sanand Solar Park', 47.3, 64, 'ONLINE'],
  ['INV-107', 'Sanand Solar Park', 50.0, 69, 'ONLINE'],
  ['INV-201', 'Charanka Solar Park', 62.4, 60, 'ONLINE'],
  ['INV-202', 'Charanka Solar Park', 58.9, 73, 'ONLINE'],
  ['INV-203', 'Charanka Solar Park', 0, 48, 'OFFLINE'],
  ['INV-204', 'Charanka Solar Park', 55.7, 67, 'ONLINE'],
  ['INV-205', 'Charanka Solar Park', 41.6, 79, 'WARNING'],
  ['INV-206', 'Charanka Solar Park', 60.2, 63, 'ONLINE'],
  ['INV-207', 'Charanka Solar Park', 57.4, 70, 'ONLINE'],
  ['INV-301', 'Dholera Solar Zone', 72.8, 65, 'ONLINE'],
  ['INV-302', 'Dholera Solar Zone', 69.5, 68, 'ONLINE'],
  ['INV-303', 'Dholera Solar Zone', 66.1, 74, 'ONLINE'],
  ['INV-304', 'Dholera Solar Zone', 0, 50, 'OFFLINE'],
  ['INV-305', 'Dholera Solar Zone', 70.3, 61, 'ONLINE'],
  ['INV-306', 'Dholera Solar Zone', 52.9, 77, 'WARNING'],
]

const mockInverters = rows.map(
  ([inverterId, plantName, powerOutputKw, temperatureC, status], i) => ({
    id: `inv-${String(i + 1).padStart(3, '0')}`,
    inverterId,
    plantName,
    powerOutputKw,
    temperatureC,
    status,
    recordedAt: '2026-12-11T10:30:00.000Z',
  })
)

export default mockInverters
