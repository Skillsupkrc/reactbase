import React, { useEffect, useState } from 'react';

import {
    loadProducts,
    loadFilterData,
} from './utils/api';

export default function ProductFilter() {

    /*
    ==========================================
    PRODUCT STATE
    ==========================================
    */

    const [products, setProducts] = useState([]);

    /*
    ==========================================
    FILTER DATA STATE
    ==========================================
    */

    const [categories, setCategories] = useState([]);

    /*
    ==========================================
    FILTER STATE
    ==========================================
    */

    const [search, setSearch] = useState('');

    const [category, setCategory] = useState('');

    const [price, setPrice] = useState(1000);

    /*
    ==========================================
    LOAD PRODUCTS
    ==========================================
    */

    useEffect(() => {

        const fetchProducts = async () => {

            const data = await loadProducts();

            console.log(data);

            setProducts(data);
        };

        fetchProducts();

    }, []);

    /*
    ==========================================
    LOAD FILTER DATA
    ==========================================
    */

    useEffect(() => {

        const fetchFilterData = async () => {

            const data = await loadFilterData();

            setCategories(data.categories || []);
        };

        fetchFilterData();

    }, []);

    /*
    ==========================================
    FILTER PRODUCTS
    ==========================================
    */

    const filteredProducts = products.filter((product) => {

        /*
        ======================================
        SEARCH FILTER
        ======================================
        */

        const matchSearch = product.title
            ?.toLowerCase()
            .includes(search.toLowerCase());

        /*
        ======================================
        CATEGORY FILTER
        ======================================
        */

        const matchCategory = category
            ? product.category_slug === category
            : true;

        /*
        ======================================
        PRICE FILTER
        ======================================
        */

        const matchPrice =
            Number(product.price) <= Number(price);

        return (
            matchSearch &&
            matchCategory &&
            matchPrice
        );
    });

    return (

        <div className="container py-5">

            <div className="row">

                {/* SIDEBAR */}

                <div className="col-lg-3">

                    <div className="card shadow border-0 p-3">

                        <h4 className="fw-bold mb-4">
                            Filters
                        </h4>

                        {/* SEARCH */}

                        <div className="mb-3">

                            <label className="form-label">
                                Search
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search products..."
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                            />

                        </div>

                        {/* CATEGORY */}

                        <div className="mb-3">

                            <label className="form-label">
                                Category
                            </label>

                            <select
                                className="form-select"
                                value={category}
                                onChange={(event) =>
                                    setCategory(event.target.value)
                                }
                            >

                                <option value="">
                                    All Categories
                                </option>

                                {categories.map((item) => (

                                    <option
                                        key={item.id}
                                        value={item.slug}
                                    >
                                        {item.name}
                                    </option>

                                ))}

                            </select>

                        </div>

                        {/* PRICE */}

                        <div className="mb-3">

                            <label className="form-label">
                                Max Price: ${price}
                            </label>

                            <input
                                type="range"
                                className="form-range"
                                min="1"
                                max="100"
                                value={price}
                                onChange={(event) =>
                                    setPrice(event.target.value)
                                }
                            />

                        </div>

                    </div>

                </div>

                {/* PRODUCTS */}

                <div className="col-lg-9">

                    <div className="row">

                        {filteredProducts.map((product) => (

                            <div
                                className="col-lg-4 mb-4"
                                key={product.id}
                            >

                                <div className="card shadow border-0 h-100">

                                    <img
                                        src={product.image}
                                        className="card-img-top"
                                        alt={product.title}
                                    />

                                    <div className="card-body">

                                        <h5 className="fw-bold">
                                            {product.title}
                                        </h5>

                                        <p className="mb-2">
                                            ${product.price}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
}