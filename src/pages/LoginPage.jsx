import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/products";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    setErrorMsg("");

    loginUser(username, password)
      .then(function (data) {
        localStorage.setItem("user_token", data.token);
        localStorage.setItem("user_name", username);
        alert("Login Successful!");
        navigate("/shop");
        window.location.reload();
      })
      .catch(function () {
        setErrorMsg("Invalid username or password. Please try again.");
      });
  }

  function togglePassword() {
    if (showPassword === false) {
      setShowPassword(true);
    } else {
      setShowPassword(false);
    }
  }

  let inputType = "password";
  if (showPassword === true) {
    inputType = "text";
  }

  let errorElement = null;
  if (errorMsg !== "") {
    errorElement = (
      <div className="mb-5 rounded bg-red-50 p-3 text-sm font-bold text-red-500">
        {errorMsg}
      </div>
    );
  }

  let currentEyeIcon = <FaEye />;
  if (showPassword === true) {
    currentEyeIcon = <FaEyeSlash />;
  }

  return (
    <div className="mx-auto max-w-md py-6">
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md">
        <div className="bg-gray-900 px-6 py-5">
          <h1 className="text-xl font-bold text-white">
            Login to <span className="text-orange-500">Shop Catalog</span>
          </h1>
        </div>

        <form onSubmit={handleLogin} className="p-6">
          {errorElement}

          <div className="mb-5">
            <label className="mb-2 block text-xs font-bold uppercase text-gray-600">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={function (e) {
                setUsername(e.target.value);
              }}
              required
              className="w-full rounded border border-gray-300 px-4 py-3 text-sm text-gray-800 focus:border-orange-500 focus:outline-none"
              placeholder="e.g. mor_2314"
            />
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-xs font-bold uppercase text-gray-600">
              Password
            </label>

            <div className="relative">
              <input
                type={inputType}
                value={password}
                onChange={function (e) {
                  setPassword(e.target.value);
                }}
                required
                className="w-full rounded border border-gray-300 px-4 py-3 pr-12 text-sm text-gray-800 focus:border-orange-500 focus:outline-none"
                placeholder="e.g. 83r5^_"
              />

              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-3 top-3 text-lg text-gray-400 hover:text-orange-500 focus:outline-none"
              >
                {currentEyeIcon}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded bg-orange-500 py-3 text-base font-bold text-white transition hover:bg-orange-600 active:scale-95"
          >
            Sign In
          </button>

          <p className="mt-4 text-center text-xs text-gray-400">
            Demo: <strong>mor_2314</strong> / <strong>83r5^_</strong>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
