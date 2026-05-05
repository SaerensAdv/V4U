import { Router, type IRouter } from "express";
import healthRouter from "./health";
import bevestigingenRouter from "./bevestigingen";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/v4u-bevestigingen", bevestigingenRouter);

export default router;
