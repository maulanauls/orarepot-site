# Recon — merchant counter and guest menu

Clean-room map of the flows the user asked to rebuild. Sources are the user's own screen recording of a guest order page and the public product category of a cloud point-of-sale dashboard. The logged-in back office was not opened. No source, private API, logo, menu photo, or payment-brand asset was saved.

## Scope

| question | answer |
| --- | --- |
| Platform | Web. Merchant dashboard on desktop, guest menu on a narrow phone layout. |
| Slice | Merchant runs a counter: menu, open bill, tax and service, tables, order status. Guest browses the same menu, picks options, and sends an order. |
| Who it is for | Ora Repot merchants. Kasir is a new sub-business on the existing dashboard, next to OTP and broadcast. |
| This pass | Interface prototype only. Data stays in the browser. No server. |

## Sources

| source | what it gave | url |
| --- | --- | --- |
| User screen recording | Guest flow: categories, item options, cart, tax line, payment choice, pending payment | local file supplied by the user |
| User request | Merchant dashboard to manage the counter and the order menu, continuing the Ora Repot dashboard | chat |
| Public product page | Cloud counter for food outlets exists as a category. Login wall was not crossed. | https://poslite.esb.co.id/dashboard/index |

## Screens

| ID | screen | route | purpose | key parts | states |
| --- | --- | --- | --- | --- | --- |
| S01 | Ringkasan kasir | /dashboard/pos | Today's shape of the outlet: revenue, open orders, payment mix | metric cards, recent list, outlet picker | filled, empty outlet |
| S02 | Ambil pesanan | /dashboard/pos/kasir | Build a bill and send it | category tabs, search, item grid, bill, option dialog | empty bill, item with options, sold out, sent |
| S03 | Pesanan | /dashboard/pos/pesanan | Move an order through the kitchen | status filters, search, detail, next step | each status, empty filter |
| S04 | Menu | /dashboard/pos/menu | Edit what can be sold | grouped list, availability, add dialog, delete | sold out, validation error |
| S05 | Meja | /dashboard/pos/meja | See which tables are busy | table grid, detail | empty, occupied |
| S06 | Outlet | /dashboard/pos/outlet | Name, service, tax | form, reset sample data | invalid percent |
| S12 | Kategori | /dashboard/pos/kategori | Group the menu | add, rename, delete | duplicate name, category still has items |
| S13 | Laporan | /dashboard/pos/laporan | Closed bills and top dishes | range tabs, totals, ranking | empty day |
| S14 | Stok | /dashboard/pos/stok | Portion counts | number per dish, low warning | zero hides the dish |
| S15 | Promo | /dashboard/pos/promo | Notes for the cashier | add, on or off | empty list; discount is not calculated |
| S16 | Cara bayar | /dashboard/pos/pembayaran | Which methods the guest sees | toggles | last method stays on |
| S07 | Menu tamu | /order | Guest browses the active outlet | category tabs, search, cart bar | sold out, empty search |
| S08 | Detail menu | /order/[itemId] | Required choices, qty, note | radios, stepper | missing choice, missing item |
| S09 | Pesanan tamu | /order/keranjang | Review lines, notes, tax | stepper, totals | empty cart |
| S10 | Pembayaran | /order/bayar | Table and payment method | method grid, total | empty cart |
| S11 | Pesanan dibuat | /order/selesai | Receipt after submit | status copy, lines, stored totals | missing id, waiting for payment, accepted |

## Flows

```
F01 Kasir takes an order (4 clicks after the menu is open)
    S02 pick item -> optional choices -> Kirim ke dapur -> S03 shows Masuk
    edge: sold-out item, required choice skipped, empty bill, long item name

F02 Guest orders from the phone menu (6 clicks on the happy path)
    S07 category -> S08 choices + Tambah -> S09 Lanjut -> S10 method + Buat pesanan -> S11
    edge: no choice selected, empty cart, pay at counter vs pay later

F03 Merchant edits the menu
    S04 toggle habis or Tambah menu -> S02 and S07 show the same list
    edge: blank name, zero price, delete

F04 Tax and service
    S06 save percents -> the next bill on S02 and S09 uses them
    edge: percent outside 0–100. Old orders keep the totals they were created with.

F05 Tables
    An open order on S03 marks its table on S05
    edge: Menteng starts with no orders, so every table is empty
```

## Components

Shell already exists (sidebar, header, Poppins, cards, buttons, dialogs, inputs). New parts: outlet picker, status pill, monogram tile, quantity stepper, bill totals, order detail, guest header, cart bar.

## Data model

```
Outlet     id, name, taxPercent, servicePercent, tables[]
           evidence: S01 picker, S05 grid, S06 form
           confidence: high for this prototype

Category   id, name
Item       id, categoryId, name, description, price, available, options[]
OptionGroup id, name, required, choices[{id, name, priceDelta}]
           evidence: S04, S07, S08, user recording of a required choice
           confidence: high

Order      id, code, outletId, table, channel (kasir | menu-tamu),
           status (menunggu-bayar | masuk | dimasak | siap | selesai | batal),
           paymentLabel, lines[], subtotal, service, tax, total, createdAt
           evidence: S03, S11, user recording of a tax line and a pending payment
           confidence: high for the prototype, medium for statuses a real kitchen would add

Cart       per outlet, separate for kasir and tamu
           evidence: S02 and S09 can be open at once
           confidence: high
```

Money is integer rupiah. Tax is calculated on subtotal plus service. Orders store the totals at creation.

## What is not rebuilt

| skip | reason |
| --- | --- |
| Their name, logo, colours, and copy | trade dress and trademarks stay theirs |
| Their menu photos and dish names from the recording | that catalogue is the restaurant's |
| Wallet brand buttons | those marks belong to the payment companies |
| Printers, kitchen screens, offline sync | hardware and realtime, not this prototype |
| Settlement, payouts, and their partner network | their commercial network |
| Logged-in back office that was behind the sign-in wall | not observed, so it is not claimed as a screen map |

## Size

11 screens, 5 flows, 5 entities. Prototype is S. A production counter with printing, offline use, and real payments is M. Hard parts later: two cashiers editing one bill, a payment webhook that arrives twice, and a guest menu that must keep working when the shop's network drops.

Next step that was run for this pass: architecture limited to a browser data layer, then design and build. Backend, automated test suite, parity screenshots, review mining, and deploy were not run because this pass is a view-only prototype on the existing Ora Repot app.
