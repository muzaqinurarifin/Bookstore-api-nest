import { Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('role_permissions')
export class RolePermission {
  @PrimaryGeneratedColumn('uuid')
  role_id: string;

  @PrimaryGeneratedColumn('uuid')
  permission_id: string;
}
