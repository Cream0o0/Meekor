import prisma from "../modules/db";
import client from "../modules/line";

export const getAllGroup = async (req, res) => {
  const groups = await prisma.group.findMany();
  console.log(groups);
  res.json({ data: groups });
  res.status(200);
};

export const getGroup = async (req, res) => {
  const group_id = req.params.group_id;
  const group = await prisma.group.findFirst({
    where: {
      id: group_id,
    },
    include: {
      users: {
        select: { user_id: true, display_name: true, picture_url: true },
      },
    },
  });
  if (group) {
    res.json({ data: group });
    res.status(200);
    return;
  }
  res.json("No group found!");
  res.status(404);
};

export const createGroup = async (req, res) => {
  const id = req.params.group_id;
  try {
    const group = await createGroupToDB(id);
    res.json({ data: group });
    res.status(201);
  } catch (error) {
    res.json(error);
    res.status(500);
  }
};

export const createGroupToDB = async (id) => {
  const group = await prisma.group.create({
    data: {
      id: id,
    },
  });
  console.log(group);
  return group;
};

export const addMemberToGroup = async (groupId, userId, replyToken) => {
  try {
    const member = await prisma.user.findFirst({
      where: {
        user_id: userId,
        group_id: groupId,
      },
    });

    if (member) {
      console.log("User already in group");
      return client.replyMessage(replyToken, {
        type: "text",
        text: "พี่" + member.display_name + " เคยลงทะเบียนไปแล้วคร้าบ",
      });
    }

    const profile = await client.getProfile(userId);
    console.log(profile);

    if (!profile) {
      throw new Error("Cannot retrieve user profile");
    }

    const newMember = await prisma.user.create({
      data: {
        user_id: profile.userId,
        display_name: profile.displayName,
        picture_url: profile.pictureUrl,
        group: { connect: { id: groupId } },
      },
    });

    console.log(newMember.display_name);

    return client.replyMessage(replyToken, {
      type: "text",
      text: newMember.display_name + "ลงทะเบียนเรียบร้อยแล้วคร้าบ",
    });
  } catch (error) {
    console.error("Error adding member to group:", error);
    return client.replyMessage(replyToken, {
      type: "flex",
      altText: "add friend",
      contents: {
        type: "bubble",
        footer: {
          type: "box",
          layout: "vertical",
          contents: [
            {
              type: "text",
              text: "🐻 แอดหมีขอเป็นเพื่อนก่อนน้าา 🐾",
              color: "#000000",
              size: "16px",
              align: "center",
            },
            {
              type: "button",
              action: {
                type: "uri",
                uri: "https://lin.ee/Mo3twQO",
                label: "เพิ่มเพื่อน",
              },
              position: "relative",
              height: "sm",
              style: "primary",
              color: "#946656",
              margin: "sm",
            },
          ],
          backgroundColor: "#FBF1E2",
        },
      },
    });
  }
};

// export const addMemberToGroup = async (groupID, userID) => {
//     console.log("adding member...");
//     const group = await prisma.group.findUnique({
//       where: {
//         id: groupID,
//       },
//     });
//     if (group.users.includes(userID.toString())) {
//       console.log("User already in group");
//       return;
//     }
//     const updatedGroup = await prisma.group.update({
//       where: {
//         id: groupID,
//       },
//       data: {
//         users: {
//           // Use `$push` operator to add the user to the array
//           push: userID.toString(),
//         },
//       },
//     });
//     console.log(updatedGroup);
// };
