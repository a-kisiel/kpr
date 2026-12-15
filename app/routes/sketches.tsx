import type { Route } from "./+types/home";
import Menu from "../menu/menu";
import Sketches from "../sketches/sketches";
import Contact from "../contact/contact";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Katie Kisiel" },
    { name: "description", content: "Katie Kisiel's miscellaneous sketches" },
  ];
}

export default function() {
    return <div>
        <Menu />
        <Sketches />
        <Contact />
    </div>;
}
