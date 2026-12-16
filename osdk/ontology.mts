import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKgT0Graph = defineObject({
  apiName: "KgT0Graph",
  displayName: "Knowledge Graph T0",
  pluralDisplayName: "Knowledge Graph T0s",
  description: "Root knowledge graph artifact compiled from aiueos/kg-t0.edn EDN source into WASM binary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphVersion: str(),
    sourceEdnPath: str(),
    nodeCount: int(),
    edgeCount: int(),
    compiledAt: ts(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Binary Artifact",
  pluralDisplayName: "WASM Binary Artifacts",
  description: "Compiled WebAssembly binary produced from the knowledge graph EDN source, with provenance tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    binarySizeBytes: int(),
    compilerVersion: str(),
    provenanceDigest: str(),
    buildTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaSpec = defineObject({
  apiName: "KotodamaSpec",
  displayName: "Kotodama S-Form Specification",
  pluralDisplayName: "Kotodama S-Form Specifications",
  description: "Kotodama S-form ontology specification governing knowledge graph schema constraints and validation rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specVersion: str(),
    jsonLdPath: str(),
    constraintCount: int(),
    isValidated: bool(),
    lastValidatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "Record of a knowledge graph schema migration executed via the migration.edn pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    fromVersion: str(),
    toVersion: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParityTestSuite = defineObject({
  apiName: "ParityTestSuite",
  displayName: "Parity Test Suite",
  pluralDisplayName: "Parity Test Suites",
  description: "Collection of parity tests validating equivalence between EDN source and WASM-compiled graph output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    testCount: int(),
    passCount: int(),
    failCount: int(),
    lastRunAt: ts(),
    allPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationManifest = defineObject({
  apiName: "PublicationManifest",
  displayName: "Publication Manifest",
  pluralDisplayName: "Publication Manifests",
  description: "Signed manifest recording the publication of a graph version to the distribution registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestDigest: str(),
    signatureAlgorithm: str(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCompilesToWasm = defineLink({
  apiName: "compilesToWasm",
  one: {
    object: objKgT0Graph,
    metadata: {
      apiName: "sourceGraphs",
      displayName: "sourceGraphs",
      pluralDisplayName: "sourceGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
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
      apiName: "governedGraphs",
      displayName: "governedGraphs",
      pluralDisplayName: "governedGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaSpec,
    metadata: {
      apiName: "governingSpecs",
      displayName: "governingSpecs",
      pluralDisplayName: "governingSpecs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigratedFrom = defineLink({
  apiName: "migratedFrom",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKgT0Graph,
    metadata: {
      apiName: "sourceGraph",
      displayName: "sourceGraph",
      pluralDisplayName: "sourceGraph",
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
      apiName: "validatedGraphs",
      displayName: "validatedGraphs",
      pluralDisplayName: "validatedGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParityTestSuite,
    metadata: {
      apiName: "validationSuites",
      displayName: "validationSuites",
      pluralDisplayName: "validationSuites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublishedViaManifest = defineLink({
  apiName: "publishedViaManifest",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "publishedArtifacts",
      displayName: "publishedArtifacts",
      pluralDisplayName: "publishedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationManifest,
    metadata: {
      apiName: "publicationManifests",
      displayName: "publicationManifests",
      pluralDisplayName: "publicationManifests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kgCuratorAiueosToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kgCuratorAiueosGovernedRecords",
      displayName: "kgCuratorAiueosGovernedRecords",
      pluralDisplayName: "kgCuratorAiueosGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKgT0Graph,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kgCuratorAiueosToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kgCuratorAiueosDomainItems",
      displayName: "kgCuratorAiueosDomainItems",
      pluralDisplayName: "kgCuratorAiueosDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKgT0Graph,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCompileWasmArtifact = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "compile-wasm-artifact",
  displayName: "Compile WASM Artifact",
  description: "Compiles the source EDN knowledge graph into a WASM binary artifact with provenance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    binarySizeBytes: reqInt(),
    compilerVersion: reqStr(),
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
  description: "Initiates and tracks a schema migration between knowledge graph versions.",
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

export const actionPublishGraphVersion = defineCreateObjectAction({
  objectType: objPublicationManifest,
  apiName: "publish-graph-version",
  displayName: "Publish Graph Version",
  description: "Creates a signed publication manifest for a compiled graph version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestDigest: reqStr(),
    signatureAlgorithm: reqStr(),
    publishedAt: reqTs(),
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
  description: "Executes the parity test suite to validate EDN-to-WASM compilation equivalence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suiteName: reqStr(),
    testCount: reqInt(),
    passCount: reqInt(),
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
  description: "Applies a cryptographic signature to the publication manifest using the configured algorithm.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestDigest: reqStr(),
    signatureAlgorithm: reqStr(),
    publishedAt: reqTs(),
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
  description: "Runs S-form constraint validation against the Kotodama specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specVersion: reqStr(),
    jsonLdPath: reqStr(),
    constraintCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
