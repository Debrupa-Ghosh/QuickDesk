import { useState, useEffect } from "react";
import axios from "axios";
export default function ReplyThread({ ticketId }) {
  const [replies, setReplies] = useState([]);
  const [newReply, setNewReply] = useState("");

  useEffect(() => {
    axios.get(`/api/tickets/${ticketId}/replies`).then((res) => setReplies(res.data));
  }, [ticketId]);

  const submitReply = async () => {
    await axios.post(`/api/tickets/${ticketId}/reply`, {
      userId: "user_id",
      message: newReply,
    });
    setNewReply("");
  };

  return (
    <div>
      {replies.map((r) => (
        <div key={r._id}>{r.message}</div>
      ))}
      <textarea onChange={(e) => setNewReply(e.target.value)} value={newReply} />
      <button onClick={submitReply}>Reply</button>
    </div>
  );
}