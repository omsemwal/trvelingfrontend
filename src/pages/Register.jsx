import { useState } from "react";
import { registerUser } from "../services/authService";
import { Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await registerUser(form);
      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-blue-500">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded w-80">
        <h2 className="text-xl mb-4">Register</h2>

        <input name="email" placeholder="Email" onChange={handleChange} className="border p-2 w-full mb-2" />
        <input name="username" placeholder="Username" onChange={handleChange} className="border p-2 w-full mb-2" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="border p-2 w-full mb-2" />

        <button className="bg-blue-600 text-white w-full p-2">Register</button>

        <p className="text-sm mt-3 text-center">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600">Login</Link>
        </p>
      </form>
    </div>
  );
}