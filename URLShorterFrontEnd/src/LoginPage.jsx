import { useState } from 'react'

function LoginPage() {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [register, setRegister] = useState(false);
    async function registerUser() {
        try {
            const response = await fetch("https://localhost:7166/auth/create", { /* /create == /register */
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(
                    { 
                        Login: login, 
                        Password: password 
                }),
            });

            if (!response.ok) {
                if(response.status === 409) setMessage("User with this login already exist");
                else setMessage(` Error: ${response.status}`);
                return;
            }

            setMessage("User was registered!");

        } catch (error) {
            console.error(error);
        }
    }
    async function loginUser(){
        const url = "https://localhost:7166/auth/login";
        try {
            const response = await fetch(url,{
                method:"POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body:JSON.stringify({
                    Login:login,
                    Password:password,
                })
            });
            if (!response.ok) {
                if(response.status === 401) setMessage("Invalid data for logging!")
            }
    
            const result = await response.json();
            console.log(result);
            localStorage.setItem("jwt", result.token);
            document.cookie = `AuthToken=${result.token}; path=/`;
            setMessage("You logged into you accaount!")
        } catch (error) {
            console.error(error.message);
        }
    }
    return (
        <>
            <div id="form">
                <b>Login:</b>
            <input id="text_input" type="text" value={login} onChange={(e)=>setLogin(e.target.value)} />
            <br />

            <b>Password:</b>
            <input id="text_input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <br />

            <label>
                <input type="checkbox" checked={register} onChange={(e)=>setRegister(e.target.checked)} />
                Register
            </label>
            <br />
            <button id= "button_submit"onClick={register ? registerUser : loginUser}>{register ? "Register" : "Login"}</button>
                <p>{message}</p>
            </div>
            
        </>
    )
}

export default LoginPage
