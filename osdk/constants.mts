export const REPO_FULL_NAME = "cloud-itonami/app-itonami-port" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-port-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPort" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Port Infrastructure Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami port application platform covering port infrastructure, XRPC proxy services, ClojureScript build artifacts, and deployment environments." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-port-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PortInfrastructure": "entityId",
  "XrpcProxyService": "entityId",
  "ClojureScriptBuild": "entityId",
  "DeploymentEnvironment": "entityId",
  "KotobaSpec": "entityId",
  "OperatorRunbook": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-port-infra": {
    "objectType": "PortInfrastructure",
    "primaryKey": "entityId"
  },
  "enable-xrpc-proxy": {
    "objectType": "XrpcProxyService",
    "primaryKey": "entityId"
  },
  "compile-clojurescript-build": {
    "objectType": "ClojureScriptBuild",
    "primaryKey": "entityId"
  },
  "deploy-to-environment": {
    "objectType": "DeploymentEnvironment",
    "primaryKey": "entityId"
  },
  "validate-kotoba-spec": {
    "objectType": "KotobaSpec",
    "primaryKey": "entityId"
  },
  "approve-operator-runbook": {
    "objectType": "OperatorRunbook",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
