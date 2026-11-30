// Auswahl als Kacheln (technisch: Radio-Buttons in einer Fieldset-Gruppe).
// Tastatur: Tab in die Gruppe, Pfeiltasten zum Wechseln – wie bei normalen Radio-Buttons.
export default function ChoicePicker(props) {
  return (
    <fieldset className="level-picker">
      <legend>{props.legend}</legend>
      <div className="level-options">
        {props.options.map(function (o) {
          const id = props.name + "-" + o.id;
          return (
            <div key={o.id} className="level-option">
              <input
                type="radio"
                name={props.name}
                id={id}
                value={o.id}
                checked={props.value === o.id}
                aria-describedby={id + "-desc"}
                onChange={function () { props.onChange(o.id); }}
              />
              <label htmlFor={id}>
                <span className="level-name">{o.label}</span>
                <span className="level-desc" id={id + "-desc"}>{o.description}</span>
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
