import React, { use } from 'react'
import { Link } from 'react-router'
import { AuthContext } from '../provider/AuthProvider'

const Login = () => {
    const {signIn} = use(AuthContext)

    const handleLogin = (e) =>{
        e.preventDefault()
        const email = e.target.name.value;
        const password = e.target.password.value;
        console.log({email, password})

        signIn(email, password)
        .then(result =>{
            const user = result.user
        })
        .catch(error =>{
            console.log(error.code)
            console.log(error.message)
        })
    }
   

    return (
        <div className='flex justify-center items-center mt-20 '>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl p-8">
                <h2 className='text-center font-semibold text-xl'>Please Login</h2>
                <div className="card-body">
                    <form onSubmit={handleLogin} className="fieldset">
                        {/* email */}
                        <label className="label">Email</label>
                        <input type="email" className="input" name='name' placeholder="Email" />
                        {/* password */}
                        <label className="label">Password</label>
                        <input type="password" className="input" name='password' placeholder="Password" />
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button  className="btn btn-neutral mt-4">Login</button>
                        <h1 className=' font-semibold text-gray-700 text-center mt-2'>Don't Have Any Account ? <Link to="/auth/register" className='text-red-500'>Register</Link></h1>
                    </form>
                </div>
            </div>

        </div>

    )
}

export default Login
