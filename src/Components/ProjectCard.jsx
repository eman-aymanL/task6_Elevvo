export default function ProjectCard({ project }) {
  const statusColors = {
    "Completed": "bg-green-100 text-green-800",
    "In Progress": "bg-yellow-100 text-yellow-800",
    "Pending": "bg-red-100 text-red-800",
  };

  return (
    <div className="bg-white dark:bg-gray-200 p-6 rounded shadow hover:scale-105 transition-transform">
      <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
      <span className={`px-2 py-1 rounded text-sm font-medium ${statusColors[project.status]}`}>
        {project.status}
      </span>
      <p className="mt-2 text-gray-500 dark:text-gray-900">Deadline: {project.deadline}</p>
    </div>
  );
}
