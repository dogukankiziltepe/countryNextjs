import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import blogReducer from "./blogSlice";
import {
    persistStore,
    persistReducer,
      FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage' // defaults to localStorage for web
import { version } from "react";

const userPersistConfig = {
    key:"user",
    version:1,
    storage,
}

const blogPersistConfig = {
    key:"blog",
    version:2,
    storage,
}



const userPersistedReducer = persistReducer(userPersistConfig,userReducer);
const blogPersistedReducer = persistReducer(blogPersistConfig,blogReducer);

export const store = configureStore({
    reducer:{user:userPersistedReducer,blog:blogPersistedReducer},
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        })
})

export const persistor = persistStore(store);