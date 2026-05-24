const Deprecated = (deprecationReason: string) => {
    return (target: any, memberName: string, propertyDescriptor: PropertyDescriptor) => {
    // console.log({target})
    return {
        get() {
            const wrapperFn = (...args: any[]) => {
            console.warn(`Method ${ memberName } is deprecated with reason: ${ deprecationReason }`);
            //! Llamar la función propiamente con sus argumentos
            propertyDescriptor.value.apply(this, args); 
            }
            return wrapperFn;
        }
    }
    }   
}
const MyDecorator = () =>{
    return (target:Function) =>{
        console.log(target)
    }
}

@MyDecorator()
export class Carro{

    constructor(id:number, marca:string, modelo:string, año:number){
    }

    // Métodos

    encender(){
        console.log('El carro está encendido');
    }
    arrancar(){
        console.log('El carro está arrancando');
    }

    acelerar(){
        console.log('El carro está acelerando');
    }
    @Deprecated('Most use ferenar2')
    frenar(){
        console.log('El carro está frenando');
    }
    frenar2(){
        console.log('El carro está frenando y regenerando');
    }
    private apagar(){
        console.log('El carro está apagado');
    }
}

const miCarro = new Carro(1, 'Toyota', 'Corolla', 2020);
miCarro.encender();
miCarro.arrancar();
miCarro.acelerar();
miCarro.frenar();
// miCarro.apagar(); // Error: El método 'apagar' es privado y no se puede acceder desde fuera de la clase.