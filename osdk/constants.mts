export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3331" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-333-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.customsclearingpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3331" as const;
export const ONTOLOGY_DISPLAY_NAME = "Customs Clearing & Freight Forwarding Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent customs clearing and freight forwarding practice governed by a Customs Clearing Governor, where a document-handling robot manages clearance documentation and cargo tracking" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/customs-clearing-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClearanceRecord": "entityId",
  "CargoManifest": "entityId",
  "CustomsClearingGovernor": "entityId",
  "ClearanceActor": "entityId",
  "FreightForwardingEngagement": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-clearance-declaration": {
    "objectType": "ClearanceRecord",
    "primaryKey": "entityId"
  },
  "archive-cargo-manifest": {
    "objectType": "CargoManifest",
    "primaryKey": "entityId"
  },
  "gate-high-risk-action": {
    "objectType": "CustomsClearingGovernor",
    "primaryKey": "entityId"
  },
  "propose-clearance-action": {
    "objectType": "ClearanceActor",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
