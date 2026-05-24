import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto, UpdateCarDto } from './dto';


//ruta del endpoint
@Controller('cars')
// @UsePipes(ValidationPipe)
export class CarsController {
//incyección de la dependencia CarsService
  constructor(private readonly carsService:CarsService){}

  //request
  @Get()
  getAllCars() {
    return this.carsService;
  }

  @Get(':id')
  getCarById(@Param('id', ParseUUIDPipe) id: string) {
    return this.carsService.findOneById(id);
  }

  @Post()
  createCar(@Body() CreateCarDto: CreateCarDto){
    return this.carsService.createCar(CreateCarDto);
  }

  @Patch(':id')
  updateCar(@Param('id',ParseUUIDPipe) id:string,  @Body() UpdateCarDto: UpdateCarDto){
    this.carsService.UpdateCar(id, UpdateCarDto);
    {
      return this.carsService.UpdateCar(id, UpdateCarDto);
    }


  }

  @Delete('off/:id')
  deleteCar(@Param('id', ParseUUIDPipe) id: string){
    {
      return this.carsService.DeleteCar(id)
    }
  }

}
