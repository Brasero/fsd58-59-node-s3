import {configureStore} from "@reduxjs/toolkit";
import userSlice from "./slice/userSlice.js";
import realisationSlice from "./slice/realisationSlice.js";
import materialSlice from "./slice/materialSlice.js";

const store = configureStore({
	reducer: {
		user: userSlice,
		realisations: realisationSlice,
		materials: materialSlice
	},
	middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat([])
})

export default store;