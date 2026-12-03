import "./Segment.css";

export default function Segment({ klaar }: { klaar: boolean }) {
  return <span className={`segment ${klaar ? "segment--klaar" : "segment--open"}`} />;
}
