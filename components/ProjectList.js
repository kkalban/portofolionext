import ProjectCard from './ProjectCard'

const projects = [
  {
    id: 1,
    title: 'Projet 1',
    description: 'Description du projet 1',
    image: '/project-placeholder-1.jpg'
  },
  {
    id: 2,
    title: 'Projet 2',
    description: 'Description du projet 2',
    image: '/project-placeholder-2.jpg'
  },
  {
    id: 3,
    title: 'Projet 3',
    description: 'Description du projet 3',
    image: '/project-placeholder-3.jpg'
  }
]

export default function ProjectList() {
  return (
    <section>
      <h2>Mes projets</h2>
      <div>
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
