import type { Route } from "./+types/home";
import Menu from "../menu/menu";
import Portfolio from "../portfolio/portfolio";
import Contact from "../contact/contact";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Katie Kisiel" },
    { name: "description", content: "Portfolio site for Katie Kisiel" },
  ];
}

export default function() {
    return <div>
        <Menu />
        <Portfolio type="piece" />
        <Contact />
    </div>;
}
