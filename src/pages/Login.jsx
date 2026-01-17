import { useState } from "react";
import Navbar from '../components/Navbar'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChangeUsername = (e) => {
    setUsername(e.target.value);
  }

  const handleChangePassword = (e) => {
    setPassword(e.target.value);
  }

  const handleSubmit = async () => {
    const payload = {
        username : username,
        password : password,
    }

    try {
    const res = await axios.post('https://dummyjson.com/auth/login', payload);
    setToken(res?.data?.accessToken);

    localStorage.setItem("access_token", res?.data?.accessToken);

    setTimeout(() => {
      navigate('/');
    }, 1000);

  } catch (error) {
    setError(error?.response?.data?.message);
  }
  }

  return (
  <div className="min-h-screen bg-gray-100">
    <Navbar />

    <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-semibold text-center mb-6">
          Login
        </h1>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            className="border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={handleChangeUsername}
          />

          <input
            type="password"
            placeholder="Password"
            className="border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={handleChangePassword}
          />

          <button
            className="bg-green-500 text-white cursor-pointer font-bold rounded-md py-2.5 hover:bg-green-400 transition"
            onClick={handleSubmit}
          >
            Login
          </button>
        </div>

        {token.length ? (
          <p className="text-green-600 text-sm text-center mt-4">
            Login successfully!
          </p>
        ) : null}

        {error ? (
          <p className="text-red-600 text-sm text-center mt-4">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  </div>
);
};

export default Login;
