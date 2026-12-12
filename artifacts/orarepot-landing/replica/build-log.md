# Build log

Prototype only. No git commit: the request was to build the view, not to commit it.

| screen | state | notes |
| --- | --- | --- |
| S01 Ringkasan | done | Empty when Menteng is selected. |
| S02 Ambil pesanan | done | Options dialog, sold out, empty bill, kitchen or paid. |
| S03 Pesanan | done | Filters, search, next status, cancel, payment label. |
| S04 Menu | done | Add, availability, two-step delete. New items have at most one choice group. |
| S05 Meja | done | Open orders only. Empty tables are not buttons. |
| S06 Outlet | done | Validation and sample reset. |
| S07–S11 Guest | done | Phone column, shared storage with the counter. |

Not done on purpose: staff permissions, printers, settlement, offline mode, inventory purchasing.

Harder than it looked: the guest receipt must keep the tax from the moment the order was created, while the live bill uses the outlet's current percents.
