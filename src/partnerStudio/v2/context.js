/* Shared Brand Studio actions any page can call: open the full view of one product. */
import { createContext, useContext } from 'react';

export const ProductCtx = createContext(null);
export const useOpenProduct = () => useContext(ProductCtx);
