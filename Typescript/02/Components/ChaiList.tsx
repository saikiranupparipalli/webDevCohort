import { type Card } from "./Chaicard.tsx";
interface chails {
  items: Card[];
}

function ChaiList({ items }: chails) {
  return (
    <div>
      <article>
        {items.map((c) => (
          <article key={c.id}>
            <p>id: {c.id}</p>
            <p>name:{c.name} </p>
            <p>name:{c.price} </p>
          </article>
        ))}
      </article>
    </div>
  );
}

export default ChaiList;
