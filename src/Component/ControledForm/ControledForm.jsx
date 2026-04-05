import React, { useState } from "react";

const ControledForm = () => {
  const [password, setPassword] = useState("");

  const [erorr, setErorr]=
    const handlePasswordOnChange=(e)=>{
        console.log(e.target.value);
        setPassword(e.target.value)
    }
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted");
  };
  return (
    <div>
      <form onSubmit={handleSubmit} className="text-center mt-5 space-x-2">
        <input
          className="bg-base-300 border border-black"
          type="email"
          name="email"
          placeholder="Email"
          id=""
          required
        />
        <input
        onChange={handlePasswordOnChange}
          defaultValue={password}
          className="bg-base-300 border border-black"
          type="password"
          name="password"
          placeholder="Password"
          id=""
          required
        />
        <input className="btn btn-primary" type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default ControledForm;
