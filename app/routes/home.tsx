import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Simple Counter React App" },
    { name: "description", content: "A simple counter app built with React." },
  ];
}

export default function Home() {
  return <Welcome />;
}
