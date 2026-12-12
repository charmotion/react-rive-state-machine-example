import { useState } from "react";
import { Mascot } from "./Mascot";
import { MascotWithInputs } from "./MascotWithInputs";
import { SignupDemo } from "./SignupDemo";
import { CHARACTERS, MOOD_NAMES, MOODS, type Character, type Mood } from "./moods";

export function App() {
  const [character, setCharacter] = useState<Character>("kiko");
  const [mood, setMood] = useState<Mood>("idle");
  const [accents, setAccents] = useState(true);

  return (
    <main>
      <h1>React Rive state machine example</h1>
      <p className="lede">
        Switch Rive animations from React state. One <code>.riv</code> per character, one number called <code>mood</code>, and
        the character blends between 10 animations. Shown with the Data Binding hooks and with classic state machine inputs.
      </p>

      <div className="pick" role="group" aria-label="Character">
        {CHARACTERS.map((c) => (
          <button key={c} aria-pressed={c === character} onClick={() => setCharacter(c)}>
            {c[0].toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>

      <section className="card">
        <h2>Driven by app state</h2>
        <p className="muted">Type, submit, fail or succeed: the form's status picks the mood.</p>
        <SignupDemo character={character} />
      </section>

      <section className="card">
        <h2>Every mood, two ways</h2>
        <div className="pick" role="group" aria-label="Mood">
          {MOOD_NAMES.map((m) => (
            <button key={m} aria-pressed={m === mood} onClick={() => setMood(m)}>
              {MOODS[m]} {m}
            </button>
          ))}
          <button aria-pressed={accents} onClick={() => setAccents((a) => !a)}>
            accents: {String(accents)}
          </button>
        </div>
        <div className="pair">
          <figure>
            <Mascot key={character} character={character} mood={mood} accents={accents} size={240} />
            <figcaption>
              <strong>Data Binding</strong>
              <code>useViewModelInstanceNumber("mood", instance)</code>
            </figcaption>
          </figure>
          <figure>
            <MascotWithInputs key={character} character={character} mood={mood} size={240} />
            <figcaption>
              <strong>State machine input</strong>
              <code>useStateMachineInput(rive, "CharacterStateMachine", "mood")</code>
            </figcaption>
          </figure>
        </div>
      </section>

      <footer>
        Source on <a href="https://github.com/charmotion/react-rive-state-machine-example">GitHub</a>. Code MIT, characters CC
        BY 4.0 from <a href="https://github.com/charmotion/free-rive-mascots">free-rive-mascots</a>. Characters made with{" "}
        <a href="https://charmotion.app">Charmotion</a>, which turns your own character image into a Rive file like these. Not
        affiliated with Rive.
      </footer>
    </main>
  );
}
