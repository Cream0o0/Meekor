import {Router} from 'express';
import { createBill, deleteBill, getBill, getGroupBills, updateBill } from './handlers/bill';
import { getGroup, createGroup, getAllGroup } from './handlers/group';
import { getUser } from './handlers/user';
const router = Router();

router.get("/", (req, res) => {res.json("Welcome to api!")});
router.get("/group", getAllGroup);

//get users in a group
router.get("/group/:group_id", getGroup);
//create group
router.post("/group/:group_id", createGroup);

//get all bills
router.get("/group/:group_id/bill", getGroupBills);
//create bill
router.post("/group/:group_id/bill", createBill);

//get a bill
router.get("/bill/:bill_id", getBill);
//update a bill
router.put("/bill/:bill_id", updateBill);
//delete a bill
router.delete("/bill/:bill_id", deleteBill);

//get a user
router.get("/user/:user_id",getUser);
//Pay bill
router.post("/pay/:bill_id", (req, res) => {});


export default router;
