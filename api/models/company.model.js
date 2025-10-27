import db from "./index.js";

const companySchema = new db.Schema({
	name: String
});
const Company = db.model("Company", companySchema);
export default Company;