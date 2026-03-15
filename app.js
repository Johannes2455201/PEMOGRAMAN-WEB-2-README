const inquirer = require("inquirer");
const qr = require("qr-image");
const fs = require("fs");


inquirer
  .prompt([
    {
      type: "input",
      name: "teks",
      message: "Masukkan teks atau link untuk dijadikan QR Code:",
    },
  ])
  .then((jawaban) => {
    const teksInput = jawaban.teks;


    const qr_svg = qr.image(teksInput, { type: "png" });

  
    qr_svg.pipe(fs.createWriteStream("qr-code.png"));

    console.log("QR Code berhasil dibuat!");
  })
  .catch((error) => {
    console.log(error);
  });