import { create } from "zustand";
import type { Product } from "../types/product";


export interface CartItem {
  id: string;
  name: string;
  price: number;
  image_url: string;
  quantity: number;
}


interface CartStore {

  items: CartItem[];

  addToCart: (product: Product) => void;

  removeFromCart: (id: string) => void;

  increaseQuantity: (id: string) => void;

  decreaseQuantity: (id: string) => void;

  clearCart: () => void;

  getTotal: () => number;

}



export const useCartStore = create<CartStore>((set, get) => ({

  items: [],


  addToCart: (product) => {

    const existingItem = get().items.find(
      (item) => item.id === product.id
    );


    if(existingItem){

      set({
        items: get().items.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
        )
      });


    } else {


      set({
        items: [
          ...get().items,

          {
            id: product.id,
            name: product.name,
            price: product.price,
            image_url: product.image_url,
            quantity: 1
          }

        ]
      });


    }

  },


  removeFromCart: (id) => {

    set({
      items: get().items.filter(
        item => item.id !== id
      )
    });

  },


  increaseQuantity: (id) => {

    set({
      items: get().items.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    });

  },


  decreaseQuantity: (id) => {

    set({
      items: get().items.map(item =>
        item.id === id && item.quantity > 1
          ? {
              ...item,
              quantity: item.quantity - 1
            }
          : item
      )
    });

  },


  clearCart: () => {

    set({
      items: []
    });

  },


  getTotal: () => {

    return get().items.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    );

  }


}));