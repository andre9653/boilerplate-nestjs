import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddIsActiveToUsersTable20260116000002 implements MigrationInterface {
  name = 'AddIsActiveToUsersTable20260116000002';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
      ADD COLUMN "is_active" boolean NOT NULL DEFAULT true
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
      DROP COLUMN "is_active"
    `);
  }
}
