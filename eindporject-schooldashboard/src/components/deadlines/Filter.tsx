import "../ui/Tabgroep.css";
import "./Filter.css";

interface FilterOptie<T extends string> {
  waarde: T;
  label: string;
}

interface FilterProps<T extends string> {
  legende: string;
  naam: string;
  opties: FilterOptie<T>[];
  geselecteerd: T;
  onChange: (waarde: T) => void;
}

/** Filter als <fieldset> met radioknoppen. */
export default function Filter<T extends string>({ legende, naam, opties, geselecteerd, onChange }: FilterProps<T>) {
  return (
    <fieldset className="filter">
      <legend className="visually-hidden">{legende}</legend>
      <div className="tabgroep">
        {opties.map((optie) => (
          <label key={optie.waarde} className="tab">
            <input
              type="radio"
              name={naam}
              value={optie.waarde}
              checked={optie.waarde === geselecteerd}
              onChange={() => onChange(optie.waarde)}
              className="visually-hidden"
            />
            {optie.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
