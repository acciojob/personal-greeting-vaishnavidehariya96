import { useState } from "react";

function Greeting() {
  const [name, setName] = useState("");

  const handleChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
      />

      {name && <h2>Hello, {name}!</h2>}
    </div>
  );
}

export default Greeting;
