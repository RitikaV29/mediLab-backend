import express from "express";
import { getAllLabs, getBookedTest, getLabById, getPatients, searchLabs, updateLab, updateStatus } from "../controllers/labsController.js";
import { labTestBooking } from "../controllers/labsController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
const router = express.Router();
router.get("/test", (req, res) => {
  res.send("Lab routes are working!");
});

router.get("/all",verifyToken,getAllLabs);
router.post("/testBooking",verifyToken,labTestBooking);
router.patch("/updateStatus/:bookingId",updateStatus);
router.get("/getBookedTest/:id",getBookedTest);
router.get("/getPatients/:id",getPatients);
router.get("/getLab/:id",getLabById);
router.put("/updateLab/:id",updateLab);
router.get("/search",verifyToken,searchLabs);
export default router;