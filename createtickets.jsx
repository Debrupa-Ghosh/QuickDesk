import { useState } from "react";
import axios from "axios";
export default function CreateTicket() {
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const createTicket = async () => {
    const userId = "user_id_from_token";
    await axios.post("/api/tickets/create", {
      subject,
      description,
      category,
      userId,
    });
  };

  return (
    <div>
      <input onChange={(e) => setSubject(e.target.value)} placeholder="Subject" />
      <textarea onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      <input onChange={(e) => setCategory(e.target.value)} placeholder="Category" />
      <button onClick={createTicket}>Submit</button>
    </div>
  );
}