import { Router } from "express";
import { authRouter } from "./auth.js";
import { ridesRouter } from "./rides.js";
import { driversRouter } from "./drivers.js";
import { paymentsRouter } from "./payments.js";
import { walletRouter } from "./wallet.js";
import { ratingsRouter } from "./ratings.js";
import { adminRouter } from "./admin.js";
import { supportRouter } from "./support.js";
import { demoRouter } from "./demo.js";

export const router = Router();

router.use("/admin", adminRouter);
router.use("/demo", demoRouter);
router.use("/auth", authRouter);
router.use("/rides", ridesRouter);
router.use("/drivers", driversRouter);
router.use("/payments", paymentsRouter);
router.use("/wallet", walletRouter);
router.use("/ratings", ratingsRouter);
router.use("/support", supportRouter);
