import ProjectCard from '../Components/ProjectCard';

export default function Projects() {
const projects = [
  {
    id: 1,
    name: "Website Redesign",
    status: "In Progress",
    deadline: "2025-09-20",
  },
  {
    id: 2,
    name: "Mobile App UI",
    status: "Completed",
    deadline: "2025-08-30",
  },
  {
    id: 3,
    name: "Marketing Landing Page",
    status: "Pending",
    deadline: "2025-09-15",
  },
  {
    id: 4,
    name: "E-commerce Backend",
    status: "In Progress",
    deadline: "2025-09-25",
  },
  {
    id: 5,
    name: "SEO Optimization",
    status: "Completed",
    deadline: "2025-08-28",
  },
  {
    id: 6,
    name: "Social Media Integration",
    status: "Pending",
    deadline: "2025-09-18",
  },
];


  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </div>
  );
}
