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

export const objDependencyEntity = defineObject({
  apiName: "DependencyEntity",
  displayName: "Dependency Entity",
  pluralDisplayName: "Dependency Entitys",
  description: "A sourced record of a dependency observed over human history, scored by innen for criticality, cascade, concentration, and cycles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityName: str(),
    sourceCorpus: str(),
    criticalityScore: dbl(),
    cascadeDepth: int(),
    concentrationRatio: dbl(),
    hasCycle: bool(),
    snapshotId: str(),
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

export const objContractRecord = defineObject({
  apiName: "ContractRecord",
  displayName: "Contract Record",
  pluralDisplayName: "Contract Records",
  description: "A record of a contractual or formal agreement between dependency entities, tracked as evidence in the observation loop.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractTitle: str(),
    sourceCorpus: str(),
    bindingStrength: dbl(),
    isEnforceable: bool(),
    signedAt: ts(),
    entityId: str(),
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

export const objEventObservation = defineObject({
  apiName: "EventObservation",
  displayName: "Event Observation",
  pluralDisplayName: "Event Observations",
  description: "A single observed event extracted from a corpus, representing a point-in-time occurrence in the dependency history.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    eventDescription: str(),
    sourceCorpus: str(),
    observationDate: ts(),
    ingestedAt: ts(),
    confidenceScore: dbl(),
    entityId: str(),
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

export const objIncidentRecord = defineObject({
  apiName: "IncidentRecord",
  displayName: "Incident Record",
  pluralDisplayName: "Incident Records",
  description: "An incident flagged from evaluation of dependency observations, indicating a criticality breach or anomaly.",
  primaryKeyPropertyApiName: "incidentId",
  titlePropertyApiName: "incidentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    incidentId: str(),
    incidentSummary: str(),
    severityLevel: str(),
    flaggedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    observationId: str(),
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

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only ledger line recording evidence of a loop cycle execution, ensuring immutable audit trail.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    cycleTimestamp: ts(),
    observationsProcessed: int(),
    incidentsFlagged: int(),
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

export const objWorkspaceSnapshot = defineObject({
  apiName: "WorkspaceSnapshot",
  displayName: "Workspace Snapshot",
  pluralDisplayName: "Workspace Snapshots",
  description: "A point-in-time capture of the workspace state, used to track changes and enable historical slicing.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    snapshotDate: ts(),
    sourceCorpus: str(),
    entityCount: int(),
    changeCount: int(),
    isBaseline: bool(),
    ledgerEntryId: str(),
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

export const linkDependencyHasContract = defineLink({
  apiName: "dependencyHasContract",
  one: {
    object: objDependencyEntity,
    metadata: {
      apiName: "contracts",
      displayName: "contracts",
      pluralDisplayName: "contracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContractRecord,
    metadata: {
      apiName: "dependency",
      displayName: "dependency",
      pluralDisplayName: "dependency",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDependencyObservedByEvent = defineLink({
  apiName: "dependencyObservedByEvent",
  one: {
    object: objDependencyEntity,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEventObservation,
    metadata: {
      apiName: "dependency",
      displayName: "dependency",
      pluralDisplayName: "dependency",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventTriggeredIncident = defineLink({
  apiName: "eventTriggeredIncident",
  one: {
    object: objEventObservation,
    metadata: {
      apiName: "incidents",
      displayName: "incidents",
      pluralDisplayName: "incidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidentRecord,
    metadata: {
      apiName: "triggeringEvent",
      displayName: "triggeringEvent",
      pluralDisplayName: "triggeringEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkLedgerEntryRecordsCycle = defineLink({
  apiName: "ledgerEntryRecordsCycle",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "snapshots",
      displayName: "snapshots",
      pluralDisplayName: "snapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspaceSnapshot,
    metadata: {
      apiName: "ledgerEntry",
      displayName: "ledgerEntry",
      pluralDisplayName: "ledgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkWorkspaceSnapshotCapturesEntities = defineLink({
  apiName: "workspaceSnapshotCapturesEntities",
  one: {
    object: objWorkspaceSnapshot,
    metadata: {
      apiName: "capturedEntities",
      displayName: "capturedEntities",
      pluralDisplayName: "capturedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyEntity,
    metadata: {
      apiName: "snapshot",
      displayName: "snapshot",
      pluralDisplayName: "snapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "loopInnenObservationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "loopInnenObservationGovernedRecords",
      displayName: "loopInnenObservationGovernedRecords",
      pluralDisplayName: "loopInnenObservationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyEntity,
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
  apiName: "loopInnenObservationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "loopInnenObservationDomainItems",
      displayName: "loopInnenObservationDomainItems",
      pluralDisplayName: "loopInnenObservationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyEntity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestCorpusObservation = defineCreateObjectAction({
  objectType: objEventObservation,
  apiName: "ingest-corpus-observation",
  displayName: "Ingest Corpus Observation",
  description: "Ingest a new observation from a corpus file, creating an EventObservation record with source provenance and confidence scoring.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    eventDescription: reqStr(),
    sourceCorpus: reqStr(),
    observationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDependencyEntity = defineCreateObjectAction({
  objectType: objDependencyEntity,
  apiName: "register-dependency-entity",
  displayName: "Register Dependency Entity",
  description: "Register a new dependency entity into the observation record, establishing its identity and initial scoring parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityName: reqStr(),
    sourceCorpus: reqStr(),
    criticalityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagIncidentFromEvaluation = defineCreateObjectAction({
  objectType: objIncidentRecord,
  apiName: "flag-incident-from-evaluation",
  displayName: "Flag Incident From Evaluation",
  description: "Flag an incident based on innen evaluation results, linking the triggering event observation to a new incident record.",
  status: "active",
  parameterConfiguration: {
    incidentId: reqStr(),
    incidentSummary: reqStr(),
    severityLevel: reqStr(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Append a new immutable ledger entry recording the results of a loop cycle execution, including validation digest.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    cycleTimestamp: reqTs(),
    observationsProcessed: reqInt(),
    incidentsFlagged: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureWorkspaceSnapshot = defineCreateObjectAction({
  objectType: objWorkspaceSnapshot,
  apiName: "capture-workspace-snapshot",
  displayName: "Capture Workspace Snapshot",
  description: "Capture a point-in-time snapshot of the workspace state for historical slicing and change tracking.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    snapshotDate: reqTs(),
    sourceCorpus: reqStr(),
    entityCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
