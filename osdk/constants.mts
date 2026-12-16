export const REPO_FULL_NAME = "network-awai/app-kg-curator" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-kg-curator-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.kgcuratoraiueos" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppKgCurator" as const;
export const ONTOLOGY_DISPLAY_NAME = "AIUEOS Knowledge Graph Curator" as const;
export const ONTOLOGY_SUMMARY = "Ontology for curating, validating, and publishing WASM-compiled knowledge graph artifacts with Kotodama S-form governance and parity-tested migration pipelines." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kgCuratorAiueosToRepositoryAnchor",
    "fromObject": "KgT0Graph",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kgCuratorAiueosToCanonicalParent",
    "fromObject": "KgT0Graph",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/kg-curator-aiueos-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KgT0Graph": "entityId",
  "WasmArtifact": "entityId",
  "KotodamaSpec": "entityId",
  "MigrationRecord": "entityId",
  "ParityTestSuite": "entityId",
  "PublicationManifest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "compile-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "entityId"
  },
  "execute-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "publish-graph-version": {
    "objectType": "PublicationManifest",
    "primaryKey": "entityId"
  },
  "run-parity-tests": {
    "objectType": "ParityTestSuite",
    "primaryKey": "entityId"
  },
  "sign-publication-manifest": {
    "objectType": "PublicationManifest",
    "primaryKey": "entityId"
  },
  "validate-kotodama-spec": {
    "objectType": "KotodamaSpec",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
