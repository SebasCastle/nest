import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { UpdateCarDto, CreateCarDto } from './dto';
import { Car } from './interfaces/car.interface';

@Injectable()
export class CarsService {
    private cars: Car[] = [
    {
        id: uuid(),
        brand: 'Toyota',
        model:'Corolla'
    }, 
    {
        id: uuid(),
        brand:'Honda',
        model:'Civic'
    }, 
    {
        id: uuid(),
        brand:'Jeep',
        model:'cherokee'
    }

];
// metodos
    findAll(){
        return this.cars;
    }

    findOneById(id:string){
        const car = this.cars.find(car => car.id === id);
        if(!car) throw new NotFoundException(`Car with '${id}' not found`);
        return car;
    }
    // DTO: data transfer object
    createCar({model, brand}:CreateCarDto){

        const sentCar:Car ={
            id: uuid(),
            brand,
            model,
            //...CreateCarD
        }
            this.cars.push(sentCar);

        return sentCar;
    }

        UpdateCar(id: string, NewUpdateCarDto: UpdateCarDto){
            let carDB = this.findOneById(id);
            
            if( NewUpdateCarDto.id && NewUpdateCarDto.id === id)
                throw new BadRequestException(`Id car no valid`)

            this.cars = this.cars.map(car =>{
                if(car.id === id ){
                    carDB = {...carDB, ...NewUpdateCarDto, id}
                    return carDB;
                }
                return car;
            })
            return carDB;
        }

        DeleteCar(id: string){
            this.findOneById(id);
            this.cars = this.cars.filter(car => car.id !== id);
            return "carro eliminado"; 
        }

        fillCarsFromSeed(Cars: Car[]){
            this.cars = Cars;
        }
}
