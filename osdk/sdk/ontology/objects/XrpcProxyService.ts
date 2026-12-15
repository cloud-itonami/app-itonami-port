import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PortInfrastructure } from './PortInfrastructure.js';
import type { ClojureScriptBuild } from './ClojureScriptBuild.js';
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

export namespace XrpcProxyService {
  export type PropertyKeys =
    | 'allowedMethods'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isProxyEnabled'
    | 'lastHealthCheckAt'
    | 'proxyEndpoint'
    | 'rateLimitPerMinute'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly hostingInfrastructure: $SingleLinkAccessor<PortInfrastructure>;
    readonly servedBuilds: ClojureScriptBuild.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllowedMethods'
     */
    readonly allowedMethods: $PropType['string'] | undefined;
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
     *   display name: 'IsProxyEnabled'
     */
    readonly isProxyEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHealthCheckAt'
     */
    readonly lastHealthCheckAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProxyEndpoint'
     */
    readonly proxyEndpoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RateLimitPerMinute'
     */
    readonly rateLimitPerMinute: $PropType['integer'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<XrpcProxyService, XrpcProxyService.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof XrpcProxyService.Props = keyof XrpcProxyService.Props,
  > = $Osdk.Instance<XrpcProxyService, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof XrpcProxyService.Props = keyof XrpcProxyService.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface XrpcProxyService extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'XrpcProxyService';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: XrpcProxyService.ObjectSet;
    props: XrpcProxyService.Props;
    linksType: XrpcProxyService.Links;
    strictProps: XrpcProxyService.StrictProps;
    requiredProps: 'entityId';
    apiName: 'XrpcProxyService';
    description: 'Represents the XRPC proxy layer that mediates AT Protocol API calls for the Itonami port application.';
    displayName: 'XRPC Proxy Service';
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
      hostingInfrastructure: $ObjectMetadata.Link<PortInfrastructure, false>;
      servedBuilds: $ObjectMetadata.Link<ClojureScriptBuild, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllowedMethods'
       */
      allowedMethods: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsProxyEnabled'
       */
      isProxyEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHealthCheckAt'
       */
      lastHealthCheckAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProxyEndpoint'
       */
      proxyEndpoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RateLimitPerMinute'
       */
      rateLimitPerMinute: $PropertyDef<'integer', 'nullable', 'single'>;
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
    };
    rid: 'ri.XrpcProxyService';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const XrpcProxyService = {
  type: 'object',
  apiName: 'XrpcProxyService',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.XrpcProxyService',
  },
} satisfies XrpcProxyService & { internalDoNotUseMetadata: { rid: string } } as XrpcProxyService;
