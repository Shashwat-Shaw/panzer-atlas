import { Link } from 'react-router-dom'
import { ArrowUpRight, GitBranch } from 'lucide-react'

export type RelatedVehicle = {
  id: string
  slug: string
  designation: string
  alternateName?: string
  relationshipType:
    | 'development-predecessor'
    | 'development-successor'
    | 'shared-platform'
    | 'variant'
    | 'technical-influence'
    | 'operational-relationship'
  description: string
}

type RelatedVehiclesProps = {
  relationships: RelatedVehicle[]
}

const relationshipLabels: Record<
  RelatedVehicle['relationshipType'],
  string
> = {
  'development-predecessor': 'DEVELOPMENT PREDECESSOR',
  'development-successor': 'DEVELOPMENT SUCCESSOR',
  'shared-platform': 'SHARED PLATFORM',
  variant: 'RELATED VARIANT',
  'technical-influence': 'TECHNICAL INFLUENCE',
  'operational-relationship': 'OPERATIONAL RELATIONSHIP',
}

export default function RelatedVehicles({
  relationships,
}: RelatedVehiclesProps) {
  return (
    <section className="related-section">
      <div className="related-heading">
        <div>
          <p className="eyebrow">HISTORICAL CONNECTIONS</p>
          <h2>Historically Related Vehicles</h2>
        </div>

        <span>{relationships.length} RELATIONSHIPS</span>
      </div>

      {relationships.length === 0 ? (
        <div className="related-empty">
          <GitBranch size={22} strokeWidth={1.4} />

          <span>RELATIONSHIP RECORD PENDING</span>

          <p>
            Historically and technically related vehicles will be listed
            after their development, design, and operational connections
            have been researched and verified.
          </p>
        </div>
      ) : (
        <div className="related-grid">
          {relationships.map((vehicle, index) => (
            <article className="related-card" key={vehicle.id}>
              <div className="related-card-top">
                <span className="related-number">
                  REL. {String(index + 1).padStart(3, '0')}
                </span>

                <span className="related-type">
                  {relationshipLabels[vehicle.relationshipType]}
                </span>
              </div>

              <h3>{vehicle.designation}</h3>

              {vehicle.alternateName && (
                <p className="related-alternate">
                  {vehicle.alternateName}
                </p>
              )}

              <p className="related-description">
                {vehicle.description}
              </p>

              <Link
                to={`/equipment/${vehicle.slug}`}
                className="related-link"
              >
                OPEN DOSSIER
                <ArrowUpRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}