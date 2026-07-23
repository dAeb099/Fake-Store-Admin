import React, { useState } from "react";
import { toast } from "react-toastify";
import Footer from "./Footer";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const api = "https://fakestoreapi.com/auth/login";

  const handleSubmit = (e) => {
    e.preventDefault();
    e.nativeEvent.submitter.textContent = "...";
    e.nativeEvent.submitter.disabled = true;
    fetch(api, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: username,
        password: password,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        
        localStorage.setItem("access_to_fake_store", data.token);
        toast.success("Successful! Redirecting to the dashboard...")
      })
      .catch((err) => {
        console.error(err);
        toast.error("Check your credentials and internet connection and try again.")
      });
  };

  return (
    <>
      <div className="flex justify-between bg-purple-400 w-240 rounded-2xl m-auto mt-15 p-10">
        <img
          src="https://fakestoreapi.com/icons/intro.svg"
          alt="Intro"
          width={"480px"}
        />
        <form
          onSubmit={handleSubmit}
          className="flex flex-col justify-center items-center gap-2.5 p-10 w-180 rounded-2xl"
        >
          <h1 className="font-bold text-4xl">Log in</h1>
          <input
            type="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username..."
            className="flex px-3 py-1 border rounded-2xl bg-purple-200 text-xs"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password..."
            className="flex px-3 py-1 border rounded-2xl bg-purple-200 text-xs"
          />
          <button
            type="submit"
            className="px-5 py-1 bg-purple-200 rounded-2xl border"
          >
            Submit
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default Login;
