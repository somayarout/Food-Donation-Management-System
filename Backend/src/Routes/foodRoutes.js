import express from "express";
import {
  createListing,
  getAvailable,
  getMyListings,
  bookFood,
  markCollected,
  getReceiverRequest,
  getDonorBookedFoods
} from "../Controllers/food.controller.js";
import { upload } from "../Middlewares/multer.js";

import { verifyJWT,authorizeRoles } from "../Middlewares/verifyAuth.js";

const router = express.Router();



// Donor-only routes
router.post("/create", verifyJWT, authorizeRoles("donor"),upload.single("foodImg"), createListing);
router.get("/my-listings", verifyJWT, authorizeRoles("donor"), getMyListings);
router.get("/:id/booked", verifyJWT, authorizeRoles("donor"), getDonorBookedFoods);

// Receiver-only routes
router.post("/:id/book", verifyJWT, authorizeRoles("receiver"), bookFood);
router.get("/:id/requests", verifyJWT, authorizeRoles("receiver"), getReceiverRequest);
router.get("/available", verifyJWT, authorizeRoles("receiver"), getAvailable);

// Donor or Receiver
router.patch("/:id/collect", verifyJWT, markCollected);

export default router;
