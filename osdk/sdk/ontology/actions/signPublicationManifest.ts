import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace signPublicationManifest {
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
    isSigned: {
      displayName: 'IsSigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provenanceChainLength: {
      displayName: 'ProvenanceChainLength';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetAppview: {
      displayName: 'TargetAppview';
      multiplicity: false;
      nullable: true;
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
   * Cryptographically sign a publication manifest to establish provenance integrity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly provenanceChainLength: ActionParam.PrimitiveType<'integer'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetAppview?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Cryptographically sign a publication manifest to establish provenance integrity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: signPublicationManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<signPublicationManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Cryptographically sign a publication manifest to establish provenance integrity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSigned]
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"integer">} provenanceChainLength
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"string">} [targetAppview]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signPublicationManifest extends ActionDefinition<signPublicationManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signPublicationManifest';
    description: 'Cryptographically sign a publication manifest to establish provenance integrity.';
    displayName: 'Sign Publication Manifest';
    modifiedEntities: {
      PublicationManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: signPublicationManifest.ParamsDefinition;
    rid: 'ri.action.sign-publication-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sign-publication-manifest';

    signatures: signPublicationManifest.Signatures;
  };
  apiName: 'signPublicationManifest';
  type: 'action';
  unsanitizedApiName: 'sign-publication-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const signPublicationManifest: signPublicationManifest = {
  apiName: 'signPublicationManifest',
  type: 'action',
  unsanitizedApiName: 'sign-publication-manifest',
  osdkMetadata: $osdkMetadata,
};
