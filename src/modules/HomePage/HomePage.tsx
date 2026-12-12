import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom'; 
import { PicturesSlider } from './components/PicturesSlider';
import { ProductsSlider } from '../shared/components/ProductsSlider';
import { ShopByCategory } from './components/ShopByCategory';

export const HomePage = () => {
  return(
    <>
      <h1>Product Catalog</h1>
      <h2>Welcome to Nice Gadgets store!</h2>
      <div className="page">
        <div className='block'>
          <PicturesSlider />
          <ProductsSlider />
          <ShopByCategory />
        </div>
      </div>
    </>
  );
};
