import { useState } from "react";
import { isAuthed } from "./auth";
import { Site } from "./Site";
import { Login } from "./Login";

export function App() {
  const [authed, setAuthedState] = useState(isAuthed);

  if (!authed) {
    return <Login onSuccess={() => setAuthedState(true)} />;
  }

  return <Site />;
}
