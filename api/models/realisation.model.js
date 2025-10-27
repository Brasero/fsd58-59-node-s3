import db from "./index.js";
import mongoose from "mongoose";
import { realisationMaterialSchema } from "./realisationMaterial.schema.js";

const realisationSchema = new db.Schema({
	name: {
		type: String,
		unique: true
	},
	category: String,
	slug: {
		type: String,
		unique: true
	},
	quantity: Number,
	materiaux: [realisationMaterialSchema]
})
const Realisation = db.model("Realisation", realisationSchema);
export default Realisation;