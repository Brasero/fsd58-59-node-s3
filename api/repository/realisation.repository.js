import Realisation from "../models/realisation.model.js";
import Material from "../models/material.model.js";
import Company from "../models/company.model.js";

export async function getRealisationsWithMaterialsAndCompanyDetails() {
	const realisation = await Realisation.find({})
	 .populate({
		 path: "materiaux.material",
		 select: "name company",
		 populate: [
			 {
				 path: "company",
				 select: "name"
			 }
		 ]
	 })
	 .exec();
	const results = realisation.map(real => ({
		_id: real._id,
		name: real.name,
		quantity: real.quantity,
		slug: real.slug,
		category: real.category,
		materiaux: [
		 ...real.materiaux.map(mat => ({
			 ...mat.material.toJSON(),
			 qty: mat.qty
		 }))
		]
	}))
	return results;
}

export async function createRealisationIfNotExists(values) {
	try {
		const realisation = new Realisation({
			name: values.name,
			slug: values.name.substring(0, 10).toLowerCase().replace(/\s+/g, "-"),
			category: values.category
		})
		const materialKeys = Object.keys(values.materiaux);
		for (const key of materialKeys) {
			const material = {material: values.materiaux[key].material, qty: values.materiaux[key].qty};
			realisation.materiaux.push(material);
		}
		realisation.quantity = 1;
		return realisation.save().then(() => {
			return {created: true}
		})
		 .catch(reason => {
			 if (reason.errorResponse.code === 11000) {
				 return {created: false, reason: `Une réalisation avec le nom "${values.name}" existe déjà.`}
			 }
			 return {created: false, reason}
		 })
	} catch (reason) {
		return {created: false, reason}
	}
}

export async function updateRealisationQuantity (id, qty) {
	try {
		return Realisation.findByIdAndUpdate(id, {quantity: qty}).exec()
		 .then((doc) => {
			 return Realisation.findOne({_id: doc._id})
				.populate({
					path: "materiaux.material",
					select: "name company",
					populate: [
						{
							path: "company",
							select: "name"
						}
					]
				}).exec()
				.then((doc) => {
					const result = {
						_id: doc._id,
						name: doc.name,
						quantity: doc.quantity,
						slug: doc.slug,
						category: doc.category,
						materiaux: [
							...doc.materiaux.map(material => ({
								...material.material.toJSON(),
								qty: material.qty
							}))
						]
					}
					return {modified: true, realisation: result}
				})
			 
		 })
		 .catch(reason => {
			 console.log(reason)
			 return {modified: false, reason}
		 })
		
	} catch (reason) {
		console.log(reason)
		return {modified: false, reason}
	}
}