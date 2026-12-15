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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3331 under ADR-2608130100 and ADR-0093.",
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

export const objClearanceRecord = defineObject({
  apiName: "ClearanceRecord",
  displayName: "Clearance Record",
  pluralDisplayName: "Clearance Records",
  description: "A customs clearance document set filed by the document-handling robot for a specific shipment, tracked under the governor's duty-value ceiling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    declarationNumber: str(),
    dutyValueCeiling: dbl(),
    filingTimestamp: ts(),
    isFiled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCargoManifest = defineObject({
  apiName: "CargoManifest",
  displayName: "Cargo Manifest",
  pluralDisplayName: "Cargo Manifests",
  description: "A physical cargo manifest describing the goods in a shipment, filed and tracked by the document-handling robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestNumber: str(),
    totalWeightKg: dbl(),
    originPort: str(),
    destinationPort: str(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustomsClearingGovernor = defineObject({
  apiName: "CustomsClearingGovernor",
  displayName: "Customs Clearing Governor",
  pluralDisplayName: "Customs Clearing Governors",
  description: "The independent governance entity that gates high-risk and safety-critical actions such as customs declarations exceeding the duty-value ceiling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorLevel: str(),
    signOffRequired: bool(),
    lastGateTimestamp: ts(),
    activeGateCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClearanceActor = defineObject({
  apiName: "ClearanceActor",
  displayName: "Clearance Actor",
  pluralDisplayName: "Clearance Actors",
  description: "The actor that proposes customs clearance actions on behalf of the practice, operating under governor supervision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorRole: str(),
    proposedActionCount: int(),
    lastProposalTimestamp: ts(),
    isSupervised: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFreightForwardingEngagement = defineObject({
  apiName: "FreightForwardingEngagement",
  displayName: "Freight Forwarding Engagement",
  pluralDisplayName: "Freight Forwarding Engagements",
  description: "A business engagement between the practice and a trading entity for customs clearing and freight forwarding services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tradingEntityName: str(),
    serviceTier: str(),
    engagementStart: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a governance decision, action proposal, or robot execution event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    isImmutable: bool(),
    chainHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClearanceRecordForEngagement = defineLink({
  apiName: "clearanceRecordForEngagement",
  one: {
    object: objClearanceRecord,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFreightForwardingEngagement,
    metadata: {
      apiName: "clearanceRecords",
      displayName: "clearanceRecords",
      pluralDisplayName: "clearanceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCargoManifestInClearanceRecord = defineLink({
  apiName: "cargoManifestInClearanceRecord",
  one: {
    object: objCargoManifest,
    metadata: {
      apiName: "clearanceRecord",
      displayName: "clearanceRecord",
      pluralDisplayName: "clearanceRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClearanceRecord,
    metadata: {
      apiName: "cargoManifests",
      displayName: "cargoManifests",
      pluralDisplayName: "cargoManifests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorSupervisesActor = defineLink({
  apiName: "governorSupervisesActor",
  one: {
    object: objCustomsClearingGovernor,
    metadata: {
      apiName: "supervisedActors",
      displayName: "supervisedActors",
      pluralDisplayName: "supervisedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClearanceActor,
    metadata: {
      apiName: "supervisingGovernor",
      displayName: "supervisingGovernor",
      pluralDisplayName: "supervisingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProposedActionForRecord = defineLink({
  apiName: "actorProposedActionForRecord",
  one: {
    object: objClearanceActor,
    metadata: {
      apiName: "clearanceRecords",
      displayName: "clearanceRecords",
      pluralDisplayName: "clearanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClearanceRecord,
    metadata: {
      apiName: "proposingActor",
      displayName: "proposingActor",
      pluralDisplayName: "proposingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryForGovernorDecision = defineLink({
  apiName: "auditEntryForGovernorDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustomsClearingGovernor,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFileClearanceDeclaration = defineCreateObjectAction({
  objectType: objClearanceRecord,
  apiName: "file-clearance-declaration",
  displayName: "File Clearance Declaration",
  description: "Files a customs declaration for a clearance record. If the duty value exceeds the registered ceiling, the action is gated and requires human sign-off by the Customs Clearing Govern",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    declarationNumber: reqStr(),
    dutyValueCeiling: reqDbl(),
    filingTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveCargoManifest = defineCreateObjectAction({
  objectType: objCargoManifest,
  apiName: "archive-cargo-manifest",
  displayName: "Archive Cargo Manifest",
  description: "Triggers the document-handling robot to physically archive a cargo manifest and update its archival status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestNumber: reqStr(),
    totalWeightKg: reqDbl(),
    originPort: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateHighRiskAction = defineCreateObjectAction({
  objectType: objCustomsClearingGovernor,
  apiName: "gate-high-risk-action",
  displayName: "Gate High-Risk Action",
  description: "Evaluates whether a proposed action exceeds the governor's safety-critical threshold and either approves or blocks it, recording the decision in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorLevel: reqStr(),
    signOffRequired: reqBool(),
    lastGateTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeClearanceAction = defineCreateObjectAction({
  objectType: objClearanceActor,
  apiName: "propose-clearance-action",
  displayName: "Propose Clearance Action",
  description: "Submits a new action proposal from the clearance actor for governor review, incrementing the actor's proposed action count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorRole: reqStr(),
    proposedActionCount: reqInt(),
    lastProposalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Computes the chain hash for a new audit ledger entry and seals it as immutable, linking it to the previous entry in the ledger chain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    isImmutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
