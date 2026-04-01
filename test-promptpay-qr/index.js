const generatePayload = require("promptpay-qr");
const qrcode = require("qrcode");
const fs = require("fs");

const mobileNumber = "0863991551";
const IDCardNumber = "0-0000-00000-00-0";
const amount = 0; //if amount > 0 the amount can't be change
const payload = generatePayload(mobileNumber, { amount }); //First parameter : mobileNumber || IDCardNumber
console.log(payload);

qrcode.toFile("./qr.png", payload, function (err) {});
// Convert to SVG QR Code
const options = { type: "svg", color: { dark: "#000", light: "#fff" } };
qrcode.toDataURL(payload, function (err, url) {
  console.log(url);
});

qrcode.to
// qrcode.toDataURL("I am a pony!", function (err, url) {
//   console.log(url);
// });
// qrcode.toString("I am a pony!", function (err, url) {
//   console.log(url);
// });

qrcode.toString(payload, options, (err, svg) => {
  if (err) return console.log(err);
  fs.writeFileSync("./qr.svg", svg);
  // console.log(svg)
});
