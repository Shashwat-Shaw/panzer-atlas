type ArchivalPlate = {
  id: string
  imageUrl: string
  caption: string
  date?: string
  creator?: string
  source?: string
  rights?: string
}

type ArchivalPlateGalleryProps = {
  plates: ArchivalPlate[]
}

export default function ArchivalPlateGallery({
  plates,
}: ArchivalPlateGalleryProps) {
  return (
    <section className="archival-section">
      <div className="archival-gallery-heading">
        <div>
          <p className="eyebrow">VISUAL RECORD</p>
          <h2>Archival Plate Gallery</h2>
        </div>

        <span>{plates.length} PLATES</span>
      </div>

      {plates.length === 0 ? (
        <div className="archival-gallery-empty">
          <span>ARCHIVAL RECORD PENDING</span>
          <p>
            Verified photographs, technical illustrations, and historical
            documentation will be added after source verification.
          </p>
        </div>
      ) : (
        <div className="archival-gallery-grid">
          {plates.map((plate, index) => (
            <figure className="archival-plate" key={plate.id}>
              <div className="archival-plate-image">
                <img src={plate.imageUrl} alt={plate.caption} />
              </div>

              <figcaption>
                <span className="archival-plate-number">
                  FIG. {String(index + 1).padStart(3, '0')}
                </span>

                <p>{plate.caption}</p>

                {(plate.date || plate.creator) && (
                  <div className="archival-plate-details">
                    {plate.date && <span>{plate.date}</span>}
                    {plate.creator && <span>{plate.creator}</span>}
                  </div>
                )}

                {(plate.source || plate.rights) && (
                  <div className="archival-plate-attribution">
                    {plate.source && <span>SOURCE: {plate.source}</span>}
                    {plate.rights && <span>RIGHTS: {plate.rights}</span>}
                  </div>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  )
}