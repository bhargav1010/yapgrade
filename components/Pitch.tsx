// One line under the home heading that says what the section is for.
export default function Pitch({ learning = false }: { learning?: boolean }) {
  return <p className="mt-3 text-lg text-muted">{learning ? "Read a short story, listen to it, then say it back." : "Talk for up to two minutes. You get corrections and a better way to say it."}</p>;
}
