import { Router } from "express";
import { auth } from "../middleware/auth";
import { validate } from "../middleware/validate";
import * as c from "../controllers/workspaceController";
import * as v from "../utils/validators";

const router = Router();
router.use(auth);

router.get("/collections", c.listCollections);
router.post("/collections", validate(v.createCollectionSchema), c.createCollection);
router.patch("/collections/:id", validate(v.renameCollectionSchema), c.renameCollection);
router.delete("/collections/:id", c.deleteCollection);

router.get("/collections/:collectionId/folders", c.listFolders);
router.post("/folders", validate(v.createFolderSchema), c.createFolder);
router.patch("/folders/:id", validate(v.renameFolderSchema), c.renameFolder);
router.delete("/folders/:id", c.deleteFolder);

router.get("/collections/:collectionId/requests", c.listRequests);
router.post("/requests", validate(v.createRequestSchema), c.createRequest);
router.patch("/requests/:id", validate(v.updateRequestSchema), c.updateRequest);
router.delete("/requests/:id", c.deleteRequest);
router.post("/requests/:id/duplicate", c.duplicateRequest);
router.post("/requests/send", validate(v.sendRequestSchema), c.sendRequest);

router.get("/history", c.listHistory);
router.delete("/history", c.clearHistory);

router.get("/environments", c.listEnvironments);
router.post("/environments", validate(v.createEnvSchema), c.createEnvironment);

export default router;
