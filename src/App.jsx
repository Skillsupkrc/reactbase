import React, { useState } from 'react';

import Login from './components/Login';
import ProductFilter from './components/ProductFilter';

export default function App() {

    /*
    ==========================================
    LOGIN STATE
    ==========================================
    */

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    /*
    ==========================================
    SHOW LOGIN SCREEN
    ==========================================
    */

    if (!isLoggedIn) {
        return (
            <Login setIsLoggedIn={setIsLoggedIn} />
        );
    }

    /*
    ==========================================
    SHOW PRODUCT FILTER COMPONENT
    ==========================================
    */

    return (
        <ProductFilter />
    );
}