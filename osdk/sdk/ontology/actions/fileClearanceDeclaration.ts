import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileClearanceDeclaration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declarationNumber: {
      displayName: 'DeclarationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dutyValueCeiling: {
      displayName: 'DutyValueCeiling';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    filingTimestamp: {
      displayName: 'FilingTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFiled: {
      displayName: 'IsFiled';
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
  };

  /**
   * Files a customs declaration for a clearance record. If the duty value exceeds the registered ceiling, the action is gated and requires human sign-off by the Customs Clearing Govern
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationNumber: ActionParam.PrimitiveType<'string'>;

    readonly dutyValueCeiling: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFiled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Files a customs declaration for a clearance record. If the duty value exceeds the registered ceiling, the action is gated and requires human sign-off by the Customs Clearing Govern
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileClearanceDeclaration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileClearanceDeclaration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Files a customs declaration for a clearance record. If the duty value exceeds the registered ceiling, the action is gated and requires human sign-off by the Customs Clearing Govern
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} declarationNumber
 * @param {ActionParam.PrimitiveType<"double">} dutyValueCeiling
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} filingTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFiled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileClearanceDeclaration extends ActionDefinition<fileClearanceDeclaration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileClearanceDeclaration';
    description: 'Files a customs declaration for a clearance record. If the duty value exceeds the registered ceiling, the action is gated and requires human sign-off by the Customs Clearing Govern';
    displayName: 'File Clearance Declaration';
    modifiedEntities: {
      ClearanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileClearanceDeclaration.ParamsDefinition;
    rid: 'ri.action.file-clearance-declaration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-clearance-declaration';

    signatures: fileClearanceDeclaration.Signatures;
  };
  apiName: 'fileClearanceDeclaration';
  type: 'action';
  unsanitizedApiName: 'file-clearance-declaration';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileClearanceDeclaration: fileClearanceDeclaration = {
  apiName: 'fileClearanceDeclaration',
  type: 'action',
  unsanitizedApiName: 'file-clearance-declaration',
  osdkMetadata: $osdkMetadata,
};
