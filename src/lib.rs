    use borsh::{BorshDeserialize , BorshSerialize};
    use solana_program::{
        account_info::{next_account_info , AccountInfo},
        entrypoint::ProgramResult , entrypoint,
        msg,
        pubkey::Pubkey
    };
    #[derive(BorshDeserialize , BorshSerialize)]
    enum CountInstruction{
        Increament(u32),
        Decrement(u32)
    }

    #[derive(BorshDeserialize , BorshSerialize)]
    struct Counter{
        count : u32
    }

    entrypoint!(counter_instruction);

    pub fn counter_instruction(
        _program_id:&Pubkey,
        accounts: &[AccountInfo],
        instruction_data:&[u8],
    ) -> ProgramResult{
        let account = next_account_info(&mut accounts.iter())?;
        let mut counter= Counter::try_from_slice(&account.data.borrow())?;

        match CountInstruction::try_from_slice(instruction_data)?{
            CountInstruction::Increament(amount )=>{
                counter.count += amount 
            }
            CountInstruction::Decrement(amount)=>{
                counter.count -= amount
            }
        }

        counter.serialize(&mut *account.data.borrow_mut())?;
        msg!("Counter updated to {}" , counter.count);
        Ok(())
    }