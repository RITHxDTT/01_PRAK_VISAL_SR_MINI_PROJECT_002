import { create } from 'zustand'

export const useCart  = create((set) =>({
     totalQuantity : 0, 
    addToCart: ()=>set((state)=> ({totalQuantity: state.totalQuantity + 1})),
    clearCart: ()=> set((clear)=> ({totalQuantity: 0 }))
}))