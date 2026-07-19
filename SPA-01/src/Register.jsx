import React from "react";

const Register = () => {
    return (<>
        <h1>Register Page</h1>
        username: <input type="text" name="username" /><br />
        <br />
        password: <input type="password" name="password" /><br />
        <br />
        email: <input type="email" name="email" /><br />
        <br />
        phone: <input type="tel" name="phone" /><br />
        <br />
        <button>Register</button>
    </>);
}

export default Register;
