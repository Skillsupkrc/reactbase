// utils/productFilter.js

/*
==========================================
FILTER PRODUCTS
==========================================
*/

export const filterProducts = (products, searchTerm) => {

    if (!searchTerm) {
        return products;
    }

    return products.filter((product) => {

        return (
            product.title
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );
    });
};


/*
==========================================
FILTER BY CATEGORY
==========================================
*/

export const filterByCategory = (products, category) => {

    if (!category) {
        return products;
    }

    return products.filter((product) => {
        return product.category === category;
    });
};


/*
==========================================
FILTER BY PRICE
==========================================
*/

export const filterByPrice = (products, maxPrice) => {

    return products.filter((product) => {
        return product.price <= maxPrice;
    });
};