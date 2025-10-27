import Material from "../models/material.model.js";
import Company from "../models/company.model.js"; // Company est importé pour s'assurer que le modèle est enregistré
// On en a besoin pour l'aggregation de materials avec les détails de la compagnie

export async function getMaterialsWithCompanyDetails() {
	const materials = await Material.find({})
	 .populate("company", "name") // Populer le champ "company" avec uniquement le champ "name"
	 .exec();
	return materials;
}

export async function getMaterialByIdWithCompanyDetails(id) {
	const material = await Material.findById(id)
	 .populate("company", "name")
	 .exec();
	return material;
}