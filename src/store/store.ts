import {create} from "zustand"

export const store = create((set)=>({
    pages: 0,
    increasePage: ()=>set((state)=>({pages: state.pages + 1})),
    removeAllPage: ()=>set(({pages: 0})),
    setPage: (value)=>set({pages: value})
}))