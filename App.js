import ReplyThread from "./pages/replythread";
import AdminPanel from "./pages/adminpanel";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to QuickDesk</h1>

      <h2>Admin Panel</h2>
      <AdminPanel />

      <h2>Reply to Ticket</h2>
      <ReplyThread ticketId="12345" /> {/* Replace with real ID later */}
    </div>
  );
}

export default App;
