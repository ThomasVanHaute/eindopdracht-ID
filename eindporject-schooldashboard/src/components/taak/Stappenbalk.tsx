import type { Stap } from "../../types";
import Segment from "./Segment";
import "./Stappenbalk.css";

export default function Stappenbalk({ stappen }: { stappen: Stap[] }) {
  const klaar = stappen.filter((s) => s.done).length;
  return (
    <div
      className="stappenbalk"
      role="progressbar"
      aria-label="Voortgang stappen"
      aria-valuemin={0}
      aria-valuemax={stappen.length}
      aria-valuenow={klaar}
      aria-valuetext={`${klaar} van ${stappen.length} stappen klaar`}
    >
      {stappen.map((stap) => (
        <Segment key={stap.id} klaar={stap.done} />
      ))}
    </div>
  );
}
