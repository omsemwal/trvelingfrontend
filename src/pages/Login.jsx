// import { useState } from "react";
// import { loginUser } from "../services/authService";
// import { Link, useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await loginUser(form);

//       localStorage.setItem("user", JSON.stringify(res.data.user));

//       navigate("/home");
//     } catch (err) {
//       alert(err.response?.data?.message);
//     }
//   };

//   return (
//     <div className="h-screen flex justify-center items-center bg-green-500">
//       <form onSubmit={handleSubmit} className="bg-white p-6 rounded w-80">
//         <h2 className="text-xl mb-4">Login</h2>

//         <input name="email" placeholder="Email" onChange={handleChange} className="border p-2 w-full mb-2" />
//         <input name="password" type="password" placeholder="Password" onChange={handleChange} className="border p-2 w-full mb-2" />

//         <button className="bg-green-600 text-white w-full p-2">Login</button>

//         <p className="text-sm mt-3 text-center">
//           Don’t have an account?{" "}
//           <Link to="/register" className="text-blue-600">Register</Link>
//         </p>
//       </form>
//     </div>
//   );
// }
import { useState } from "react";
import { loginUser } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser(form);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/home");
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center relative">

      {/* 🌍 Background Image */}
      <img
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        alt="travel"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* 🌑 Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* 🔥 Card */}
      <div className="relative z-10 backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8 w-[360px] text-white">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-2">
          🌍 Travel Login
        </h2>

        <p className="text-center text-sm text-white/80 mb-6">
          Discover your next adventure 🚎
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />

          {/* Button */}
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-300 shadow-lg">
            Login
          </button>

          {/* Link */}
          <p className="text-sm text-center text-white/80">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-300 font-semibold underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}