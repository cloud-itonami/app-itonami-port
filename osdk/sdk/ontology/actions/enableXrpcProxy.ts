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
    activatedAt: {
      displayName: 'ActivatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proxyEnabled: {
      displayName: 'ProxyEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestTimeoutMs: {
      displayName: 'RequestTimeoutMs';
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
    upstreamEndpoint: {
      displayName: 'UpstreamEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Activates the XRPC proxy service for AT Protocol request mediation.
   */
  export interface Params {
    readonly activatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly proxyEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestTimeoutMs: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly upstreamEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates the XRPC proxy service for AT Protocol request mediation.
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
 * Activates the XRPC proxy service for AT Protocol request mediation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} proxyEnabled
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} requestTimeoutMs
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} upstreamEndpoint
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enableXrpcProxy extends ActionDefinition<enableXrpcProxy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enableXrpcProxy';
    description: 'Activates the XRPC proxy service for AT Protocol request mediation.';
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
