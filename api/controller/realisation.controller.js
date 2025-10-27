import {
	createRealisationIfNotExists,
 getRealisationsWithMaterialsAndCompanyDetails,
 updateRealisationQuantity
} from "../repository/realisation.repository.js";

export async function addRealisation(req, res) {
	const {values} = req.body;
	if (!values) {
		return res.status(403).send({success: false, message: "Aucune donnée à traiter."});
	}
	const creationResult = await createRealisationIfNotExists(values);
	if (creationResult.created) {
		return res.status(201).send({success: true, message: "Réalisation créée avec succès."});
	}
	console.log(creationResult)
	return res.status(400).send({success: false, message: creationResult.reason});
}

export async function getRealisations(req, res) {
	const realisation = await getRealisationsWithMaterialsAndCompanyDetails();
	res.send({realisation});
}

export async function updateRealisationQty(req,res) {
	const {id, qty} = req.body;
	if (!id || qty === undefined) {
		return res.status(403).send({modified: false, reason: "Aucune donnée à traiter."});
	}
	const updatedResult = await updateRealisationQuantity(id, qty);
	if (updatedResult.modified) {
		return res.status(200).send(updatedResult);
	}
	return res.status(403).send({modified: false})
}