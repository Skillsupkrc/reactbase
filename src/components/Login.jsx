import React, { useState } from 'react';

import 'bootstrap/dist/css/bootstrap.min.css';

import {
    loginUser,
    registerUser,
} from './utils/api';

export default function Login({ setIsLoggedIn }) {

    /*
    ==========================================
    TAB STATE
    ==========================================
    */

    const [activeTab, setActiveTab] = useState('login');

    /*
    ==========================================
    LOGIN FORM STATE
    ==========================================
    */

    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');

    /*
    ==========================================
    REGISTER FORM STATE
    ==========================================
    */

    const [name, setName] = useState('');
    const [registerEmail, setRegisterEmail] = useState('');
    const [registerPassword, setRegisterPassword] = useState('');

    /*
    ==========================================
    HANDLE LOGIN
    ==========================================
    */

    const handleLogin = async (event) => {

        event.preventDefault();

        const response = await loginUser({
            email: loginEmail,
            password: loginPassword,
        });

        console.log(response);

        if (response.success) {

            setIsLoggedIn(true);
        }
    };

    /*
    ==========================================
    HANDLE REGISTER
    ==========================================
    */

    const handleRegister = async (event) => {

        event.preventDefault();

        const response = await registerUser({
            name,
            email: registerEmail,
            password: registerPassword,
        });

        console.log(response);

        if (response.success) {

            alert('Registration Successful');

            setActiveTab('login');
        }
    };

    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-lg-5">

                    <div className="card shadow border-0 rounded-4">

                        <div className="card-body p-4">

                            {/* ==========================================
                            TAB BUTTONS
                            ========================================== */}

                            <div className="d-flex mb-4">

                                <button
                                    className={`btn w-50 ${
                                        activeTab === 'login'
                                            ? 'btn-dark'
                                            : 'btn-outline-dark'
                                    }`}
                                    onClick={() => setActiveTab('login')}
                                >
                                    Login
                                </button>

                                <button
                                    className={`btn w-50 ms-2 ${
                                        activeTab === 'register'
                                            ? 'btn-dark'
                                            : 'btn-outline-dark'
                                    }`}
                                    onClick={() => setActiveTab('register')}
                                >
                                    Register
                                </button>

                            </div>

                            {/* ==========================================
                            LOGIN FORM
                            ========================================== */}

                            {activeTab === 'login' && (

                                <form onSubmit={handleLogin}>

                                    <h3 className="fw-bold mb-4">
                                        Login
                                    </h3>

                                    <div className="mb-3">

                                        <label className="form-label">
                                            Email
                                        </label>

                                        <input
                                            type="email"
                                            className="form-control"
                                            placeholder="Enter your email"
                                            value={loginEmail}
                                            onChange={(event) =>
                                                setLoginEmail(event.target.value)
                                            }
                                        />

                                    </div>

                                    <div className="mb-4">

                                        <label className="form-label">
                                            Password
                                        </label>

                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="Enter your password"
                                            value={loginPassword}
                                            onChange={(event) =>
                                                setLoginPassword(event.target.value)
                                            }
                                        />

                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-dark w-100"
                                    >
                                        Login
                                    </button>

                                </form>
                            )}

                            {/* ==========================================
                            REGISTER FORM
                            ========================================== */}

                            {activeTab === 'register' && (

                                <form onSubmit={handleRegister}>

                                    <h3 className="fw-bold mb-4">
                                        Register
                                    </h3>

                                    <div className="mb-3">

                                        <label className="form-label">
                                            Full Name
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter your full name"
                                            value={name}
                                            onChange={(event) =>
                                                setName(event.target.value)
                                            }
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label className="form-label">
                                            Email
                                        </label>

                                        <input
                                            type="email"
                                            className="form-control"
                                            placeholder="Enter your email"
                                            value={registerEmail}
                                            onChange={(event) =>
                                                setRegisterEmail(event.target.value)
                                            }
                                        />

                                    </div>

                                    <div className="mb-4">

                                        <label className="form-label">
                                            Password
                                        </label>

                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="Enter your password"
                                            value={registerPassword}
                                            onChange={(event) =>
                                                setRegisterPassword(event.target.value)
                                            }
                                        />

                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-dark w-100"
                                    >
                                        Register
                                    </button>

                                </form>
                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}