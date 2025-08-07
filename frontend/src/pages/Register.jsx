import React, { useState } from "react";
import { Link } from "react-router-dom";
import register from "../assets/register.webp"

const Register = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [name,setname] = useState("")

  const handlesubmit = (e) => {
    e.preventDefault();
    console.log({name,email,password})
  }

  return (
    <div className="flex h-[750px]">
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12">
        <form onSubmit={handlesubmit} className="w-full max-w-md bg-white p-8 rounded-lg border shadow-sm ">
          <div className="flex justify-center mb-6">
            <h2 className="text-xl font-medium">Rabbit</h2>
          </div>
          <h2 className="text-2xl font-bold text-center mb-6 ">Hey there!</h2>
          <p className="text-center mb-6">
            Enetr your username and password to login
          </p>
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Name</label>
            <input
              className="w-full p-2 border rounded"
              placeholder="Enter your Name"
              type="text"
              value={name}
              onChange={(e) => {
                setname(e.target.value);
              }}
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Email</label>
            <input
              className="w-full p-2 border rounded"
              placeholder="Enter your email address"
              type="email"
              value={email}
              onChange={(e) => {
                setemail(e.target.value);
              }}
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Password</label>
            <input
              className="w-full p-2 border rounded"
              placeholder="Enter your password"
              type="[password"
              value={password}
              onChange={(e) => {
                setpassword(e.target.value);
              }}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white rounded-lg font-semibold p-2 hover:bg-gray-800 transition"
          >
            Sign Up
          </button>

          <p className="mt-6 text-center text-sm">
            Don't have an account?{" "}
            <Link to="/login?" className="tex-blue-500">
              Login
            </Link>
          </p>
        </form>
      </div>

      <div className="hidden md:block w-1/2 bg-gray-800">
        <div className="h-full flex flex-col justify-center items-center">
            <img src={register} alt="login to account" className="h-[750px] w-full object-cover" />
        </div>
      </div>
    </div>
  );
};

export default Register;