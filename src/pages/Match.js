import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

export default function Match() {
  const { id } = useParams();
  const [match, setMatch] = useState(null);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "matches", id), (docSnap) => {
      if (docSnap.exists()) setMatch(docSnap.data());
    });
    return () => unsub();
  }, [id]);

  if (!match) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", textAlign: "center" }}>
      <Link to="/" style={{ display: "block", marginBottom: 20 }}>⬅ Back to matches</Link>
      <h2>{match.team1} 🆚 {match.team2}</h2>
      <div style={{ marginTop: 20 }}>
        <iframe
          src={match.link}
          width="100%"
          height="500"
          style={{ border: "none", borderRadius: 10 }}
          allowFullScreen
          title={`${match.team1} vs ${match.team2}`}
        ></iframe>
      </div>
    </div>
  );
}
