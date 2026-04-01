import fs from "fs";
import prisma from "../modules/db";
import generatePayload from "promptpay-qr";
import QRCode from "qrcode";
import containerClient from "../modules/azureblob";

export const getGroupBills = async (req, res) => {
  const group_id = req.params.group_id;

  const bills = await prisma.bill.findMany({
    where: {
      group: {
        id: group_id,
      },
    },
    include: {
      debts: {
        select: { user_id: true, amount: true, status: true, slip: true },
      },
      items: { select: { name: true, price: true, users: true } },
      payment: {
        select: {
          qr_code: true,
          bank_info: true,
          account_name: true,
          account_number: true,
        },
      },
      group: true,
      monthly: true,
    },
  });

  res.json({ data: bills });
  res.status(200);
};

export const getBill = async (req, res) => {
  const group_id = req.params.group_id;
  const bill_id = parseInt(req.params.bill_id);

  const bill = await prisma.bill.findFirst({
    where: {
      id: bill_id,
      group: {
        id: group_id,
      },
    },
    include: {
      debts: {
        select: { user_id: true, amount: true, status: true, slip: true },
      },
      items: { select: { name: true, price: true, users: true } },
      payment: {
        select: {
          qr_code: true,
          bank_info: true,
          account_name: true,
          account_number: true,
        },
      },
      group: true,
      monthly: true,
    },
  });

  if (bill) {
    res.json({ data: bill });
    res.status(200);
    return;
  }
  res.json("no bill found");
  res.status(404);
};

// request.body.data = {
//     "group_id": "C1fe81d2a7d101b2578259505bd232573",
//     "name":"bill",
//     "total": 100,
//     "status": "open",
//     "owner_id": "U677d217ed6b63f0498e43fc63b2ed898",
//     "payment":{
//       // "qr_code": qr_photo_id, no need, will generate if it's promptpay
//       "bank_info":"bank",
//       "account_name": "first last",
//       "account_number": "1234567890"
//     },
//     "debts":[
//       {
//         "user_id": "U677d217ed6b63f0498e43fc63b2ed898",
//         "amount": 50.00,
//         "status": "open"
//       },
//       {
//         "user_id": "U9016c40faeef528b45f43a259f223bde",
//         "amount": 50.00,
//         "status": "open"
//       }
//     ],
//     "items":[
//       {
//         "name": "water",
//         "price": 50,
//         "users":["U677d217ed6b63f0498e43fc63b2ed898","U9016c40faeef528b45f43a259f223bde"]
//       },
//       {
//         "name": "snack",
//         "price": 50,
//         "users":["U677d217ed6b63f0498e43fc63b2ed898","U9016c40faeef528b45f43a259f223bde"]
//       }
//     ]
// }
export const createBill = async (req, res) => {
  const group_id = req.params.group_id;
  let qr_photo_id = "";

  //not sure implementation of monthly bill is at after createBill(this) function
  // if(req.body.monthly){}
  //--------------------------------

  //generate promptpay qr if payment is promptpay
  if (req.body.payment.bank_info == "PromptPay") {
    const qr_payload = generatePayload(req.body.payment.account_number, {});
    const filePath = "./" + req.body.payment.account_number + ".png";
    const filename = req.body.payment.account_number + ".png";
    qr_photo_id =
      "https://meekor.blob.core.windows.net/promptpay-qr/" + filename;
    console.log("URL: " + qr_photo_id);
    let options: QRCode.QRCodeToDataURLOptions = {
      errorCorrectionLevel: "H",
      type: "image/png",
      margin: 1,
      scale: 10,
    };
    try {
      QRCode.toDataURL(qr_payload, options, async (error, url) => {
        if (error) {
          console.error(error);
          return;
        }
        // Get the base64 data from the URL
        const base64Data = url.replace(/^data:image\/png;base64,/, "");
        // Create a buffer from the base64 data
        const buffer = Buffer.from(base64Data, "base64");
        // //Upload file to azure blob
        const blockBlobClient = containerClient.getBlockBlobClient(filename);
        // Upload the buffer to Azure Blob Storage
        await blockBlobClient.upload(buffer, buffer.length);
        console.log("Finish Upload!");
      });

      // // Read the picture file content into a buffer
      // QRCode.toFile(filePath, qr_payload, function (err) {
      //   console.log(err);
      // });
      // const fileContent = fs.readFileSync(filePath);

      //----------------------------
      //upload qr code and get url
      //----------------------------

      // blockBlobClient.uploadFile(filename)
      //   .then((res) => {
      //     console.log("Success upload file to azure blob", res);
      //     //after upload success, delete the file
      //     // fs.unlink(filePath, (err) => {
      //     //   if (err) {
      //     //     console.error(err);
      //     //   }
      //     //   console.log(`path ${filePath} was deleted`);
      //     // })
      //   })
      //   .catch((err) => {
      //     console.error(err);
      //   });
      //----------------------------
    } catch (err) {
      console.error(err);
    }
  }

  try {
    console.log("In create to prisma", qr_photo_id);
    const bill = await prisma.bill.create({
      data: {
        group: {
          connect: {
            id: group_id,
          },
        },
        name: req.body.name,
        total: req.body.total,
        status: req.body.status,
        owner_id: req.body.owner_id,
        monthly: req.body.monthly != null ? req.body.monthly : undefined,
        payment: {
          create: {
            qr_code: qr_photo_id,
            bank_info: req.body.payment.bank_info,
            account_name: req.body.payment.account_name,
            account_number: req.body.payment.account_number,
          },
        },
        debts: {
          createMany: {
            data: req.body.debts,
          },
        },
        items: {
          createMany: {
            data: req.body.items,
          },
        },
      },
      include: {
        debts: true,
        items: true,
        payment: true,
        group: true,
        monthly: true,
      },
    });
    res.json({ bill, qr_photo_id });
    res.status(201);
  } catch (error) {
    console.error(error);
    res.json("create bill failed, body data is not correct");
    res.status(404);
  }
};

// if(req.body.monthly){
//     const bill = await prisma.bill.create({
//         data: {
//             group:{
//                 connect:{
//                     id: group_id
//                 }
//             },
//             name: req.body.name,
//             total: req.body.total,
//             status: req.body.status,
//             owner_id: req.body.owner_id,
//             monthly: {
//                 create: {
//                     start_date: req.body.start_date,
//                     round: req.body.round,
//                 }
//             },
//             payment: {
//             create:{
//                 qr_code: req.body.payment.qr_code,
//                 bank_info: req.body.payment.bank_info,
//                 account_name: req.body.payment.account_name,
//                 account_number: req.body.payment.account_number
//             }
//             },
//             debts: {
//                 createMany:{
//                     data: req.body.debts
//                 }
//             },
//             items: {
//                 createMany:{
//                     data: req.body.items
//                 }
//             }
//         },
//         include:{
//             debts: true,
//             items: true,
//             payment: true,
//             group: true,
//             monthly: true
//         }
//     })
// }
// else{
// }

export const updateBill = async (req, res) => {
  const bill_id = parseInt(req.params.bill_id);
  console.log(req.body);
  const bill = await prisma.bill.update({
    where: {
      id: bill_id,
    },
    data: {
      name: req.body.name,
      total: req.body.total,
      status: req.body.status,
      owner_id: req.body.owner_id,
      payment: {
        update: {
          qr_code: req.body.payment.qr_code,
          bank_info: req.body.payment.bank_info,
          account_name: req.body.payment.account_name,
          account_number: req.body.payment.account_number,
        },
      },
      debts: {
        deleteMany: {},
        createMany: {
          data: req.body.debts,
        },
      },
      items: {
        deleteMany: {},
        createMany: {
          data: req.body.items,
        },
      },
    },
    include: {
      debts: true,
      items: true,
      payment: true,
      group: true,
    },
  });
  res.json(bill);
  res.status(200);
};

export const deleteBill = async (req, res) => {
  try {
    const bill_id = req.params.bill_id;
    const bill = await prisma.bill.delete({
      where: {
        id: parseInt(bill_id),
      },
    });
    res.json(bill);
    res.status(200);
  } catch (err) {
    console.error(err);
    res.status(400);
  }
};
