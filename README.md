# IMEI Checker — Validate IMEI & Check Digit (Luhn)

Free browser tool to **validate a 15-digit IMEI** with the Luhn algorithm, **calculate the correct check digit** from 14 digits, and split the number into TAC + serial. Runs 100% locally — no IMEI is ever sent to a server.

> فاحص IMEI مجاني: التحقق من رقم IMEI وحساب رقم التحقق محلياً في المتصفح، بدون إرسال أي بيانات.

**Live demo:** https://hashsl3.github.io/imei-luhn-checker/

**Full IMEI reports & GSM services:** [AbdoServer](https://abdoserver.com/?utm_source=github&utm_medium=referral&utm_campaign=imei-checker)

## What it does

- Validates the Luhn check digit of a 15-digit IMEI
- Calculates the missing check digit from the first 14 digits
- Shows the corrected number when the check digit is wrong (one mistyped digit)
- Splits TAC (first 8 digits) and serial part (next 6 digits)
- Hard-stops input at 15 digits, with a live counter

## What it does not do

A valid check digit only proves the number is typed correctly. It does **not** check blacklist status, carrier lock, iCloud/FMI, warranty or model. Those need a database check service.

## Use it offline

Download this repository and open `index.html` in any browser. No build step, no dependencies.

## Logic

`imei.js` is a small dependency-free module, also usable from Node:

```js
const { analyse } = require("./imei.js");
analyse("490154203237518");
// { ok: true, complete: true, tac: "49015420", serial: "323751", checkDigit: "8", ... }
```

## Related free tools by AbdoServer

- [Android ADB & Fastboot commands cheat sheet for technicians](https://github.com/hashsl3/android-adb-fastboot-commands)
- [iPhone model identifier by A-number](https://hashsl3.github.io/iphone-model-identifier/)

## License

MIT — free to use and share with attribution.
