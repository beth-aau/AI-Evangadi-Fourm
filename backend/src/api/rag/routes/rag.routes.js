import express from "express";
// why we need to register seven RAG API operations and connect each one to its controller.
import { authenticateUser } from "../../../middleware/authentication.js";
import {
  createDocumentController,
  deleteDocumentController,
  getDocumentFileController,
  getDocumentMetaController,
  listDocumentsController,
  queryDocumentController,
  searchInDocumentController,
} from "../controller/rag.controller.js";
import { createDocumentMulterErrorHandler } from "../config/rag.upload.config.js";  
import {
  documentIdParamValidation,
  queryDocumentValidation,
  searchDocumentValidation,
} from "../validations/rag.validation.js";

const router = express.Router();

router.use(authenticateUser);
// our RAG controllers depend on req.user.id
// userId: req.user.id
// This is how your backend identifies the user who uploaded a document.

router.post(
  "/documents",
  createDocumentMulterErrorHandler,
  createDocumentController,
);

router.get("/documents", listDocumentsController);

router.get(
  "/documents/:documentId/search",
  searchDocumentValidation,
  searchInDocumentController,
);

router.post(
  "/documents/:documentId/query",
  queryDocumentValidation,
  queryDocumentController,
);

router.get(
  "/documents/:documentId/file",
  documentIdParamValidation,
  getDocumentFileController,
);

router.delete(
  "/documents/:documentId",
  documentIdParamValidation,
  deleteDocumentController,
);

router.get(
  "/documents/:documentId",
  documentIdParamValidation,
  getDocumentMetaController,
);

export default router;
