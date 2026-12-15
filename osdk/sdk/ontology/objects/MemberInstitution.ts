import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceFact } from './ComplianceFact.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MemberInstitution {
  export type PropertyKeys =
    | 'abnNumber'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'institutionId'
    | 'institutionName'
    | 'isActiveMember'
    | 'joinedDate'
    | 'membershipTier'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly complianceFacts: ComplianceFact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AbnNumber'
     */
    readonly abnNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstitutionId'
     */
    readonly institutionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'InstitutionName'
     */
    readonly institutionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActiveMember'
     */
    readonly isActiveMember: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JoinedDate'
     */
    readonly joinedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MembershipTier'
     */
    readonly membershipTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MemberInstitution, MemberInstitution.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberInstitution.Props = keyof MemberInstitution.Props,
  > = $Osdk.Instance<MemberInstitution, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberInstitution.Props = keyof MemberInstitution.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MemberInstitution extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MemberInstitution';
  primaryKeyApiName: 'institutionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MemberInstitution.ObjectSet;
    props: MemberInstitution.Props;
    linksType: MemberInstitution.Links;
    strictProps: MemberInstitution.StrictProps;
    requiredProps: 'institutionId';
    apiName: 'MemberInstitution';
    description: 'A financial institution that is a member of the Australian Banking Association.';
    displayName: 'Member Institution';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      complianceFacts: $ObjectMetadata.Link<ComplianceFact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'institutionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AbnNumber'
       */
      abnNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstitutionId'
       */
      institutionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstitutionName'
       */
      institutionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActiveMember'
       */
      isActiveMember: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JoinedDate'
       */
      joinedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MembershipTier'
       */
      membershipTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MemberInstitution';
    status: 'ACTIVE';
    titleProperty: 'institutionId';
    type: 'object';
    visibility: undefined;
  };
}

export const MemberInstitution = {
  type: 'object',
  apiName: 'MemberInstitution',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'institutionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MemberInstitution',
  },
} satisfies MemberInstitution & { internalDoNotUseMetadata: { rid: string } } as MemberInstitution;
