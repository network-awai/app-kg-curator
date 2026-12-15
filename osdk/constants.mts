export const REPO_FULL_NAME = "network-awai/app-kg-curator" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-kg-curator-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appkgcurator" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppKgCurator" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Knowledge Graph Curator" as const;
export const ONTOLOGY_SUMMARY = "Ontology for curating, publishing, and verifying knowledge graphs produced by AIUEOS WASM pipelines and Kotodama S-form specifications." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-kg-curator-osdk/1" as const;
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
  "ParityTestSuite": "entityId",
  "MigrationRecord": "entityId",
  "PublicationManifest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "compile-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "entityId"
  },
  "publish-graph-version": {
    "objectType": "KgT0Graph",
    "primaryKey": "entityId"
  },
  "run-parity-tests": {
    "objectType": "ParityTestSuite",
    "primaryKey": "entityId"
  },
  "validate-kotodama-spec": {
    "objectType": "KotodamaSpec",
    "primaryKey": "entityId"
  },
  "execute-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "sign-publication-manifest": {
    "objectType": "PublicationManifest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
