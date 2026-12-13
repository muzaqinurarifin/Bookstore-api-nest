import { IsNotEmpty, IsString, Max, MaxLength } from "class-validator";

export class CreatePublisherDto {
    @IsNotEmpty({ message: 'Nama penerbit tidak boleh kosong' })
    @IsString()
    @MaxLength(150, {message: 'Nama penerbit tidak boleh lebih dari 100 karakter'})
    name: string;

    
}