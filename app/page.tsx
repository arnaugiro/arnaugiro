import AboutParts from "@/components/AboutParts";
import HomePicker from "@/components/HomePicker";
import { getListItems } from "@/lib/content";

export default function Page() {
  return (
    <div className="in">
      <div className="intro">
        <h1>Mambo! I&apos;m Arnau Giró.</h1>
        <p>I build fintech products, mostly in Africa.</p>
        <p>
          Outside work, curiosity and randomness take me from one project to the
          next.
        </p>
      </div>
      <HomePicker
        lists={{
          projects: getListItems("projects"),
          work: getListItems("work"),
          stories: getListItems("stories"),
        }}
        about={<AboutParts />}
      />
    </div>
  );
}
