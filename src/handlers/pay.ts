import { group } from "console";
import prisma from "../modules/db";
import client from "../modules/line";

export const demand = async (replyToken, groupId) => {
  const bills = await prisma.bill.findMany({
    where: {
      group: {
        id: groupId,
      },
      status: "open",
    },
    include: {
      debts: {
        where: {
          NOT: {
            status: "paid",
          },
        },
        select: {
          user_id: true,
          amount: true,
          status: true,
        },
      },
    },
  });

  const findUserNameById = async (userId) => {
    const user = await prisma.user.findFirst({
      where: {
        user_id: userId,
      },
      select: {
        display_name: true,
      },
    });

    return user;
  };

  const content = [];

  for (const bill of bills) {
    const debtsContents = [];
    for (const debt of bill.debts) {
      const user = await findUserNameById(debt.user_id);
      const amount = debt.amount.toFixed(2).toString();
      debtsContents.push({
        type: "box",
        layout: "horizontal",
        contents: debt.status =="open"? [
          {
            type: "text",
            text: "@" + user.display_name,
            color: "#D22B2B",
            
          },
          {
            type: "text",
            text: amount,
            color: "#D22B2B",
            align: "end",
          },
        ]: [
          {
            type: "text",
            text: "@" + user.display_name,
            color: "#D22B2B",
            decoration: "line-through",
          },
          {
            type: "text",
            text: amount,
            color: "#D22B2B",
            align: "end",
            decoration: "line-through",
          },
        ],
      });
    }

    content.push({
      type: "box",
      layout: "vertical",
      contents: [
        {
          type: "text",
          text: bill.name,
        },
        ...debtsContents,
        {
          type: "separator",
          color: "#9F8170",
          margin: "md",
        },
      ],
      margin: "md",
    });
  }

  return client.replyMessage(replyToken, {
    type: "flex",
    altText: "demand flex",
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
                    text: "มีบิลค้างจ่ายอยู่",
                    wrap: false,
                    size: "md",
                    color: "#666666",
                    margin: "none",
                  },
                ],
              },
            ],
          },
          //starts here

          ...content,
          //ends
          {
            type: "box",
            layout: "vertical",
            contents: [
              {
                type: "button",
                action: {
                  type: "uri",
                  label: "ดูบิล",
                  uri:
                    "https://liff.line.me/1657560711-7MgLg4Ld?summary&groupId=" +
                    groupId,
                },
                color: "#ff82a7",
                style: "primary",
                margin: "sm",
              },
            ],
          },
        ],
      },
    },
  });
};
