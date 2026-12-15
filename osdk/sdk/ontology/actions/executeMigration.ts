import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeMigration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fromVersion: {
      displayName: 'FromVersion';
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
    isReversible: {
      displayName: 'IsReversible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    migrationId: {
      displayName: 'MigrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toVersion: {
      displayName: 'ToVersion';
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
   * Apply a schema or data migration between two knowledge graph versions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fromVersion: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly migrationId: ActionParam.PrimitiveType<'string'>;

    readonly toVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply a schema or data migration between two knowledge graph versions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeMigration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeMigration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply a schema or data migration between two knowledge graph versions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fromVersion
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReversible]
 * @param {ActionParam.PrimitiveType<"string">} migrationId
 * @param {ActionParam.PrimitiveType<"string">} toVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeMigration extends ActionDefinition<executeMigration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeMigration';
    description: 'Apply a schema or data migration between two knowledge graph versions.';
    displayName: 'Execute Migration';
    modifiedEntities: {
      MigrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: executeMigration.ParamsDefinition;
    rid: 'ri.action.execute-migration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-migration';

    signatures: executeMigration.Signatures;
  };
  apiName: 'executeMigration';
  type: 'action';
  unsanitizedApiName: 'execute-migration';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeMigration: executeMigration = {
  apiName: 'executeMigration',
  type: 'action',
  unsanitizedApiName: 'execute-migration',
  osdkMetadata: $osdkMetadata,
};
