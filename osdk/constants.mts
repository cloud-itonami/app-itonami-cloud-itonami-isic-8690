export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8690" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-869-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.alliedhealthencounter" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8690" as const;
export const ONTOLOGY_DISPLAY_NAME = "Allied Health Encounter Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for allied-health encounter intake, practitioner credential screening, regulatory assessment, and treatment-session administration within ISIC Rev.5 8690 (Other human health activities)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/allied-health-encounter-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EncounterIntake": "entityId",
  "PractitionerCredential": "entityId",
  "RegulatoryAssessment": "entityId",
  "TreatmentSession": "entityId",
  "ServiceDeliveryPhase": "entityId",
  "GovernanceLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-encounter-intake": {
    "objectType": "EncounterIntake",
    "primaryKey": "entityId"
  },
  "verify-practitioner-credential": {
    "objectType": "PractitionerCredential",
    "primaryKey": "entityId"
  },
  "conduct-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "record-treatment-session": {
    "objectType": "TreatmentSession",
    "primaryKey": "entityId"
  },
  "advance-service-delivery-phase": {
    "objectType": "ServiceDeliveryPhase",
    "primaryKey": "entityId"
  },
  "append-governance-ledger-entry": {
    "objectType": "GovernanceLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
