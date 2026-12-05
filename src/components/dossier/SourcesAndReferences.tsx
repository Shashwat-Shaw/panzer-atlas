
export type SourceReference = {
  id: string
  title: string
  author?: string
  publisher?: string
  sourceType: string
  sourceClass?: string
  publicationDate?: string
  accessedAt?: string
  url?: string
  notes?: string
}

type SourcesAndReferencesProps = {
  sources: SourceReference[]
}

export default function SourcesAndReferences({
  sources,
}: SourcesAndReferencesProps) {
  return (
    <section className="sources-section">
      <div className="sources-heading">
        <div>
          <p className="eyebrow">RESEARCH REGISTER</p>
          <h2>Sources &amp; Historical References</h2>
        </div>

        <span>{sources.length} REFERENCES</span>
      </div>

      {sources.length === 0 ? (
        <div className="sources-empty">
          <span>REFERENCE REGISTER PENDING</span>
          <p>
            Bibliographic records, institutional collections, archival
            documents, and historical research references will be added
            after source verification.
          </p>
        </div>
      ) : (
        <div className="sources-list">
          {sources.map((source, index) => (
            <article className="source-entry" key={source.id}>
              <div className="source-entry-number">
                REF. {String(index + 1).padStart(3, '0')}
              </div>

              <div className="source-entry-content">
                <div className="source-entry-top">
                  <span className="source-type">
                    {source.sourceType}
                  </span>

                  {source.sourceClass && (
                    <span className="source-class">
                      {source.sourceClass}
                    </span>
                  )}
                </div>

                <h3>{source.title}</h3>

                {(source.author || source.publisher) && (
                  <p className="source-publication">
                    {source.author && <span>{source.author}</span>}
                    {source.author && source.publisher && (
                      <span className="source-separator">·</span>
                    )}
                    {source.publisher && <span>{source.publisher}</span>}
                  </p>
                )}

                {(source.publicationDate || source.accessedAt) && (
                  <div className="source-dates">
                    {source.publicationDate && (
                      <span>
                        PUBLISHED: {source.publicationDate}
                      </span>
                    )}

                    {source.accessedAt && (
                      <span>
                        ACCESSED: {source.accessedAt}
                      </span>
                    )}
                  </div>
                )}

                {source.notes && (
                  <p className="source-notes">{source.notes}</p>
                )}

                {source.url ? (
                  <a
                    href={source.url}
                    className="source-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    VIEW REFERENCE ↗
                  </a>
                ) : (
                  <span className="source-no-link">
                    BIBLIOGRAPHIC REFERENCE
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
