export class Product {
  private id: number;
  private name: string;
  private price: number;

  constructor(id: number,name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  getId(): number {
    return this.id;
  }
  getName(): string {
    return this.name;
  }
  getPrice(): number {
    return this.price;
  }
  setId(id: number): void {
    this.id = id;
  }
  setName(name: string): void {
    this.name = name;
  }
  setPrice(price: number): void {
    this.price = price;
  }

  toString(): string {
    return `Product [id=${this.id}, name=${this.name}, price=${this.price}]`;
  }

}