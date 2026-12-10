# Arhiplus OS — Photo and Video Workflow

## Objective
Create a repeatable, rights-aware process for property and project media. Preserve every original. Edited files are derivatives and must never silently replace source files.

## Intake
1. Create or select the property/project record.
2. Upload original photos and videos to the controlled media archive.
3. Record capture date, creator/source, related record, and rights/permission status.
4. Keep original filename and archive reference.
5. Mark unknown rights as restricted; do not publish until permission is verified.

## Processing stages
1. **Quality check:** detect blur, duplicates, poor exposure, wrong orientation, private documents, people/number plates, and accidental location-sensitive details.
2. **Photo correction:** crop/straighten, exposure, white balance, lens correction, and restrained enhancement. Never remove defects or alter the physical state of a property in a misleading way.
3. **Video edit:** stabilize, trim, correct exposure/audio, add approved branding and captions, export channel-specific versions.
4. **Floor plans / 3D:** use measured drawings and verified dimensions as the authoritative source. AI-generated staging or visualizations must be labeled as illustrative. A 3D model cannot be treated as a measured survey merely because it was inferred from photos.
5. **Review:** compare derivative against original and verify that material facts are unchanged.
6. **Approval:** agent/authorized project lead approves the exact derivative and caption.
7. **Publication:** only publish approved assets to channels whose terms and integration method have been verified.

## File naming
Use non-personal identifiers:
- `PROPERTY-ID_original_YYYYMMDD_001.ext`
- `PROPERTY-ID_edited_v01_channel.ext`
- `PROJECT-ID_render_YYYYMMDD_v01.ext`

Do not include client names, phone numbers, identity numbers, parcel owner names, or addresses in public filenames.

## Minimum metadata
Use `schemas/media-asset.schema.json`: original archive ID, derived IDs, record link, rights status, edit status, publication status, approver, and notes.

## Quality and legal controls
- Keep originals immutable and retain a link from every derivative to its source.
- Do not invent views, room dimensions, finishes, amenities, sunlight, access, or surroundings.
- Virtual staging must be labeled clearly.
- Obtain permission for interior photography and identifiable people.
- Remove sensitive metadata from public derivatives where appropriate; retain originals in the controlled archive.
- Publication approval applies to a specific version, not to future edits.
- Never upload identity documents, contracts, keys/access codes, or private correspondence to an image enhancement service without a reviewed data-processing and privacy basis.

## Pilot acceptance
- Import 10 fictional/sample assets.
- Confirm originals remain retrievable.
- Create photo and video derivatives.
- Confirm rights and approval states block publication when missing.
- Verify export and restore of originals plus metadata.
