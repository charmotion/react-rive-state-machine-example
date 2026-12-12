import { useEffect } from "react";
import { useRive, useStateMachineInput } from "@rive-app/react-canvas";
import { MOODS, rivUrl, type Character, type Mood } from "./moods";

const MACHINE = "CharacterStateMachine";

/**
 * Classic state machine input version, for comparison.
 * Same file, a second state machine that takes a number input `mood`.
 * Use this pattern for older files or runtimes without Data Binding.
 */
export function MascotWithInputs({ character = "kiko", mood, size = 320 }: { character?: Character; mood: Mood; size?: number }) {
  const { rive, RiveComponent } = useRive({
    src: rivUrl(character),
    stateMachines: MACHINE,
    autoplay: true,
  });

  const moodInput = useStateMachineInput(rive, MACHINE, "mood", MOODS[mood]);

  useEffect(() => {
    if (moodInput) moodInput.value = MOODS[mood];
  }, [moodInput, mood]);

  return <RiveComponent role="img" aria-label={`${character}, ${mood}`} style={{ width: size, height: size }} />;
}
