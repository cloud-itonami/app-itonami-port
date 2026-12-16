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

export const objPortInfrastructure = defineObject({
  apiName: "PortInfrastructure",
  displayName: "Port Infrastructure",
  pluralDisplayName: "Port Infrastructures",
  description: "Represents the provisioned cloud infrastructure backing the Itonami port application, including Wrangler workers, KV namespaces, and networking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wranglerWorkerName: str(),
    provisionedAt: ts(),
    regionCode: str(),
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

export const objClojureScriptBuild = defineObject({
  apiName: "ClojureScriptBuild",
  displayName: "ClojureScript Build",
  pluralDisplayName: "ClojureScript Builds",
  description: "Tracks a compiled ClojureScript artifact produced by shadow-cljs for the port frontend.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildDigest: str(),
    compiledAt: ts(),
    buildSucceeded: bool(),
    bundleSizeBytes: int(),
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

export const objDeploymentEnvironment = defineObject({
  apiName: "DeploymentEnvironment",
  displayName: "Deployment Environment",
  pluralDisplayName: "Deployment Environments",
  description: "Represents a target environment (dev, staging, production) where the port application is deployed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    environmentName: str(),
    isActive: bool(),
    lastDeployedAt: ts(),
    maxConcurrentRuns: int(),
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

export const objXrpcProxyService = defineObject({
  apiName: "XrpcProxyService",
  displayName: "XRPC Proxy Service",
  pluralDisplayName: "XRPC Proxy Services",
  description: "Represents the XRPC proxy layer that mediates AT Protocol calls from the port frontend.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proxyEnabled: bool(),
    upstreamEndpoint: str(),
    requestTimeoutMs: int(),
    activatedAt: ts(),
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

export const objKotobaSpec = defineObject({
  apiName: "KotobaSpec",
  displayName: "Kotoba S-form Specification",
  pluralDisplayName: "Kotoba S-form Specifications",
  description: "Encapsulates the Kotoba S-form ontology specification (OaC) governing domain governance artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specDigest: str(),
    validationPassed: bool(),
    validatedAt: ts(),
    conceptCount: int(),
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

export const objOperatorRunbook = defineObject({
  apiName: "OperatorRunbook",
  displayName: "Operator Runbook",
  pluralDisplayName: "Operator Runbooks",
  description: "Documents the approved operational procedures for managing the port infrastructure lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runbookTitle: str(),
    approvedBy: str(),
    approvedAt: ts(),
    isApproved: bool(),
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

export const linkHostsClojureScriptBuild = defineLink({
  apiName: "hostsClojureScriptBuild",
  one: {
    object: objPortInfrastructure,
    metadata: {
      apiName: "builds",
      displayName: "builds",
      pluralDisplayName: "builds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClojureScriptBuild,
    metadata: {
      apiName: "hostingInfrastructure",
      displayName: "hostingInfrastructure",
      pluralDisplayName: "hostingInfrastructure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploysToEnvironment = defineLink({
  apiName: "deploysToEnvironment",
  one: {
    object: objClojureScriptBuild,
    metadata: {
      apiName: "targetEnvironments",
      displayName: "targetEnvironments",
      pluralDisplayName: "targetEnvironments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentEnvironment,
    metadata: {
      apiName: "deployedBuilds",
      displayName: "deployedBuilds",
      pluralDisplayName: "deployedBuilds",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutesThroughProxy = defineLink({
  apiName: "routesThroughProxy",
  one: {
    object: objPortInfrastructure,
    metadata: {
      apiName: "proxyServices",
      displayName: "proxyServices",
      pluralDisplayName: "proxyServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcProxyService,
    metadata: {
      apiName: "routingInfrastructure",
      displayName: "routingInfrastructure",
      pluralDisplayName: "routingInfrastructure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByKotobaSpec = defineLink({
  apiName: "governedByKotobaSpec",
  one: {
    object: objPortInfrastructure,
    metadata: {
      apiName: "governingSpecs",
      displayName: "governingSpecs",
      pluralDisplayName: "governingSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaSpec,
    metadata: {
      apiName: "governedArtifacts",
      displayName: "governedArtifacts",
      pluralDisplayName: "governedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentedByRunbook = defineLink({
  apiName: "documentedByRunbook",
  one: {
    object: objDeploymentEnvironment,
    metadata: {
      apiName: "runbooks",
      displayName: "runbooks",
      pluralDisplayName: "runbooks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorRunbook,
    metadata: {
      apiName: "documentedEnvironments",
      displayName: "documentedEnvironments",
      pluralDisplayName: "documentedEnvironments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "portInfraP0rt7890ToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "portInfraP0rt7890GovernedRecords",
      displayName: "portInfraP0rt7890GovernedRecords",
      pluralDisplayName: "portInfraP0rt7890GovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPortInfrastructure,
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
  apiName: "portInfraP0rt7890ToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "portInfraP0rt7890DomainItems",
      displayName: "portInfraP0rt7890DomainItems",
      pluralDisplayName: "portInfraP0rt7890DomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPortInfrastructure,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProvisionPortInfra = defineCreateObjectAction({
  objectType: objPortInfrastructure,
  apiName: "provision-port-infra",
  displayName: "Provision Port Infrastructure",
  description: "Provisions new cloud infrastructure for the Itonami port application, creating Wrangler workers and KV namespaces.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wranglerWorkerName: reqStr(),
    provisionedAt: reqTs(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileClojurescriptBuild = defineCreateObjectAction({
  objectType: objClojureScriptBuild,
  apiName: "compile-clojurescript-build",
  displayName: "Compile ClojureScript Build",
  description: "Triggers a shadow-cljs compilation for the port frontend and records the build artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildDigest: reqStr(),
    compiledAt: reqTs(),
    buildSucceeded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployToEnvironment = defineCreateObjectAction({
  objectType: objDeploymentEnvironment,
  apiName: "deploy-to-environment",
  displayName: "Deploy to Environment",
  description: "Deploys a compiled ClojureScript build to the specified target environment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    environmentName: reqStr(),
    isActive: reqBool(),
    lastDeployedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableXrpcProxy = defineCreateObjectAction({
  objectType: objXrpcProxyService,
  apiName: "enable-xrpc-proxy",
  displayName: "Enable XRPC Proxy",
  description: "Activates the XRPC proxy service for AT Protocol request mediation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proxyEnabled: reqBool(),
    upstreamEndpoint: reqStr(),
    requestTimeoutMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotobaSpec = defineCreateObjectAction({
  objectType: objKotobaSpec,
  apiName: "validate-kotoba-spec",
  displayName: "Validate Kotoba Spec",
  description: "Runs Kotoba S-form validation against the OaC specification and records the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specDigest: reqStr(),
    validationPassed: reqBool(),
    validatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveOperatorRunbook = defineCreateObjectAction({
  objectType: objOperatorRunbook,
  apiName: "approve-operator-runbook",
  displayName: "Approve Operator Runbook",
  description: "Approves an operator runbook for use in production deployment procedures.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runbookTitle: reqStr(),
    approvedBy: reqStr(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
