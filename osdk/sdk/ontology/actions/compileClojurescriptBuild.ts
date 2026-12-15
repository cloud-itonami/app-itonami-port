import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileClojurescriptBuild {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildId: {
      displayName: 'BuildId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bundleSizeBytes: {
      displayName: 'BundleSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    compiledAt: {
      displayName: 'CompiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isProduction: {
      displayName: 'IsProduction';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outputFormat: {
      displayName: 'OutputFormat';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a shadow-cljs compilation for the Itonami port frontend and records the build artifact.
   */
  export interface Params {
    readonly buildId: ActionParam.PrimitiveType<'string'>;

    readonly bundleSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly compiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProduction?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outputFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a shadow-cljs compilation for the Itonami port frontend and records the build artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileClojurescriptBuild.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileClojurescriptBuild.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a shadow-cljs compilation for the Itonami port frontend and records the build artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildId
 * @param {ActionParam.PrimitiveType<"integer">} bundleSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [compiledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProduction]
 * @param {ActionParam.PrimitiveType<"string">} outputFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileClojurescriptBuild extends ActionDefinition<compileClojurescriptBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileClojurescriptBuild';
    description: 'Triggers a shadow-cljs compilation for the Itonami port frontend and records the build artifact.';
    displayName: 'Compile ClojureScript Build';
    modifiedEntities: {
      ClojureScriptBuild: {
        created: true;
        modified: false;
      };
    };
    parameters: compileClojurescriptBuild.ParamsDefinition;
    rid: 'ri.action.compile-clojurescript-build';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-clojurescript-build';

    signatures: compileClojurescriptBuild.Signatures;
  };
  apiName: 'compileClojurescriptBuild';
  type: 'action';
  unsanitizedApiName: 'compile-clojurescript-build';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileClojurescriptBuild: compileClojurescriptBuild = {
  apiName: 'compileClojurescriptBuild',
  type: 'action',
  unsanitizedApiName: 'compile-clojurescript-build',
  osdkMetadata: $osdkMetadata,
};
