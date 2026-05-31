import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema()
export class Pokemon extends Document{
    @Prop({
        unique: true,
        index: true,
    })
    number!: number;
    
    //id: string // como me lo da la api mongo ya sebe como luce
    @Prop({
        unique: true,
        index: true,
    })
    name!: string;

}

export const PokemonSchema = SchemaFactory.createForClass(Pokemon);