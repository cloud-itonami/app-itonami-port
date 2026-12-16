import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateKotobaSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    conceptCount: {
      displayName: 'ConceptCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    specDigest: {
      displayName: 'SpecDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validatedAt: {
      displayName: 'ValidatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationPassed: {
      displayName: 'ValidationPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Runs Kotoba S-form validation against the OaC specification and records the result.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly conceptCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly specDigest: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationPassed: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs Kotoba S-form validation against the OaC specification and records the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateKotobaSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateKotobaSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs Kotoba S-form validation against the OaC specification and records the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} [conceptCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} specDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} validatedAt
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} validationPassed
 */
export interface validateKotobaSpec extends ActionDefinition<validateKotobaSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateKotobaSpec';
    description: 'Runs Kotoba S-form validation against the OaC specification and records the result.';
    displayName: 'Validate Kotoba Spec';
    modifiedEntities: {
      KotobaSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: validateKotobaSpec.ParamsDefinition;
    rid: 'ri.action.validate-kotoba-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-kotoba-spec';

    signatures: validateKotobaSpec.Signatures;
  };
  apiName: 'validateKotobaSpec';
  type: 'action';
  unsanitizedApiName: 'validate-kotoba-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateKotobaSpec: validateKotobaSpec = {
  apiName: 'validateKotobaSpec',
  type: 'action',
  unsanitizedApiName: 'validate-kotoba-spec',
  osdkMetadata: $osdkMetadata,
};
