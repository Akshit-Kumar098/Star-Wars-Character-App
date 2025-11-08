import React, { useState } from "react";

const DemoLogin = ({ onSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const demoEmail = "akshit@gmail.com";
    const demoPassword = "1234";

    if (email === demoEmail && password === demoPassword) {
      const token = "fake_jwt_token_123";
      sessionStorage.setItem("demo_token", token);
      onSuccess();
    } else {
      setError("Invalid Email or Password");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen px-4 bg-gradient-to-br from-purple-300 to-blue-300">
      <form
        onSubmit={handleLogin}
        className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-sm"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-purple-700">
          Login
        </h2>

        {error && (
          <p className="text-red-600 text-sm text-center mb-3">{error}</p>
        )}

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-3 border rounded-lg mb-4 outline-none focus:ring-2 focus:ring-purple-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-3 border rounded-lg mb-4 outline-none focus:ring-2 focus:ring-purple-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="text-center text-sm mb-4 text-gray-700">
          <p>
            <b>Demo Email</b>: akshit@gmail.com
          </p>
          <p>
            <b>Password</b>: 1234
          </p>
        </div>

        <button
          type="submit"
          className="bg-purple-500 hover:bg-purple-600 transition text-white w-full py-2.5 rounded-lg font-semibold"
        >
          Login
        </button>

        <p className="text-center text-xs text-gray-600 mt-4">
          This is a demo login — no real authentication used.
        </p>
      </form>
    </div>
  );
};

export default DemoLogin;
