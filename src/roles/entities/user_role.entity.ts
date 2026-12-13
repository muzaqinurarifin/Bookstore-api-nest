import { Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('user_roles')
export class UserRole {
    @PrimaryGeneratedColumn('uuid')
    user_id: string;
    
    @PrimaryGeneratedColumn('uuid')
    role_id: string;
}