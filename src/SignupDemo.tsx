import { useEffect, useState, type FormEvent } from "react";
import { Mascot } from "./Mascot";
import type { Character, Mood } from "./moods";

type Status = "idle" | "typing" | "sending" | "done" | "failed";

/** The whole trick: map your UI state to a mood. The character follows on its own. */
function moodFor(status: Status): Mood {
  switch (status) {
    case "typing":
      return "listening";
    case "sending":
      return "loading";
    case "done":
      return "happy";
    case "failed":
      return "sad";
    default:
      return "wave";
  }
}

/** Stand-in for your API call. Resolves for a valid-looking email, rejects otherwise. */
function fakeSubscribe(email: string) {
  return new Promise<void>((resolve, reject) =>
    setTimeout(() => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? resolve() : reject(new Error("Invalid email"))), 1600),
  );
}

export function SignupDemo({ character }: { character: Character }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  // After a result, settle back to idle-ish after a few seconds.
  useEffect(() => {
    if (status !== "done" && status !== "failed") return;
    const t = setTimeout(() => setStatus("idle"), 4000);
    return () => clearTimeout(t);
  }, [status]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      await fakeSubscribe(email);
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  }

  const mood = moodFor(status);

  return (
    <div className="signup">
      <Mascot key={character} character={character} mood={mood} size={260} />
      <form onSubmit={onSubmit}>
        <label htmlFor="email">Get the newsletter</label>
        <input
          id="email"
          type="text"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setStatus("typing");
          }}
          onBlur={() => status === "typing" && setStatus("idle")}
        />
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Subscribe"}
        </button>
        <p className="status">
          status <code>{status}</code> → mood <code>{mood}</code>
          {status === "failed" && <span> (try a real-looking address)</span>}
        </p>
      </form>
    </div>
  );
}
