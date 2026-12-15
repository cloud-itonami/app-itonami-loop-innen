export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-innen" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-innen-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.loopinnenobservation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopInnen" as const;
export const ONTOLOGY_DISPLAY_NAME = "Loop Innen Observation Ontology" as const;
export const ONTOLOGY_SUMMARY = "An append-only ontology for tracking sourced dependency records over human history, capturing entities, contracts, events, incidents, and the causal edges between them as observed through the innen sc" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/loop-innen-observation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DependencyEntity": "entityId",
  "ContractRecord": "contractId",
  "EventObservation": "eventId",
  "IncidentRecord": "incidentId",
  "LedgerEntry": "ledgerEntryId",
  "WorkspaceSnapshot": "snapshotId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-corpus-observation": {
    "objectType": "EventObservation",
    "primaryKey": "eventId"
  },
  "register-dependency-entity": {
    "objectType": "DependencyEntity",
    "primaryKey": "entityId"
  },
  "flag-incident-from-evaluation": {
    "objectType": "IncidentRecord",
    "primaryKey": "incidentId"
  },
  "append-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "capture-workspace-snapshot": {
    "objectType": "WorkspaceSnapshot",
    "primaryKey": "snapshotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
