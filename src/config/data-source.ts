import { DataSource } from 'typeorm';
import { config } from 'dotenv';

// Membaca variabel dari berkas .env
config();

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'supersecretpassword',
  database: process.env.DB_DATABASE || 'harkat_store_db',

  // Lokasi berkas entitas hasil kompilasi TypeScript
  entities: ['dist/**/*.entity.js'],

  // Folder penyimpanan berkas migrasi
  migrations: ['dist/migrations/*.js'],

  // Wajib bernilai false agar migrasi memegang kendali penuh!
  synchronize: false,
});
