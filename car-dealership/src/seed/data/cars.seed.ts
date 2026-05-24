import {v4 as uuid} from 'uuid';
import { Car } from "src/cars/interfaces/car.interface";

export const CARS_SEED: Car[] = [
    {
        id: uuid(),
        brand: "tesla",
        model: "S3",
    },
    {
        id: uuid(),
        brand: "Honda",
        model: "Civic",
    },
    {
        id: uuid(),
        brand: "Jeep",
        model: "Cherokke",
    },
    {
        id: uuid(),
        brand: "Volksvage",
        model: "jetta",
    }
] 