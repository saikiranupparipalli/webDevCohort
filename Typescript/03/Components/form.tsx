import { useState } from "react";

interface formType {
  onSubmit(info: { name: string; email: string }): void;
}

export function Form({ onSubmit }: formType) {
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit({ name: username, email });
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>enter your name: </label>
      <input
        value={username}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setUsername(e.target.value)
        }
      />
      <br />
      {/* email */}
      <label>enter your email: </label>
      <input
        value={email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setEmail(e.target.value)
        }
      />
      <br />
      <button type="submit">submit</button>
    </form>
  );
}
