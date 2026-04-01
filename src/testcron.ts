import cron from "node-cron";
import * as dotenv from "dotenv";
dotenv.config();
import client from "./modules/line";
import prisma from "./modules/db";
const remind = async () => {
  const open_bill = {};
  const bills = await prisma.bill.findMany();
  for (let bill of bills) {
    if (bill.status == "open") {
      if (open_bill[bill.group_id] == undefined) {
        open_bill[bill.group_id] = [];
      }
      open_bill[bill.group_id].push(bill);
    }
  }
  for (let group in open_bill) {
    console.log(group);
    let bills_to_remind = open_bill[group].reduce((accumulator, bill) => {
      return accumulator + bill.name + "\n";
    }, "");
    //   bills_to_remind -> array of bill name
    // open_bill[group] //-> array of bill
    if (bills_to_remind) {
      client.pushMessage(group, {
        type: "flex",
        altText: "remind",
        contents: {
          type: "bubble",
          body: {
            type: "box",
            layout: "vertical",
            spacing: "sm",
            contents: [
              {
                type: "text",
                text: "อย่าลืมจ่ายด้วยนะ",
                wrap: true,
                weight: "bold",
                gravity: "center",
                size: "xl",
              },
              {
                type: "box",
                layout: "vertical",
                margin: "none",
                spacing: "sm",
                contents: [
                  {
                    type: "box",
                    layout: "vertical",
                    spacing: "none",
                    contents: [
                      {
                        type: "text",
                        text: "บิลค้างจ่าย",
                        wrap: false,
                        size: "md",
                        color: "#666666",
                        margin: "none",
                      },
                    ],
                  },
                  {
                    type: "box",
                    layout: "vertical",
                    contents: [
                      {
                        type: "text",
                        text: bills_to_remind,
                        wrap: true,
                      },
                    ],
                    margin: "md",
                  },
                ],
              },
              {
                type: "box",
                layout: "vertical",
                contents: [
                  {
                    type: "separator",
                    color: "#9F8170",
                    margin: "md",
                  },
                  {
                    type: "button",
                    action: {
                      type: "uri",
                      label: "จ่ายเงิน",
                      uri: "http://linecorp.com/",
                    },
                    color: "#f2bdcd",
                    style: "primary",
                    margin: "sm",
                  },
                ],
              },
            ],
          },
        },
      });
    }
  }
};