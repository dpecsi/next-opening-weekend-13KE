import dayjs from "dayjs";

export default class Bemutato {
  //eredetiCim;magyarCim;bemutato;forgalmazo;bevel;latogato
  #eredetiCim: string;
  #magyarCim: string;
  #bemutato: string;
  #forgalmazo: string;
  #bevetel: number;
  #latogato: number;

  //   get eredetiCim(): string {
  //     return this.#eredetiCim;
  //   }

  //   get magyarCim(): string {
  //     return this.#magyarCim;
  //   }

  // 6. feladat
  get mindenW(): boolean {
    return (this.#eredetiCim + " " + this.#magyarCim)
      .split(" ")
      .every((szó) => szó.toLowerCase().startsWith("w"));
  }

  get bemutato(): dayjs.Dayjs {
    return dayjs(this.#bemutato, "YYYY.MM.DD");
  }

  get forgalmazo(): string {
    return this.#forgalmazo;
  }

  get bevetel(): number {
    return this.#bevetel;
  }

  get latogato(): number {
    return this.#latogato;
  }

  // 5. feladat
  get adatok(): string {
    let vissza: string = `\tEredeti cím: ${this.#eredetiCim}\n`;
    vissza += `\tMagyar cím: ${this.#magyarCim}\n`;
    vissza += `\tForgalmazó: ${this.#forgalmazo}\n`;
    vissza += `\tBevétel az első héten: ${this.#bevetel.toLocaleString()} Ft\n`;
    vissza += `\tLátogatók száma: ${this.#latogato} fő\n`;
    return vissza;
  }

  constructor(adatsor: string) {
    const m: string[] = adatsor.split(";");
    this.#eredetiCim = m[0];
    this.#magyarCim = m[1];
    this.#bemutato = m[2];
    this.#forgalmazo = m[3];
    this.#bevetel = Number(m[4]);
    this.#latogato = Number(m[5]);
  }
}
