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
    conceptCount: {
      displayName: 'ConceptCount';
      multiplicity: false;
      nullable: false;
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    specVersion: {
      displayName: 'SpecVersion';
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
   * Runs validation checks on the Kotoba S-form specification and updates the validatedAt timestamp.
   */
  export interface Params {
    readonly conceptCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked: ActionParam.PrimitiveType<'boolean'>;

    readonly specVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs validation checks on the Kotoba S-form specification and updates the validatedAt timestamp.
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
 * Runs validation checks on the Kotoba S-form specification and updates the validatedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} conceptCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isLocked
 * @param {ActionParam.PrimitiveType<"string">} specVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateKotobaSpec extends ActionDefinition<validateKotobaSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateKotobaSpec';
    description: 'Runs validation checks on the Kotoba S-form specification and updates the validatedAt timestamp.';
    displayName: 'Validate Kotoba Specification';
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
