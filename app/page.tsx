import Megoldas from "@/app/Megoldas";

export default function HomePage() {
  const m: Megoldas = new Megoldas("nyitohetvege.txt");
  // 7. feladat:
  m.statisztikaIrasa("stat.csv");
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-200 py-2 dark:bg-gray-800">
      <div className="w-150 rounded-xl bg-white shadow-xl">
        <h1 className="rounded-t-xl bg-amber-200 p-2 text-3xl">Opening Weekend</h1>
        <div className="p-4 font-mono whitespace-pre-wrap">
          <p>3. feladat: Filmek száma az állományban: {m.filmekSzáma} db</p>
          <p>
            4. feladat: UIP Duna Film forgalmazó 1. hetes bevételeinek összege:{" "}
            {m.bevetelMeghatarozasa("UIP").toLocaleString()} Ft
          </p>
          <p>5. feladat: Legtöbb látogató az első héten:</p>
          <p>{m.legtöbbLátogató.adatok}</p>
          <p>6. feladat: {m.vanFilmCimWvel ? "Ilyen film volt!" : "Nem volt ilyen film!"}</p>
          <p>8. feladat: A leghosszabb időszak két InterCom-os bemutató között: {m.leghosszabbInterComSzünet} nap</p>
        </div>
      </div>
    </div>
  );
}
