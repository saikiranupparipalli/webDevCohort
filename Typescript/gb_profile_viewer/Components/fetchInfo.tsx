import { useState } from "react";
import axios from "axios";

interface type {
  login: string;
  avatar_url: string;
  repos_url: string;
}
export default function FetchInfo() {
  const [state, setState] = useState("");
  const [info, setInfo] = useState<string | null>(null);

  function data() {
    let userInput = `https://api.github.com/users`;
    const response = axios.get<type>(`${userInput}/${state}`);
    response
      .then((data) => {
        return data.data;
      })
      .then((data) => setInfo(data.avatar_url));
  }
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    data();
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label> enter your name: </label>
        <input
          value={state}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setState(e.target.value)
          }
        />
        <button type="submit">search</button>
        {/* <p>information: {info}</p> */}
        <img src={info}></img>
      </form>
    </div>
  );
}
