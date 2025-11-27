import { Projects } from "../Projects";

export default function ProjectsExample() {
  return <Projects onProjectClick={(p) => console.log("Project clicked:", p.title)} />;
}
