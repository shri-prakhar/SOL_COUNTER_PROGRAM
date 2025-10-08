import * as borsh from "borsh";

export class counterCount {
  count = 0;

  constructor({ count }: { count: number }) {
    this.count = count;
  }
}

export const Schema = { struct: { count: "u32" } };

export const Greeting_Size = borsh.serialize(
  Schema,
  new counterCount({ count: 0 })
).length;

//console.log(borsh.serialize(Schema , new counterCount({count : 258})))
