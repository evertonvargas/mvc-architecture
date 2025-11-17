import { Router } from "express";
import { CompanyController } from "../controller/CompanyController";
import { CompanyService } from "../services/CompanyService";
import { InMemoryCompanyRepository } from '../repository/InMemoryCompanyRepository';
import { CompanyRepository } from "../repository/CompanyRepository";

const router = Router();

const companyRepository = new CompanyRepository();
const companyService = new CompanyService(companyRepository)
const companyController = new CompanyController(companyService);

router.post("/companies", (req, res) => companyController.create(req, res));
router.get("/companies", (req, res) => companyController.findAll(req, res));
router.get("/companies/cnpj/:cnpj", (req, res) => companyController.findByCNPJ(req, res));
router.put("/companies/:id", (req, res) => companyController.update(req, res));

export { router as companyRouter };