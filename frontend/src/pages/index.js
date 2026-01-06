import React from 'react';
import HomePage from './HomePage';
import ProductPage from './ProductPage';
import CartPage from './CartPage';

const IndexPage = () => {
    return (
        <div>
            <HomePage />
            <ProductPage />
            <CartPage />
        </div>
    );
};

export default IndexPage;