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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8690 under ADR-2608130100 and ADR-0093.",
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

export const objEncounterIntake = defineObject({
  apiName: "EncounterIntake",
  displayName: "Encounter Intake",
  pluralDisplayName: "Encounter Intakes",
  description: "A patient encounter record capturing intake details for an allied-health service session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patientRef: str(),
    intakeTimestamp: ts(),
    chiefComplaint: str(),
    triageLevel: int(),
    consentObtained: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPractitionerCredential = defineObject({
  apiName: "PractitionerCredential",
  displayName: "Practitioner Credential",
  pluralDisplayName: "Practitioner Credentials",
  description: "Credential record for a licensed allied-health practitioner including registration status and specialty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    practitionerName: str(),
    licenseNumber: str(),
    specialty: str(),
    licenseExpiry: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "An allied-health regulatory assessment evaluating compliance of a service delivery against ISIC 8690 requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    findingsSummary: str(),
    remediationRequired: bool(),
    isicCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentSession = defineObject({
  apiName: "TreatmentSession",
  displayName: "Treatment Session",
  pluralDisplayName: "Treatment Sessions",
  description: "A record of an individual treatment or therapy session administered to a patient.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionStart: ts(),
    sessionEnd: ts(),
    durationMinutes: int(),
    therapistRef: str(),
    outcomeNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceDeliveryPhase = defineObject({
  apiName: "ServiceDeliveryPhase",
  displayName: "Service Delivery Phase",
  pluralDisplayName: "Service Delivery Phases",
  description: "A phase within the allied-health service delivery pipeline, tracking progression through intake, assessment, and treatment stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    phaseStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceLedgerEntry = defineObject({
  apiName: "GovernanceLedgerEntry",
  displayName: "Governance Ledger Entry",
  pluralDisplayName: "Governance Ledger Entrys",
  description: "An immutable audit-ledger entry recording a governance action or decision within the allied-health service pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    decisionRationale: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEncounterHasSession = defineLink({
  apiName: "encounterHasSession",
  one: {
    object: objEncounterIntake,
    metadata: {
      apiName: "treatmentSessions",
      displayName: "treatmentSessions",
      pluralDisplayName: "treatmentSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentSession,
    metadata: {
      apiName: "parentEncounter",
      displayName: "parentEncounter",
      pluralDisplayName: "parentEncounter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionDeliveredBy = defineLink({
  apiName: "sessionDeliveredBy",
  one: {
    object: objTreatmentSession,
    metadata: {
      apiName: "deliveredSessions",
      displayName: "deliveredSessions",
      pluralDisplayName: "deliveredSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPractitionerCredential,
    metadata: {
      apiName: "practitioner",
      displayName: "practitioner",
      pluralDisplayName: "practitioner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEncounterInPhase = defineLink({
  apiName: "encounterInPhase",
  one: {
    object: objEncounterIntake,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceDeliveryPhase,
    metadata: {
      apiName: "parentEncounter",
      displayName: "parentEncounter",
      pluralDisplayName: "parentEncounter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseAssessedBy = defineLink({
  apiName: "phaseAssessedBy",
  one: {
    object: objServiceDeliveryPhase,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "assessedPhase",
      displayName: "assessedPhase",
      pluralDisplayName: "assessedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentLedgerEntry = defineLink({
  apiName: "assessmentLedgerEntry",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceLedgerEntry,
    metadata: {
      apiName: "sourceAssessment",
      displayName: "sourceAssessment",
      pluralDisplayName: "sourceAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterEncounterIntake = defineCreateObjectAction({
  objectType: objEncounterIntake,
  apiName: "register-encounter-intake",
  displayName: "Register Encounter Intake",
  description: "Create a new encounter intake record with patient reference, chief complaint, and consent verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patientRef: reqStr(),
    intakeTimestamp: reqTs(),
    chiefComplaint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPractitionerCredential = defineCreateObjectAction({
  objectType: objPractitionerCredential,
  apiName: "verify-practitioner-credential",
  displayName: "Verify Practitioner Credential",
  description: "Validate a practitioner's license status and expiry against regulatory requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    practitionerName: reqStr(),
    licenseNumber: reqStr(),
    specialty: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "conduct-regulatory-assessment",
  displayName: "Conduct Regulatory Assessment",
  description: "Perform a compliance assessment of allied-health service delivery against ISIC 8690 standards.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    complianceScore: reqDbl(),
    findingsSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTreatmentSession = defineCreateObjectAction({
  objectType: objTreatmentSession,
  apiName: "record-treatment-session",
  displayName: "Record Treatment Session",
  description: "Log a completed treatment session with duration, therapist reference, and outcome notes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionStart: reqTs(),
    sessionEnd: reqTs(),
    durationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceServiceDeliveryPhase = defineCreateObjectAction({
  objectType: objServiceDeliveryPhase,
  apiName: "advance-service-delivery-phase",
  displayName: "Advance Service Delivery Phase",
  description: "Transition a service delivery phase from pending to active or completed status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    phaseStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendGovernanceLedgerEntry = defineCreateObjectAction({
  objectType: objGovernanceLedgerEntry,
  apiName: "append-governance-ledger-entry",
  displayName: "Append Governance Ledger Entry",
  description: "Record an immutable audit entry for a governance decision or action within the pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
