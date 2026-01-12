import { useState } from "react";

export default function Contact2() {
  const [data, setData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://script.google.com/macros/s/AKfycbxv_NZkqj8wr-1Chhz8JG6vFtrIUM1imq6OKv23runFoRjiuyVlOInyL7_cE59vCccxog/exec", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const result = await res.json();
      alert(result.status === "success" ? "Sent!" : "Error");
      setData({ name: "", email: "", message: "" });

    } catch {
      alert("Failed to send");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={data.name} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={data.email} onChange={handleChange} required />
      <textarea name="message" placeholder="Message" value={data.message} onChange={handleChange} required />
      <button type="submit">Send</button>
    </form>
  );
}
