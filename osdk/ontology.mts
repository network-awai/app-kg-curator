import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-kg-curator under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKgT0Graph = defineObject({
  apiName: "KgT0Graph",
  displayName: "Knowledge Graph T0",
  pluralDisplayName: "Knowledge Graph T0s",
  description: "A versioned knowledge graph artifact produced by the AIUEOS WASM compilation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphId: str(),
    waveNumber: int(),
    compiledAt: ts(),
    nodeCount: int(),
    edgeCount: int(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Binary Artifact",
  pluralDisplayName: "WASM Binary Artifacts",
  description: "A compiled WebAssembly binary produced from the AIUEOS knowledge graph source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    fileName: str(),
    byteSize: int(),
    sha256Digest: str(),
    buildTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaSpec = defineObject({
  apiName: "KotodamaSpec",
  displayName: "Kotodama S-Form Specification",
  pluralDisplayName: "Kotodama S-Form Specifications",
  description: "A Kotodama S-form specification document governing ontology and data constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specId: str(),
    format: str(),
    conceptCount: int(),
    lastModified: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParityTestSuite = defineObject({
  apiName: "ParityTestSuite",
  displayName: "Parity Test Suite",
  pluralDisplayName: "Parity Test Suites",
  description: "A collection of tests verifying equivalence between source knowledge graph and compiled WASM output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteId: str(),
    testCount: int(),
    passRate: dbl(),
    lastRunAt: ts(),
    allPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record tracking schema or data migration between knowledge graph versions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    fromVersion: str(),
    toVersion: str(),
    executedAt: ts(),
    isReversible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationManifest = defineObject({
  apiName: "PublicationManifest",
  displayName: "Publication Manifest",
  pluralDisplayName: "Publication Manifests",
  description: "A manifest documenting the publication of a WASM artifact and its provenance chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestId: str(),
    publishedAt: ts(),
    provenanceChainLength: int(),
    isSigned: bool(),
    targetAppview: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCompiledFromGraph = defineLink({
  apiName: "compiledFromGraph",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "sourceGraphs",
      displayName: "sourceGraphs",
      pluralDisplayName: "sourceGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKgT0Graph,
    metadata: {
      apiName: "compiledArtifacts",
      displayName: "compiledArtifacts",
      pluralDisplayName: "compiledArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedBySpec = defineLink({
  apiName: "governedBySpec",
  one: {
    object: objKgT0Graph,
    metadata: {
      apiName: "governingSpecs",
      displayName: "governingSpecs",
      pluralDisplayName: "governingSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaSpec,
    metadata: {
      apiName: "governedGraphs",
      displayName: "governedGraphs",
      pluralDisplayName: "governedGraphs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatedBySuite = defineLink({
  apiName: "validatedBySuite",
  one: {
    object: objKgT0Graph,
    metadata: {
      apiName: "testSuites",
      displayName: "testSuites",
      pluralDisplayName: "testSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParityTestSuite,
    metadata: {
      apiName: "validatedGraphs",
      displayName: "validatedGraphs",
      pluralDisplayName: "validatedGraphs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigratedFromVersion = defineLink({
  apiName: "migratedFromVersion",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "sourceGraphs",
      displayName: "sourceGraphs",
      pluralDisplayName: "sourceGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKgT0Graph,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublishedInManifest = defineLink({
  apiName: "publishedInManifest",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "publicationManifests",
      displayName: "publicationManifests",
      pluralDisplayName: "publicationManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationManifest,
    metadata: {
      apiName: "publishedArtifacts",
      displayName: "publishedArtifacts",
      pluralDisplayName: "publishedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCompileWasmArtifact = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "compile-wasm-artifact",
  displayName: "Compile WASM Artifact",
  description: "Trigger compilation of a knowledge graph source into a WASM binary artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    fileName: reqStr(),
    byteSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishGraphVersion = defineCreateObjectAction({
  objectType: objKgT0Graph,
  apiName: "publish-graph-version",
  displayName: "Publish Graph Version",
  description: "Mark a knowledge graph version as published and available in the appview.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphId: reqStr(),
    waveNumber: reqInt(),
    compiledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunParityTests = defineCreateObjectAction({
  objectType: objParityTestSuite,
  apiName: "run-parity-tests",
  displayName: "Run Parity Tests",
  description: "Execute the parity test suite against the current WASM artifact and source graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suiteId: reqStr(),
    testCount: reqInt(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotodamaSpec = defineCreateObjectAction({
  objectType: objKotodamaSpec,
  apiName: "validate-kotodama-spec",
  displayName: "Validate Kotodama Spec",
  description: "Run schema and invariant validation against a Kotodama S-form specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specId: reqStr(),
    format: reqStr(),
    conceptCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "execute-migration",
  displayName: "Execute Migration",
  description: "Apply a schema or data migration between two knowledge graph versions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    fromVersion: reqStr(),
    toVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignPublicationManifest = defineCreateObjectAction({
  objectType: objPublicationManifest,
  apiName: "sign-publication-manifest",
  displayName: "Sign Publication Manifest",
  description: "Cryptographically sign a publication manifest to establish provenance integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestId: reqStr(),
    publishedAt: reqTs(),
    provenanceChainLength: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
