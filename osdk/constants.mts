export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6419-aus-aba" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.abaindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6419AusAb" as const;
export const ONTOLOGY_DISPLAY_NAME = "ABA Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Australian Banking Association industry self-regulatory rules, compliance facts, and association governance under ISIC 6419 monetary intermediation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aba-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "ComplianceFact": "factId",
  "MemberInstitution": "institutionId",
  "RuleRevision": "revisionId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "publish-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "assert-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "factId"
  },
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "factId"
  },
  "revise-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "suspend-member-institution": {
    "objectType": "MemberInstitution",
    "primaryKey": "institutionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
