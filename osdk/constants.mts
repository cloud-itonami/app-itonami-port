export const REPO_FULL_NAME = "cloud-itonami/app-itonami-port" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-port-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.portinfrap0rt7890" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPort" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Port Infrastructure" as const;
export const ONTOLOGY_SUMMARY = "Ontology governing the cloud-itonami port application's ClojureScript build pipeline, deployment environments, XRPC proxy services, Kotoba S-form specifications, and operator runbooks." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "portInfraP0rt7890ToRepositoryAnchor",
    "fromObject": "PortInfrastructure",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "portInfraP0rt7890ToCanonicalParent",
    "fromObject": "PortInfrastructure",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/port-infra-p0rt7890-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PortInfrastructure": "entityId",
  "ClojureScriptBuild": "entityId",
  "DeploymentEnvironment": "entityId",
  "XrpcProxyService": "entityId",
  "KotobaSpec": "entityId",
  "OperatorRunbook": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-port-infra": {
    "objectType": "PortInfrastructure",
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
  "enable-xrpc-proxy": {
    "objectType": "XrpcProxyService",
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
