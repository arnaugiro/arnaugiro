import Arrow from "./Arrow";

const PARTS = [
  {
    title: "I've lived in",
    color: "yellow",
    steps: ["Barcelona", "Buenos Aires", "London", "Nairobi", "Kilifi", "Kampala"],
  },
  {
    title: "I've worked as",
    color: "blue",
    steps: [
      "shop assistant",
      "waiter",
      "cashier",
      "copywriter",
      "product manager",
      "product analytics",
      "lead product manager",
      "head of product",
    ],
    now: "founder",
  },
  {
    title: "For fun",
    color: "pink",
    steps: ["jiu-jitsu and anything in/on/by\u00a0the\u00a0sea"],
  },
];

/** Keeps the arrow next to the last word, so a line never starts with an arrow. */
function Step({ text }: { text: string }) {
  const words = text.split(" ");
  const last = words.pop();
  return (
    <>
      {words.length > 0 && words.join(" ") + " "}
      <span className="together">
        {last} <Arrow />
      </span>{" "}
    </>
  );
}

export default function AboutParts() {
  return (
    <>
      {PARTS.map(({ title, color, steps, now }) => (
        <section key={title} className={`part ${color}`}>
          <h2>{title}</h2>
          <p>
            {steps.map((step, i) =>
              now || i < steps.length - 1 ? <Step key={step} text={step} /> : step
            )}
            {now && (
              <span className="together">
                <mark>{now}</mark> <small>now</small>
              </span>
            )}
          </p>
        </section>
      ))}
    </>
  );
}
