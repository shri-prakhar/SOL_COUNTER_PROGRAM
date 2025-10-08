import * as borsh from "borsh"

enum CountInstructiontype
{
   Increament = 0, 
   Decrement = 1, 
}

class CountInstruction{ 
    variant: CountInstructiontype;
    value : number;
    
    constructor(type : CountInstructiontype , value: number){
       this.variant = type;
        this.value = value ;
       } 
      }
       
       
const CountInstructionSchema = { 
  struct: {
          variant : 'u8',
          value: 'u32'
        }
      }
 
            
      
export function CountIncreamentInstruction(value:number) {
      const instuction = new CountInstruction(CountInstructiontype.Increament , value) 
      
      
      return borsh.serialize(CountInstructionSchema as unknown as borsh.Schema , instuction) } 
      
      
export function CountDecreamentInstruction(value:number){ 
    const instuction = new CountInstruction(CountInstructiontype.Decrement , value); 
    return borsh.serialize(CountInstructionSchema as unknown as borsh.Schema, instuction) // as unknown as borsh.schema because this function expects schema type as borsh.schema only but map gives it as // Map<any , any> 
    // so as unknown is telling typescript that remove what you thought about the type of this object as recongnise it as borsh.schema only 
    }; 
    console.log(CountDecreamentInstruction(10))