import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enableXrpcProxy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allowedMethods: {
      displayName: 'AllowedMethods';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isProxyEnabled: {
      displayName: 'IsProxyEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHealthCheckAt: {
      displayName: 'LastHealthCheckAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    proxyEndpoint: {
      displayName: 'ProxyEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rateLimitPerMinute: {
      displayName: 'RateLimitPerMinute';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Enables or disables the XRPC proxy service and updates the rate limit configuration.
   */
  export interface Params {
    readonly allowedMethods: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProxyEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHealthCheckAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly proxyEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly rateLimitPerMinute: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables or disables the XRPC proxy service and updates the rate limit configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enableXrpcProxy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enableXrpcProxy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables or disables the XRPC proxy service and updates the rate limit configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowedMethods
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProxyEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHealthCheckAt]
 * @param {ActionParam.PrimitiveType<"string">} proxyEndpoint
 * @param {ActionParam.PrimitiveType<"integer">} rateLimitPerMinute
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enableXrpcProxy extends ActionDefinition<enableXrpcProxy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enableXrpcProxy';
    description: 'Enables or disables the XRPC proxy service and updates the rate limit configuration.';
    displayName: 'Enable XRPC Proxy';
    modifiedEntities: {
      XrpcProxyService: {
        created: true;
        modified: false;
      };
    };
    parameters: enableXrpcProxy.ParamsDefinition;
    rid: 'ri.action.enable-xrpc-proxy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enable-xrpc-proxy';

    signatures: enableXrpcProxy.Signatures;
  };
  apiName: 'enableXrpcProxy';
  type: 'action';
  unsanitizedApiName: 'enable-xrpc-proxy';
  osdkMetadata: typeof $osdkMetadata;
}

export const enableXrpcProxy: enableXrpcProxy = {
  apiName: 'enableXrpcProxy',
  type: 'action',
  unsanitizedApiName: 'enable-xrpc-proxy',
  osdkMetadata: $osdkMetadata,
};
