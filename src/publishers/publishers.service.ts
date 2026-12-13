import { Injectable } from '@nestjs/common';
import {Publisher} from './entities/publisher.entity.js';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class PublishersService {
  // tambahkan repo
  constructor(
    @InjectRepository(Publisher)
    private readonly publisherRepository: Repository<Publisher>,
  ) {}

    // menamilpilkan data
    async findAll(): Promise<Publisher[]> {
        return await this.publisherRepository.find({
          order: {createdAt: 'DESC'}
      });
    }

    // menyimpan data
    

  // menampilkan data by id

  // mengupdate data by id

  // menghapus data by id
}
