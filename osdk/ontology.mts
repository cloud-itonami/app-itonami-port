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
  description: "Common governed interface for cloud-itonami/app-itonami-port under ADR-2608130100 and ADR-0093.",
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

export const objPortInfrastructure = defineObject({
  apiName: "PortInfrastructure",
  displayName: "Port Infrastructure",
  pluralDisplayName: "Port Infrastructures",
  description: "Represents the foundational infrastructure layer for the Itonami port application, including compute, storage, and networking resources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    infraTier: str(),
    regionCode: str(),
    capacityUnits: int(),
    isActive: bool(),
    lastProvisionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcProxyService = defineObject({
  apiName: "XrpcProxyService",
  displayName: "XRPC Proxy Service",
  pluralDisplayName: "XRPC Proxy Services",
  description: "Represents the XRPC proxy layer that mediates AT Protocol API calls for the Itonami port application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proxyEndpoint: str(),
    allowedMethods: str(),
    rateLimitPerMinute: int(),
    isProxyEnabled: bool(),
    lastHealthCheckAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClojureScriptBuild = defineObject({
  apiName: "ClojureScriptBuild",
  displayName: "ClojureScript Build",
  pluralDisplayName: "ClojureScript Builds",
  description: "Represents a ClojureScript build artifact produced by shadow-cljs for the Itonami port frontend.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildId: str(),
    outputFormat: str(),
    bundleSizeBytes: int(),
    isProduction: bool(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentEnvironment = defineObject({
  apiName: "DeploymentEnvironment",
  displayName: "Deployment Environment",
  pluralDisplayName: "Deployment Environments",
  description: "Represents a deployment environment (dev, staging, production) managed via Wrangler for the Itonami port application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    environmentName: str(),
    wranglerAccount: str(),
    workerName: str(),
    isLive: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaSpec = defineObject({
  apiName: "KotobaSpec",
  displayName: "Kotoba Specification",
  pluralDisplayName: "Kotoba Specifications",
  description: "Represents a Kotoba S-form specification artifact used to define domain governance and ontology constraints for the Itonami port application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specVersion: str(),
    conceptCount: int(),
    isLocked: bool(),
    validatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorRunbook = defineObject({
  apiName: "OperatorRunbook",
  displayName: "Operator Runbook",
  pluralDisplayName: "Operator Runbooks",
  description: "Represents an operator-facing runbook document providing operational procedures for the Itonami port platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runbookTitle: str(),
    procedureCount: int(),
    isApproved: bool(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHostsXrpcProxy = defineLink({
  apiName: "hostsXrpcProxy",
  one: {
    object: objPortInfrastructure,
    metadata: {
      apiName: "hostedProxyServices",
      displayName: "hostedProxyServices",
      pluralDisplayName: "hostedProxyServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcProxyService,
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
      apiName: "governedInfrastructures",
      displayName: "governedInfrastructures",
      pluralDisplayName: "governedInfrastructures",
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
      apiName: "associatedRunbooks",
      displayName: "associatedRunbooks",
      pluralDisplayName: "associatedRunbooks",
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

export const linkProxiesForBuild = defineLink({
  apiName: "proxiesForBuild",
  one: {
    object: objXrpcProxyService,
    metadata: {
      apiName: "servedBuilds",
      displayName: "servedBuilds",
      pluralDisplayName: "servedBuilds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClojureScriptBuild,
    metadata: {
      apiName: "proxyingService",
      displayName: "proxyingService",
      pluralDisplayName: "proxyingService",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProvisionPortInfra = defineCreateObjectAction({
  objectType: objPortInfrastructure,
  apiName: "provision-port-infra",
  displayName: "Provision Port Infrastructure",
  description: "Provisions a new port infrastructure resource with specified tier, region, and capacity allocations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    infraTier: reqStr(),
    regionCode: reqStr(),
    capacityUnits: reqInt(),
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
  description: "Enables or disables the XRPC proxy service and updates the rate limit configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proxyEndpoint: reqStr(),
    allowedMethods: reqStr(),
    rateLimitPerMinute: reqInt(),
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
  description: "Triggers a shadow-cljs compilation for the Itonami port frontend and records the build artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildId: reqStr(),
    outputFormat: reqStr(),
    bundleSizeBytes: reqInt(),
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
  description: "Initiates a deployment of the latest ClojureScript build to the specified Wrangler environment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    environmentName: reqStr(),
    wranglerAccount: reqStr(),
    workerName: reqStr(),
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
  displayName: "Validate Kotoba Specification",
  description: "Runs validation checks on the Kotoba S-form specification and updates the validatedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specVersion: reqStr(),
    conceptCount: reqInt(),
    isLocked: reqBool(),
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
  description: "Marks an operator runbook as approved for operational use and records the approval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runbookTitle: reqStr(),
    procedureCount: reqInt(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
