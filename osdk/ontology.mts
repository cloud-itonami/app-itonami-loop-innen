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
  description: "Common governed interface for cloud-itonami/app-itonami-loop-innen under ADR-2608130100 and ADR-0093.",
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

export const objDependencyEntity = defineObject({
  apiName: "DependencyEntity",
  displayName: "Dependency Entity",
  pluralDisplayName: "Dependency Entitys",
  description: "A node in the sourced dependency graph representing an entity whose contracts and events are tracked over historical time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityLabel: str(),
    entityCategory: str(),
    firstObserved: ts(),
    observationCount: int(),
    contractId: str(),
    eventId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractRecord = defineObject({
  apiName: "ContractRecord",
  displayName: "Contract Record",
  pluralDisplayName: "Contract Records",
  description: "A formal or informal agreement, obligation, or binding relationship between two dependency entities, sourced from corpus evidence.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractSummary: str(),
    bindingStrength: dbl(),
    sourceCorpusDate: ts(),
    isVerified: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEventObservation = defineObject({
  apiName: "EventObservation",
  displayName: "Event Observation",
  pluralDisplayName: "Event Observations",
  description: "A discrete event or occurrence captured from the observation corpora, representing a moment in the dependency history.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    eventDescription: str(),
    eventTimestamp: ts(),
    sourceCorpusFile: str(),
    confidenceScore: dbl(),
    incidentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentRecord = defineObject({
  apiName: "IncidentRecord",
  displayName: "Incident Record",
  pluralDisplayName: "Incident Records",
  description: "An anomaly, failure, or notable disruption in the dependency graph, flagged during the evaluate-decide cycle.",
  primaryKeyPropertyApiName: "incidentId",
  titlePropertyApiName: "incidentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    incidentId: str(),
    incidentSeverity: str(),
    cascadeDepth: int(),
    detectedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only record in the loop-innen evidence ledger, capturing one full cycle of observe-evaluate-decide-act-record.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    cycleTimestamp: ts(),
    corporaIngested: int(),
    entitiesTouched: int(),
    reportSummary: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkspaceSnapshot = defineObject({
  apiName: "WorkspaceSnapshot",
  displayName: "Workspace Snapshot",
  pluralDisplayName: "Workspace Snapshots",
  description: "A point-in-time capture of the workspace state, used to track changes across observation cycles and support historical slicing.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    snapshotDate: ts(),
    snapshotLabel: str(),
    changeCount: int(),
    isBaseline: bool(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasContract = defineLink({
  apiName: "entityHasContract",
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
      apiName: "entity",
      displayName: "entity",
      pluralDisplayName: "entity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractInvolvesEntity = defineLink({
  apiName: "contractInvolvesEntity",
  one: {
    object: objContractRecord,
    metadata: {
      apiName: "involvedEntities",
      displayName: "involvedEntities",
      pluralDisplayName: "involvedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyEntity,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const linkEventConcernsEntity = defineLink({
  apiName: "eventConcernsEntity",
  one: {
    object: objEventObservation,
    metadata: {
      apiName: "concernedEntities",
      displayName: "concernedEntities",
      pluralDisplayName: "concernedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyEntity,
    metadata: {
      apiName: "event",
      displayName: "event",
      pluralDisplayName: "event",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eventId",
});

export const linkIncidentTriggeredByEvent = defineLink({
  apiName: "incidentTriggeredByEvent",
  one: {
    object: objIncidentRecord,
    metadata: {
      apiName: "triggeringEvents",
      displayName: "triggeringEvents",
      pluralDisplayName: "triggeringEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEventObservation,
    metadata: {
      apiName: "incident",
      displayName: "incident",
      pluralDisplayName: "incident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "incidentId",
});

export const linkLedgerEntryCoversSnapshot = defineLink({
  apiName: "ledgerEntryCoversSnapshot",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "coveredSnapshots",
      displayName: "coveredSnapshots",
      pluralDisplayName: "coveredSnapshots",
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

export const actionIngestCorpusObservation = defineCreateObjectAction({
  objectType: objEventObservation,
  apiName: "ingest-corpus-observation",
  displayName: "Ingest Corpus Observation",
  description: "Creates a new EventObservation record from a parsed corpus file entry, recording the source file and confidence score.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    eventDescription: reqStr(),
    eventTimestamp: reqTs(),
    sourceCorpusFile: reqStr(),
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
  description: "Registers a new dependency entity node in the graph when it is first referenced by corpus evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityLabel: reqStr(),
    entityCategory: reqStr(),
    firstObserved: reqTs(),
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
  displayName: "Flag Incident from Evaluation",
  description: "Creates an IncidentRecord when the innen scoring phase detects a criticality, cascade, or cycle anomaly.",
  status: "active",
  parameterConfiguration: {
    incidentId: reqStr(),
    incidentSeverity: reqStr(),
    cascadeDepth: reqInt(),
    detectedAt: reqTs(),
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
  description: "Appends a new entry to the evidence ledger after a complete observe-evaluate-decide-act cycle.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    cycleTimestamp: reqTs(),
    corporaIngested: reqInt(),
    entitiesTouched: reqInt(),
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
  description: "Records a point-in-time workspace snapshot to support historical slicing and change tracking.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    snapshotDate: reqTs(),
    snapshotLabel: reqStr(),
    changeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
