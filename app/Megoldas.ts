import fs from "fs";
import Bemutato from "@/app/Bemutato";

export default class Megoldas {
  #bemutatok: Bemutato[] = [];

  // 3. feladat
  get filmekSzáma(): number {
    return this.#bemutatok.length;
  }

  // 5. feladat
  get legtöbbLátogató(): Bemutato {
    return [...this.#bemutatok].sort((a, b) => b.latogato - a.latogato)[0];
  }

  // 6. feladat
  get vanFilmCimWvel(): boolean {
    return this.#bemutatok.filter((film) => film.mindenW).length > 0;
  }

  //8. feladat
  get leghosszabbInterComSzünet(): number {
    let szünet: number = 0;
    const dátumok = this.#bemutatok
      .filter((film) => film.forgalmazo == "InterCom")
      .map((film) => film.bemutato);
    for (let i = 1; i < dátumok.length; i++) {
      const elozo = dátumok[i - 1];
      const jelen = dátumok[i];
      const különb: number = jelen.diff(elozo, "day");
      if (különb > szünet) szünet = különb;
    }
    return szünet;
  }

  constructor(forrasFajl: string) {
    const sorok: string[] = fs.readFileSync(forrasFajl, "utf-8").split("\n").slice(1);
    for (const sor of sorok) {
      const aktSor = sor.trim();
      if (aktSor.length > 0) this.#bemutatok.push(new Bemutato(aktSor));
    }
  }

  // 4. feladat
  bevetelMeghatarozasa(forgalmazo: string): number {
    let bevetel: number = 0;
    bevetel = this.#bemutatok
      .filter((film) => film.forgalmazo == forgalmazo)
      .map((film) => film.bevetel)
      .reduce((összeg, bevetel) => összeg + bevetel, 0);
    return bevetel;
  }

  // 7. feladat
  statisztikaIrasa(forrasFajl: string): void {
    const stat: Map<string, number> = this.#bemutatok.reduce((stat, film) => {
      stat.set(film.forgalmazo, (stat.get(film.forgalmazo) ?? 0) + 1);
      return stat;
    }, new Map<string, number>());
    let sorok: string = "forgalmazo;filmekSzama\n";
    sorok += stat
      .entries()
      .filter((adat) => adat[1] > 1)
      .toArray()
      .map(([forgalmazo, filmek]) => `${forgalmazo};${filmek}`)
      .join("\n");
    sorok += "\n";
    fs.writeFileSync(forrasFajl, sorok, "utf-8");
  }
}
