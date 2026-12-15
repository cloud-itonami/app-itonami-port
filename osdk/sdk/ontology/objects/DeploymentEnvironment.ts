import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ClojureScriptBuild } from './ClojureScriptBuild.js';
import type { OperatorRunbook } from './OperatorRunbook.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DeploymentEnvironment {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'environmentName'
    | 'executionMode'
    | 'governanceStatus'
    | 'isLive'
    | 'lastDeployedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'workerName'
    | 'wranglerAccount';

  export interface Links {
    readonly associatedRunbooks: OperatorRunbook.ObjectSet;
    readonly deployedBuilds: $SingleLinkAccessor<ClojureScriptBuild>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EnvironmentName'
     */
    readonly environmentName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsLive'
     */
    readonly isLive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastDeployedAt'
     */
    readonly lastDeployedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkerName'
     */
    readonly workerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WranglerAccount'
     */
    readonly wranglerAccount: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DeploymentEnvironment, DeploymentEnvironment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeploymentEnvironment.Props = keyof DeploymentEnvironment.Props,
  > = $Osdk.Instance<DeploymentEnvironment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeploymentEnvironment.Props = keyof DeploymentEnvironment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeploymentEnvironment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeploymentEnvironment';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeploymentEnvironment.ObjectSet;
    props: DeploymentEnvironment.Props;
    linksType: DeploymentEnvironment.Links;
    strictProps: DeploymentEnvironment.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DeploymentEnvironment';
    description: 'Represents a deployment environment (dev, staging, production) managed via Wrangler for the Itonami port application.';
    displayName: 'Deployment Environment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      associatedRunbooks: $ObjectMetadata.Link<OperatorRunbook, true>;
      deployedBuilds: $ObjectMetadata.Link<ClojureScriptBuild, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnvironmentName'
       */
      environmentName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsLive'
       */
      isLive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastDeployedAt'
       */
      lastDeployedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkerName'
       */
      workerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WranglerAccount'
       */
      wranglerAccount: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DeploymentEnvironment';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeploymentEnvironment = {
  type: 'object',
  apiName: 'DeploymentEnvironment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeploymentEnvironment',
  },
} satisfies DeploymentEnvironment & { internalDoNotUseMetadata: { rid: string } } as DeploymentEnvironment;
