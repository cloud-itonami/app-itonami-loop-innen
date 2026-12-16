<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-loop-innen — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-innen-v1`
- **Display Name**: Loop Innen Observation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `loopInnenObservationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `loopInnenObservationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DependencyEntity` (PK: `entityId`) — A sourced record of a dependency observed over human history, scored by innen for criticality, cascade, concentration, and cycles.
- `ContractRecord` (PK: `contractId`) — A record of a contractual or formal agreement between dependency entities, tracked as evidence in the observation loop.
- `EventObservation` (PK: `observationId`) — A single observed event extracted from a corpus, representing a point-in-time occurrence in the dependency history.
- `IncidentRecord` (PK: `incidentId`) — An incident flagged from evaluation of dependency observations, indicating a criticality breach or anomaly.
- `LedgerEntry` (PK: `ledgerEntryId`) — An append-only ledger line recording evidence of a loop cycle execution, ensuring immutable audit trail.
- `WorkspaceSnapshot` (PK: `snapshotId`) — A point-in-time capture of the workspace state, used to track changes and enable historical slicing.
