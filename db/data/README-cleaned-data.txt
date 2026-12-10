Cleaned initial seed data
=========================

Transaction data cleared (header-only CSVs):
- Reservations
- StockMovements
- TransferEvents
- TransferItems
- TransferRequests

StockBalances reset to initial stock:
- Engine Oil Filter / Pune / OIL-PUN-001: 500 unrestricted
- Front Brake Pad Set / Pune / BRK-PUN-001: 70 unrestricted, 10 quality
- Aluminium Sheet / Pune / ALU-PUN-001: 500 unrestricted
- Clutch (Hosur) / CLT-HOS-001: 75 unrestricted

The Hosur oil balance was removed because the supplied seed data showed it came from transfer receipts, not an opening-stock receipt.

Master data, movement reasons, plants, storage locations/bins, units of measure, materials, and warehouse user assignments were preserved.

Import/deploy this cleaned data only after backing up your current local database. If you want the UI to start completely fresh, redeploy/reseed the local database using your normal project process.
