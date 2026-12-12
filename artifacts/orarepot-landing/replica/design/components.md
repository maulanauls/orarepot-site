# Components

Built on the dashboard primitives already in the app (button, dialog, input, card). Guest calls to action use the existing Ora Repot teal and lime variables.

```
Button (existing)
  variants  primary, outline, ghost, destructive
  sizes     sm, md, lg
  states    default, hover, focus-visible, disabled
  used on   S01–S06

Status pill
  variants  menunggu-bayar, masuk, dimasak, siap, selesai, batal
  used on   S01, S03, S05, S11

Quantity stepper
  states    minus removes the line at 0 on a bill; item page stops at 1
  a11y      buttons have names that include the item
  used on   S02, S08, S09

Bill totals
  rows      subtotal, service percent, restaurant tax, total
  note      tax is calculated after service
  used on   S02, S09

Option dialog / item choices
  states    required group empty shows an error and does not add
  a11y      fieldset, legend, radio
  used on   S02, S08

Guest cart bar
  states    hidden when the guest cart is empty
  tokens    highlight background, on-highlight text
  used on   S07
```

Contrast is checked with replica-design/contrast.py against replica/design/tokens.json.
