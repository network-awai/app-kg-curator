<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-kg-curator — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-kg-curator-v1`
- **Display Name**: AIUEOS Knowledge Graph Curator
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kgCuratorAiueosToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kgCuratorAiueosToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KgT0Graph` (PK: `entityId`) — Root knowledge graph artifact compiled from aiueos/kg-t0.edn EDN source into WASM binary.
- `WasmArtifact` (PK: `entityId`) — Compiled WebAssembly binary produced from the knowledge graph EDN source, with provenance tracking.
- `KotodamaSpec` (PK: `entityId`) — Kotodama S-form ontology specification governing knowledge graph schema constraints and validation rules.
- `MigrationRecord` (PK: `entityId`) — Record of a knowledge graph schema migration executed via the migration.edn pipeline.
- `ParityTestSuite` (PK: `entityId`) — Collection of parity tests validating equivalence between EDN source and WASM-compiled graph output.
- `PublicationManifest` (PK: `entityId`) — Signed manifest recording the publication of a graph version to the distribution registry.
