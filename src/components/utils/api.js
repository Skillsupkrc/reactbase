// src/utils/api.js

/*
==========================================
ENV API URL
==========================================
*/

const BASE_URL = import.meta.env.VITE_API_BASE_URL;


/*
==========================================
LOGIN USER
==========================================
*/

export const loginUser = async (data) => {

    const response = await fetch(
        `${BASE_URL}/login`,
        {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
            },

            body: JSON.stringify(data),
        }
    );

    return response.json();
};


/*
==========================================
REGISTER USER
==========================================
*/

export const registerUser = async (data) => {

    const response = await fetch(
        `${BASE_URL}/register`,
        {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
            },

            body: JSON.stringify(data),
        }
    );

    return response.json();
};


/*
==========================================
LOAD PRODUCTS
==========================================
*/

export const loadProducts = async (filters = {}) => {

    /*
    ==========================================
    BUILD QUERY STRING
    ==========================================
    */

    const query = new URLSearchParams(filters).toString();

    const response = await fetch(
        `${BASE_URL}/products?${query}`
    );

    return response.json();
};


/*
==========================================
LOAD FILTER DATA
==========================================
*/

export const loadFilterData = async () => {

    const response = await fetch(
        `${BASE_URL}/filter-data`
    );

    return response.json();
};