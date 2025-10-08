import { Connection, Keypair, LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction, TransactionInstruction, type AccountInfo } from "@solana/web3.js";
import {test , expect} from "bun:test"
import { counterCount, Greeting_Size, Schema } from "./Countschema";
import * as borsh from "borsh"
import { CountDecreamentInstruction, CountIncreamentInstruction } from "./instruction";

const adminAccount = Keypair.generate(); 
const dataAccount = new Keypair();

const connection = new Connection("http://127.0.0.1:8899" , "confirmed");
const programId = new PublicKey("3YsV46Mee1ghJTyvYygTwj7DTgnegwXKfK2bfxWQ8cNB");

test("counter setup" , async () => {
    const res  = await connection.requestAirdrop(adminAccount.publicKey , 10* LAMPORTS_PER_SOL);
    await connection.confirmTransaction(res , "confirmed");

    const lamports = await connection.getMinimumBalanceForRentExemption(
        Greeting_Size
    )

    const createdataAccount  = SystemProgram.createAccount({
        fromPubkey: adminAccount.publicKey,
        lamports,
        newAccountPubkey:dataAccount.publicKey,
        programId,
        space:Greeting_Size,
    })

    const transaction = new Transaction();
    transaction.add(createdataAccount)
    const res2  = await connection.sendTransaction(transaction , [adminAccount ,dataAccount]);
    await connection.confirmTransaction(res2 , "confirmed")

    const dataAccountinfo = await connection.getAccountInfo(dataAccount.publicKey);
    if (!dataAccountinfo){
        throw new Error("data Account not found")
    }

    const counter  = borsh.deserialize(Schema , dataAccountinfo.data) as counterCount
    console.log(counter.count)

    expect(counter.count).toBe(0)
})
test("counter operations" , async  () => {
    const transaction = new Transaction();
    transaction.add(new TransactionInstruction({
        keys:[{
            pubkey:dataAccount.publicKey,
            isSigner:true,
            isWritable:true,
        }],
        programId,
        data:Buffer.from(CountIncreamentInstruction(10))
    }));

    transaction.add(new TransactionInstruction({
        keys:[{
            pubkey:dataAccount.publicKey,
            isSigner:true,
            isWritable:true
        }],
        programId,
        data: Buffer.from(CountDecreamentInstruction(6)),
    }))

    const res  =  await connection.sendTransaction(transaction, [adminAccount ,dataAccount])
    await connection.confirmTransaction(res , "confirmed")

    const dataAccountinfo = await connection.getAccountInfo(dataAccount.publicKey);
        if (!dataAccountinfo){
        throw new Error("data Account not found")
    }
    const counter  = borsh.deserialize(Schema , dataAccountinfo.data) as counterCount
    console.log(counter.count);
    expect(counter.count).toBe(4)
})