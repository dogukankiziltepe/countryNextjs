import { createSlice } from "@reduxjs/toolkit";

const blogSlice = createSlice({
    name: "blog",
    initialState:{blog: null},
    reducers:{
        setBlog: (state,action) => {
            state.blog = action.payload;
        },
        clearBlog:(state) => {
            state.blog = null;
        }
    }
})

export const {setBlog,clearBlog} = blogSlice.actions;
export default blogSlice.reducer;


