
export type Offer = {
  id: string;
  totalEUR: number;
  carriers: string[];
  legs: { duration: string; segments: { from:string; to:string; dep:string; arr:string; carrier:string }[] }[];
};

const carriers = ["AF","KL","TP","IB","VY","U2","FR","LX","LH","AZ","BA"];
function rnd(min:number,max:number){ return Math.floor(Math.random()*(max-min+1))+min; }
function iso(d:Date){ return d.toISOString().slice(0,16); }

export function mockOffers(origin:string, destination:string, dep:string, ret?:string, max=15): Offer[] {
  const base = rnd(65, 180); // preço base
  const items: Offer[] = [];
  for(let i=0;i<max;i++){
    const price = Math.max(39, Math.round(base + (i*3) + rnd(-10, 25)));
    const segs = rnd(1,3);
    const c = carriers[rnd(0,carriers.length-1)];
    const outDep = new Date(dep + "T08:00:00");
    outDep.setHours(outDep.getHours() + rnd(0, 14));
    const outArr = new Date(outDep); outArr.setHours(outArr.getHours() + (segs===1? rnd(1,3) : rnd(4,10)));
    const out = {
      duration: "PT" + (Math.round((outArr.getTime()-outDep.getTime())/3.6e6)) + "H",
      segments: [{ from: origin, to: destination, dep: iso(outDep), arr: iso(outArr), carrier: c }]
    };
    const legs = [out];
    if(ret){
      const rDep = new Date(ret + "T09:00:00"); rDep.setHours(rDep.getHours() + rnd(0, 12));
      const rArr = new Date(rDep); rArr.setHours(rArr.getHours() + (segs===1? rnd(1,3) : rnd(4,10)));
      legs.push({
        duration: "PT" + (Math.round((rArr.getTime()-rDep.getTime())/3.6e6)) + "H",
        segments: [{ from: destination, to: origin, dep: iso(rDep), arr: iso(rArr), carrier: c }]
      });
    }
    items.push({ id: Math.random().toString(36).slice(2), totalEUR: price, carriers:[c], legs });
  }
  return items.sort((a,b)=>a.totalEUR-b.totalEUR);
}
