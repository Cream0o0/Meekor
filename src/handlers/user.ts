import prisma from "../modules/db";

export const getUser = async(req, res) => {
    const  user_id  = req.params.user_id;
    const user = await prisma.user.findFirst({
        where: {
        user_id: user_id,
        }
    });
    if(user){
        res.json({data:user})
        res.status(200)
        return
    }
    res.json("No user found!")
    res.status(404)

}