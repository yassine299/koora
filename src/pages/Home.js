import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

export default function Home() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "matches"), (snapshot) => {
      setMatches(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  return (
    <div style={{ maxWidth: 1200, margin: "40px auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: 40 }}>⚽ Live Football Matches</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: 20
      }}>
        {matches.map(match => (
          <Link
            key={match.id}
            to={`/match/${match.id}`}
            style={{
              display: "block",
              background: "#1f2937",      // dark card
              color: "#fff",
              padding: 20,
              borderRadius: 12,
              textDecoration: "none",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              transition: "transform 0.2s, box-shadow 0.2s"
            }}
          >
            <div style={{ textAlign: "center" }}>
              <h2 style={{ marginBottom: 10 }}>{match.team1} 🆚 {match.team2}</h2>
              <p style={{ fontSize: 14, opacity: 0.8 }}>Click to watch live</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
