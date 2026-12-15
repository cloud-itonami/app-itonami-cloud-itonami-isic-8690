import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyPractitionerCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    licenseExpiry: {
      displayName: 'LicenseExpiry';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenseNumber: {
      displayName: 'LicenseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    practitionerName: {
      displayName: 'PractitionerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specialty: {
      displayName: 'Specialty';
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
   * Validate a practitioner's license status and expiry against regulatory requirements.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly practitionerName: ActionParam.PrimitiveType<'string'>;

    readonly specialty: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate a practitioner's license status and expiry against regulatory requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyPractitionerCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyPractitionerCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate a practitioner's license status and expiry against regulatory requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [licenseExpiry]
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"string">} practitionerName
 * @param {ActionParam.PrimitiveType<"string">} specialty
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyPractitionerCredential extends ActionDefinition<verifyPractitionerCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyPractitionerCredential';
    description: "Validate a practitioner's license status and expiry against regulatory requirements.";
    displayName: 'Verify Practitioner Credential';
    modifiedEntities: {
      PractitionerCredential: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyPractitionerCredential.ParamsDefinition;
    rid: 'ri.action.verify-practitioner-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-practitioner-credential';

    signatures: verifyPractitionerCredential.Signatures;
  };
  apiName: 'verifyPractitionerCredential';
  type: 'action';
  unsanitizedApiName: 'verify-practitioner-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyPractitionerCredential: verifyPractitionerCredential = {
  apiName: 'verifyPractitionerCredential',
  type: 'action',
  unsanitizedApiName: 'verify-practitioner-credential',
  osdkMetadata: $osdkMetadata,
};
