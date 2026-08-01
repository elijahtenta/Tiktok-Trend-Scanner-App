import TrendScanner from "./TrendScanner.jsx";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(180deg, #100410 0%, #180420 100%)",
        padding: "2rem 1rem",
      }}
    >
      <TrendScanner />
    </div>
  );
}
