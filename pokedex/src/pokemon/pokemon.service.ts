import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { isValidObjectId, Model } from 'mongoose';
import { Pokemon } from './entities/pokemon.entity';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class PokemonService {

  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>
  ){}

  async create ( CreatePokemonDto : CreatePokemonDto) {
    CreatePokemonDto.name = CreatePokemonDto.name.toLocaleLowerCase();

    try{

      const pokemon = await this.pokemonModel.create(CreatePokemonDto);
      return pokemon;

    } catch (error: any) {
        this.handleExcepotions(error);
    }
  }


    findAll() {
      return `This action returns all pokemon`;
    }

    async findOne(term: string ) {
      let pokemon: Pokemon | null = null;


      if( !isNaN(+term) ){
        pokemon = await this.pokemonModel.findOne( {number: +term} )
      }

      //mongo ID
      if (!pokemon && isValidObjectId(term)){
        pokemon = await this.pokemonModel.findById(term);
      }

      //name
      if(!pokemon){
        pokemon = await this.pokemonModel.findOne({name: term.toLowerCase().trim()})
      }

      if (!pokemon)
        throw new NotFoundException(`Pokemon with id, name or Number "${term}" not found` ) 

      return pokemon;
    }

    async  update(term: string, updatePokemonDto: UpdatePokemonDto) {
      const pokemon = await this.findOne(term);

      if(updatePokemonDto.name)
        updatePokemonDto.name = updatePokemonDto.name.toLowerCase();

        try {
          await pokemon.updateOne(updatePokemonDto, {new: true});
        return {...pokemon.toJSON(), ...updatePokemonDto};
          
        } catch (error:any) {
          this.handleExcepotions(error);
          }
        }

    async remove(_id: string) {
      // const pokemon = await this.findOne(term);
      // await pokemon.deleteOne();
      const {deletedCount} = await this.pokemonModel.deleteOne( {_id} );
      if(deletedCount === 0){
        throw new BadRequestException (`Pokemon with id "${_id}" not found`)

      }
      return;
    }

    private handleExcepotions (error: any){
          if(error.code === 11000){
            throw new NotFoundException(`The Pokemon exist in db ${ JSON.stringify(error.keyValue) }`)
          }
          console.error(error);
          throw new InternalServerErrorException(`Review server logs for more info`)
    }
}

