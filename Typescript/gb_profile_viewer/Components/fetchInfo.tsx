import { useState, useEffect } from "react";
import axios from "axios";

interface type {
  login: string;
  avatar_url: string;
}

interface repo {
  id: number;
  html_url: string;
}

export default function FetchInfo() {
  const [state, setState] = useState("");
  const [info, setInfo] = useState<type | undefined>(undefined);
  const [repo, setRepo] = useState<repo[] | []>([]);
  const [label, setLable] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchRepo, setSearchRepo] = useState("");
  function data() {
    let userInput = `https://api.github.com/users`;
    const response = axios.get<type>(`${userInput}/${state}`);
    const repoInfo = axios.get<repo[]>(`${userInput}/${state}/repos`);
    response
      .then((data) => {
        return data.data;
      })
      .then((data) =>
        setInfo({ avatar_url: data.avatar_url, login: data.login }),
      )
      .catch(() => {
        setError("user not found");
        setInfo(undefined);
        setState("");
      });

    repoInfo
      .then((data) => {
        return data.data;
      })
      .then((data) => {
        setRepo(data);
        // console.log(data);
      })
      .catch(() => {
        setError("user not found");
        setRepo([]);
      });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    data();
    setState("");
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Github {"<Login>"}</label>
        <br />
        <input
          placeholder="username"
          id="userip"
          type="text "
          value={state}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setState(e.target.value)
          }
        />
        <br />
        <button onClick={() => setLable(false)} type="submit">
          search
        </button>
      </form>
      {label && <h4>search for the profile</h4>}

      {info && (
        <div>
          <img src={info?.avatar_url}></img>
          <h3>Login: {info?.login}</h3>
          <input
            type="text"
            value={searchRepo}
            onChange={(e) => setSearchRepo(e.target.value)}
            placeholder="search for repos..."
          />

          <ul>
            Repositories:
            {repo
              .filter((e) =>
                e.html_url.toLowerCase().includes(searchRepo.toLowerCase()),
              )
              .map((r) => (
                <li key={r.id}>
                  <a target="_blank" href={r.html_url}>
                    {r.html_url}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      )}
      <h3>{error}</h3>
    </div> //-- root div
  );
}
