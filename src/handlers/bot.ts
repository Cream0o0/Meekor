import client from "../modules/line";
import { createGroupToDB } from "./group";

import { addMemberToGroup } from "./group";
import { demand } from "./pay";

export const eventHandler = (event) => {
  //Handle event that not come from group or room
  if (event.source.type !== "group") {
    return client.replyMessage(event.replyToken, {
      type: "text",
      text: "This is a group only bot",
    });
  }

  if (event.type === "join") {
    const groupId = event.source.groupId;
    // const users = []; // ...get from api...

    // TODO: add group to database
    createGroupToDB(groupId);
    // .then((res) => {
    //   console.log(res);
    // })
    // .catch((err) => {
    //   console.log(err);
    // });

    // use reply API
    return client.replyMessage(event.replyToken, {
      type: "flex",
      altText: "join",
      contents: {
        type: "bubble",
        hero: {
          type: "image",
          url: "https://i.ibb.co/bzQc9HH/A-cute-pink-bea-0.png",
          size: "full",
          aspectRatio: "20:13",
          aspectMode: "cover",
          action: {
            type: "uri",
            label: "Action",
            uri: "https://linecorp.com/",
          },
        },
        body: {
          type: "box",
          layout: "vertical",
          spacing: "md",
          contents: [
            {
              type: "text",
              text: "หมีขอมาแว้วว!",
              weight: "bold",
              size: "lg",
              color: "#434242FF",
              gravity: "center",
              wrap: true,
            },
            {
              type: "box",
              layout: "vertical",
              contents: [
                {
                  type: "text",
                  text: 'เพื่อเริ่มใช้งานหมีขอ \n1. เพิ่มหมีขอเป็นเพื่อน\n2. สมัครสมาชิก\n3. พิมพ์"หมีขอ"เพื่อเรียกใช้งาน ',
                  size: "md",
                  color: "#656565FF",
                  wrap: true,
                },
              ],
            },
          ],
        },
        footer: {
          type: "box",
          layout: "horizontal",
          flex: 1,
          contents: [
            {
              type: "box",
              layout: "vertical",
              spacing: "md",
              contents: [
                {
                  type: "button",
                  action: {
                    type: "uri",
                    label: "เป็นเพื่อนกับหมีขอ",
                    uri: "https://lin.ee/Mo3twQO",
                  },
                  color: "#FF82A7FF",
                  style: "primary",
                  gravity: "top",
                },
                {
                  type: "button",
                  action: {
                    type: "message",
                    label: "สมัครสมาชิก",
                    text: "#สมัครสมาชิก",
                  },
                  color: "#946656",
                  style: "primary",
                  gravity: "center",
                },
              ],
            },
          ],
        },
      },
    });
  }

  if (event.type === "memberJoined") {
    // TODO: add new member to the database

    // client.getProfile(event.joined.members[0].userId).then((profile) => {
    //   console.log("getProfile: " + profile.displayName);
    // });
    // client
    //   .getGroupMemberProfile(
    //     event.source.groupId,
    //     event.joined.members[0].userId
    //   )
    //   .then((profile) => {
    //     console.log("getGroupMemberProfile: " + profile.displayName);
    //   });
    // ${JSON.stringify(event.joined.members[0])}
    return client.replyMessage(event.replyToken, {
      type: "flex",
      altText: "join",
      contents: {
        type: "bubble",
        body: {
          type: "box",
          layout: "vertical",
          spacing: "md",
          contents: [
            {
              type: "box",
              layout: "vertical",
              contents: [
                {
                  type: "text",
                  text: 'เพื่อเริ่มใช้งานหมีขอ \n1. เพิ่มหมีขอเป็นเพื่อน\n2. สมัครสมาชิก\n3. พิมพ์ "หมีขอ" เพื่อเรียกใช้งาน',
                  weight: "bold",
                  size: "md",
                  color: "#434242FF",
                  gravity: "center",
                  wrap: true,
                },
              ],
            },
          ],
        },
        footer: {
          type: "box",
          layout: "horizontal",
          contents: [
            {
              type: "box",
              layout: "vertical",
              spacing: "md",
              contents: [
                {
                  type: "button",
                  action: {
                    type: "uri",
                    label: "เป็นเพื่อนกับหมีขอ",
                    uri: "https://lin.ee/Mo3twQO",
                  },
                  color: "#FF82A7FF",
                  style: "primary",
                  gravity: "top",
                  height: "sm",
                },
                {
                  type: "button",
                  action: {
                    type: "message",
                    label: "สมัครสมาชิก",
                    text: "#สมัครสมาชิก",
                  },
                  color: "#946656",
                  style: "primary",
                  gravity: "center",
                  height: "sm",
                },
              ],
            },
          ],
        },
      },
    });
  }

  // if(event.type === 'memberLeft'){
  //     //TODO: remove member from the database

  //     //event.left.members[0].userId
  // }

  if (event.type === "postback") {
    //do something with event.postback.data

    return client.replyMessage(event.replyToken, {
      type: "text",
      text: event.postback.data,
    });
  }

  if (event.type === "leave") {
    //TODO: remove group from db

    return Promise.resolve(null);
  }

  //----------------------------Handle message command from user--------------------
  if (event.type === "message" && event.message.type === "text") {
    //TODO Handle message according to our usecase commanmd
    if (event.message.text == "#สร้างบิล") {
      return client.replyMessage(event.replyToken, {
        type: "flex",
        altText: "make bill flex",
        contents: {
          type: "bubble",
          body: {
            type: "box",
            layout: "vertical",
            spacing: "md",
            contents: [
              {
                type: "text",
                text: "#สร้างบิล",
                wrap: true,
                weight: "bold",
                gravity: "center",
                size: "lg",
              },
              {
                type: "box",
                layout: "vertical",
                margin: "lg",
                spacing: "sm",
                contents: [
                  {
                    type: "box",
                    layout: "baseline",
                    spacing: "sm",
                    contents: [
                      {
                        type: "text",
                        text: "หมีขอมาช่วยสร้างบิลแล้วคร้าบ",
                        wrap: true,
                        size: "md",
                        color: "#666666",
                      },
                    ],
                  },
                ],
              },
              {
                type: "box",
                layout: "vertical",
                contents: [
                  {
                    type: "button",
                    action: {
                      type: "uri",
                      label: "ใส่รายการก่อน",
                      uri: `https://liff.line.me/1657560711-7MgLg4Ld?create&groupId=${event.source.groupId}`,
                    },
                    color: "#9e7566",
                    style: "primary",
                    margin: "sm",
                  },
                  {
                    type: "button",
                    action: {
                      type: "uri",
                      label: "สร้างบิลเลย",
                      uri: `https://liff.line.me/1657560711-7MgLg4Ld?create_equal&groupId=${event.source.groupId}`,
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
    }

    if (event.message.text == "#สมัครสมาชิก") {
      addMemberToGroup(
        event.source.groupId,
        event.source.userId,
        event.replyToken
      );
      return;
    }

    if (event.message.text == "#ดูบิลทั้งหมด") {
      return client.replyMessage(event.replyToken, {
        type: "flex",
        altText: "Summary",
        contents: {
          type: "bubble",
          body: {
            type: "box",
            layout: "vertical",
            spacing: "md",
            contents: [
              {
                type: "text",
                text: "#ดูบิลทั้งหมด",
                wrap: true,
                weight: "bold",
                gravity: "center",
                size: "lg",
              },
              {
                type: "box",
                layout: "vertical",
                margin: "lg",
                spacing: "sm",
                contents: [
                  {
                    type: "box",
                    layout: "baseline",
                    spacing: "sm",
                    contents: [
                      {
                        type: "text",
                        text: "ดูและจัดการบิลต่างๆได้ที่นี่เลยคร้าบ",
                        wrap: true,
                        size: "md",
                        color: "#666666",
                      },
                    ],
                  },
                ],
              },
              {
                type: "box",
                layout: "vertical",
                contents: [
                  {
                    type: "button",
                    action: {
                      type: "uri",
                      label: "ดูบิลทั้งหมด",
                      uri: `https://liff.line.me/1657560711-7MgLg4Ld?summary&groupId=${event.source.groupId}`,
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
    }

    if (event.message.text == "#ทวงหน่อย") {
      const demandList = demand(event.replyToken, event.source.groupId); // Dont know why cannot use demandList w/ client.replyMsg although the promise has been resolved.

      return 0;
    }

    if (event.message.text == "#ช่วยเหลือ") {
      return client.replyMessage(event.replyToken, {
        type: "image",
        originalContentUrl: "https://i.ibb.co/Q9Hjkg2/image.jpg",
        previewImageUrl: "https://i.ibb.co/Q9Hjkg2/image.jpg",
      });
    }

    if (event.message.text == "หมีขอ") {
      return client.replyMessage(event.replyToken, {
        type: "text", // ①
        text: "หมีขอมาแว้วว!",
        quickReply: {
          // ②
          items: [
            {
              type: "action", // ③
              imageUrl: "https://i.ibb.co/mykWX3J/dollar.png",
              action: {
                type: "message",
                label: "สร้างบิลหารเท่า",
                text: "#สร้างบิล",
              },
            },
            {
              type: "action",
              imageUrl: "https://i.ibb.co/xq4sCpS/invoice.png",
              action: {
                type: "message",
                label: "สร้างบิลแยกรายการ",
                text: "#สร้างบิล",
              },
            },
            {
              type: "action", // ④
              imageUrl: "https://i.ibb.co/zFpVyYq/list.png",
              action: {
                type: "message",
                label: "สรุปบิล",
                text: "#ดูบิลทั้งหมด",
              },
            },
            {
              type: "action", // ④
              imageUrl: "https://i.ibb.co/Q8XjjBZ/earnings.png",
              action: {
                type: "message",
                label: "ทวงเงิน",
                text: "#ทวงหน่อย",
              },
            },
            {
              type: "action", // ④
              imageUrl: "https://i.ibb.co/T8sCbSW/help-web-button.png",
              action: {
                type: "message",
                label: "ช่วยเหลือ",
                text: "#ช่วยเหลือ",
              },
            },
          ],
        },
      });
    }

    //this is ECHO
    // return client.replyMessage(event.replyToken, {
    //   type: "text",
    //   text: event.message.text,
    // });
  }

  //Handle image send by the user
  // if (event.type === "message" && event.message.type === "image") {
  //   //TODO find how to get that image and read it and process if it qrcode or something...
  //   //maybe use event.message.id to get the image, use client.getMessageContent(event.message.id) to get the image

  //   // client.getMessageContent(event.message.id).then((result) => {
  //   //         console.log(result)
  //   //     }
  //   // )

  //   return client.replyMessage(event.replyToken, {
  //     type: "text",
  //     text: "มีคนส่งรูป",
  //   });
  // }

  // ignore non-text-message event
  return Promise.resolve(null);
};
