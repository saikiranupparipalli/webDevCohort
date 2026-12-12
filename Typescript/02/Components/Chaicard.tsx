import { useState } from "react";

export interface Card {
  id: number
  name: string;
  price: number;
}
interface chaiTypes {
  name: string;
  price: number;
  isSpecial?: boolean;
}
function Chaicard({ name, price, isSpecial = true }: chaiTypes) {
  const [special, setSpecial] = useState("specail");
  return (
    <div>
      <article>
        <p> name: {name}</p>
        <p> price: {price}</p>
        <p> isSpecial: {isSpecial ? special : "undefined"}</p>
        {/* {isSpecial && special} */}
      </article>
    </div>
  );
}

export default Chaicard;
