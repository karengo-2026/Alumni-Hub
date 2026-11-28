import type { Resource } from '../../models/resource.ts'

interface Props {
  resources: Resource[]
}

export default function ResourceList({ resources }: Props) {
  return (
    // <ul>
    //   {resources.map((resource) => (
    //     <li key={resource.id}>
    //       <span>{resource.type}: </span>
    //       <a href={resource.url} target="_blank" rel="noopener noreferrer">
    //         {resource.title}
    //       </a>
    //     </li>
    //   ))}
    // </ul>
    <div className="flex flex-col gap-3">
      {resources.map((resource) => (
        <a
          key={resource.id}
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="row"
        >
          <span className={`pill pill-${resource.type.toLowerCase()}`}>
            {resource.type}
          </span>
          <span className="row-title">{resource.title}</span>
          <span className="row-description">View it here →</span>
        </a>
      ))}
    </div>
  )
}
