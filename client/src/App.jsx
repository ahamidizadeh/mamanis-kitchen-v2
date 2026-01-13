import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [status, setStatus] = useState("Checking backend...");

  const callBackEnd = async () => {
    try {
      const res = await axios.get("/api");
      setStatus(res.data?.message ?? "Backend reachable ✅");
    } catch (err) {
      console.error(err);
      setStatus("Backend not reachable ❌");
    }
  };

  useEffect(() => {
    callBackEnd();
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1>Mamani&apos;s Kitchen v2</h1>
      <p>{status}</p>
    </div>
  );
}
