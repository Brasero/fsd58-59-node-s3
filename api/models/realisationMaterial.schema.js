import db from "./index.js";
import mongoose from "mongoose";

export const realisationMaterialSchema = new db.Schema({
	material: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "Material"
	},
	qty: Number
});