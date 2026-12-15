import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyComplianceFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assertionStatus: {
      displayName: 'AssertionStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    evidenceHash: {
      displayName: 'EvidenceHash';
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
    factId: {
      displayName: 'FactId';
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
    institutionId: {
      displayName: 'InstitutionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isDisputed: {
      displayName: 'IsDisputed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    verificationTimestamp: {
      displayName: 'VerificationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Marks a compliance fact as verified after evidence review, updating the confidence score.
   */
  export interface Params {
    readonly assertionStatus: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceHash: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly institutionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isDisputed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationTimestamp: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a compliance fact as verified after evidence review, updating the confidence score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyComplianceFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyComplianceFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a compliance fact as verified after evidence review, updating the confidence score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assertionStatus
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceHash
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [institutionId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isDisputed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationTimestamp
 */
export interface verifyComplianceFact extends ActionDefinition<verifyComplianceFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyComplianceFact';
    description: 'Marks a compliance fact as verified after evidence review, updating the confidence score.';
    displayName: 'Verify Compliance Fact';
    modifiedEntities: {
      ComplianceFact: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyComplianceFact.ParamsDefinition;
    rid: 'ri.action.verify-compliance-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-compliance-fact';

    signatures: verifyComplianceFact.Signatures;
  };
  apiName: 'verifyComplianceFact';
  type: 'action';
  unsanitizedApiName: 'verify-compliance-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyComplianceFact: verifyComplianceFact = {
  apiName: 'verifyComplianceFact',
  type: 'action',
  unsanitizedApiName: 'verify-compliance-fact',
  osdkMetadata: $osdkMetadata,
};
