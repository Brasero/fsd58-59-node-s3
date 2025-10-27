import db from "./index.js";
import mongoose from "mongoose";

const materialSchema = new db.Schema({
	name: String,
	description: String,
	company: {
		type: mongoose.Types.ObjectId, // Types.ObjectId permet de préciser que le type est une référence à un autre document
		ref: "Company" // référence au modèle "Company"
	}
})
const Material = db.model("Material", materialSchema);
export default Material;