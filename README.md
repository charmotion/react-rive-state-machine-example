# React Rive state machine example

A working **React + Rive** example: switch Rive animations from React state. One `.riv` file per character, one number called `mood`, and the character blends between 10 animations. Shown two ways: with Rive's **Data Binding hooks** (`useViewModelInstanceNumber`) and with classic **state machine inputs** (`useStateMachineInput`).

**[Live demo](https://charmotion.github.io/react-rive-state-machine-example/)** · Vite + React 19 + TypeScript · `@rive-app/react-canvas` 4.43

<img src="docs/screenshot.png" width="640" alt="React demo: a sign-up form drives a Rive fox character, which looks sad after an invalid email">

## Quick answer

```tsx
import { useEffect } from "react";
import { useRive, useViewModel, useViewModelInstance, useViewModelInstanceNumber } from "@rive-app/react-canvas";

export function Mascot({ mood }: { mood: number }) {
  const { rive, RiveComponent } = useRive({
    src: "/characters/kiko.riv",
    stateMachines: "CharacterViewModelMachine",
    autoplay: true,
  });
  const viewModel = useViewModel(rive, { name: "Character" });
  const instance = useViewModelInstance(viewModel, { useDefault: true, rive }); // `rive` binds it
  const { setValue } = useViewModelInstanceNumber("mood", instance);

  useEffect(() => {
    if (instance) setValue(mood);
  }, [instance, mood, setValue]);

  return <RiveComponent style={{ width: 320, height: 320 }} />;
}
```

Then render `<Mascot mood={isLoading ? 5 : 0} />` and let React state decide.

## Run it

```bash
git clone https://github.com/charmotion/react-rive-state-machine-example
cd react-rive-state-machine-example
npm install
npm run dev
```

## What is in `src/`

| File | Shows |
|---|---|
| [`Mascot.tsx`](src/Mascot.tsx) | Data Binding: `useRive` + `useViewModel` + `useViewModelInstance` + `useViewModelInstanceNumber` / `Boolean` |
| [`MascotWithInputs.tsx`](src/MascotWithInputs.tsx) | Classic inputs: `useRive` + `useStateMachineInput` |
| [`SignupDemo.tsx`](src/SignupDemo.tsx) | Real app state (typing, sending, done, failed) mapped to moods |
| [`moods.ts`](src/moods.ts) | The mood numbers and character list |

## Questions this repo answers

### How do I change a Rive animation when React state changes?

Keep the animation choice in React state and write it to the file in a `useEffect`. With Data Binding:

```tsx
const { setValue } = useViewModelInstanceNumber("mood", instance);
useEffect(() => { if (instance) setValue(MOODS[mood]); }, [instance, mood, setValue]);
```

With a state machine input:

```tsx
const moodInput = useStateMachineInput(rive, "CharacterStateMachine", "mood", 0);
useEffect(() => { if (moodInput) moodInput.value = MOODS[mood]; }, [moodInput, mood]);
```

Both are in this repo and render side by side in the demo.

### Why does my state machine input or view model instance come back null?

They only exist after the file has loaded, so the hooks return `null` on the first renders. Guard on them (`if (moodInput)`, `if (instance)`) and list them in the effect's dependencies so the effect runs again when they arrive. Also check the names: state machine, input, view model and property names are case sensitive and must match the Rive editor.

### Data Binding hooks or `useStateMachineInput`?

Rive recommends Data Binding for new work. A view model can hold numbers, booleans, strings, colors, enums, triggers, images and lists, and you get typed hooks for each (`useViewModelInstanceString`, `useViewModelInstanceTrigger`, ...). Inputs are simpler and work with older files. These character files ship both (`CharacterViewModelMachine` and `CharacterStateMachine`) with the same names, so you can compare.

### How do I switch to a different .riv file?

`useRive` loads its file once. Remount the component with a `key`:

```tsx
<Mascot key={character} character={character} mood={mood} />
```

### Where do I put the .riv file in Vite or Create React App?

In `public/`, then reference it by URL (`/characters/kiko.riv`). This repo prefixes `import.meta.env.BASE_URL` so it also works under the GitHub Pages sub path.

### How do I hide the extra effects?

Set the boolean property `accents` to `false` (`useViewModelInstanceBoolean("accents", instance)`). It hides the small accents such as Z z z while sleeping or the thinking dots.

## The characters

Owly, Gummo and Kiko come from [free-rive-mascots](https://github.com/charmotion/free-rive-mascots). Every file has the same contract, so you can swap one for another without code changes.

| `mood` | Animation | | `mood` | Animation |
|:---:|---|---|:---:|---|
| 0 | idle | | 5 | loading |
| 1 | happy | | 6 | listening |
| 2 | wave | | 7 | talking |
| 3 | thinking | | 8 | sleeping |
| 4 | sad | | 9 | attention |

- View model `Character`: number `mood`, boolean `accents`
- State machines: `CharacterViewModelMachine` (Data Binding), `CharacterStateMachine` (inputs `mood`, `accents`), `LaunchStateMachine` (plays an intro once, then idles)

## More examples

- [rive-data-binding-example](https://github.com/charmotion/rive-data-binding-example): Data Binding in plain JavaScript, no build step
- [animated-ai-chatbot-avatar](https://github.com/charmotion/animated-ai-chatbot-avatar): a React chat avatar that listens, thinks and talks
- [swiftui-mascot-example](https://github.com/charmotion/swiftui-mascot-example): SwiftUI and Xcode
- Rive docs: [React runtime](https://rive.app/docs/runtimes/react/react) and [Data Binding](https://rive.app/docs/runtimes/data-binding)

## License

Code: MIT ([LICENSE](LICENSE)). Characters (`public/characters/*.riv`): CC BY 4.0 ([LICENSE-CHARACTERS](LICENSE-CHARACTERS)). Credit them as "Mascot by Charmotion (charmotion.app)".

---

Want your own character like these? They were made with [Charmotion](https://charmotion.app), which turns one character image into a Rive file with this view model, the state machines, React code and videos. Not affiliated with Rive.
