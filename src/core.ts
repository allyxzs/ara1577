
export const DISCLAIMER = {en:"General information and planning only — not legal advice. Rules vary by place and change over time; verify with official bodies and seek a qualified lawyer or public defender for your case.",pt:"Informação geral e planejamento apenas — não é aconselhamento jurídico. As regras variam por local e mudam com o tempo; verifique junto a órgãos oficiais e procure um advogado qualificado ou a defensoria pública para o seu caso.",es:"Solo información general y planificación — no es asesoramiento legal. Las reglas varían según el lugar y cambian con el tiempo; verifica con organismos oficiales y busca un abogado calificado o la defensoría pública para tu caso."};
export interface Input {scenario:string;eventDate:string;referenceDate:string;durationMin:number;participants:number;interpreterBooked:boolean;remote:boolean}
export function daysBetween(a:string,b:string):number{
  const x=Date.parse(a+"T00:00:00Z"),y=Date.parse(b+"T00:00:00Z");
  if(Number.isNaN(x)||Number.isNaN(y)) throw new Error("dates must be YYYY-MM-DD");
  return Math.round((y-x)/86400000);
}
const SCENARIO_NOTE:Record<string,string>={
  court:"Ask the court office in writing who provides and pays for the interpreter, and keep the protocol number.",
  health:"Tell the clinic the sign language and any regional variant; ask for extra appointment time.",
  school:"Confirm the interpreter knows the subject vocabulary and where they will sit or appear on screen.",
  work:"Agree visual alerts and written follow-up for anything said while the interpreter is on a break.",
  public:"Ask the public service for its accessibility channel and record the request number."};
export function analyze(input:Input){
  if(!(input.scenario in SCENARIO_NOTE)) throw new Error("scenario must be court, health, school, work or public");
  if(input.durationMin<=0||input.participants<=0) throw new Error("durationMin and participants must be positive");
  const daysLeft=daysBetween(input.referenceDate,input.eventDate);
  const interpreters=input.durationMin>180?3:(input.durationMin>60||input.participants>20?2:1);
  const breaks=Math.max(0,Math.floor((input.durationMin-1)/50));
  const status=input.interpreterBooked?"booked":daysLeft<0?"past":daysLeft<7?"urgent":daysLeft<21?"soon":"plan";
  const checklist=[
    "Confirm the sign language and variant the deaf person prefers",
    "Book qualified interpreters and confirm names in writing",
    "Share agenda, names and technical terms in advance",
    "Plan seating or camera framing with clear sight lines and lighting",
    "Schedule rest breaks and a visual signal to pause",
    "Agree how questions and interruptions will be handled",
    SCENARIO_NOTE[input.scenario],
    input.remote?"Test video, bandwidth and screen pinning before the day":"Arrive early and check sight lines from every seat"];
  return {agent:"ara1577",scenario:input.scenario,eventDate:input.eventDate,daysLeft,interpreters,breaks,
    participants:input.participants,bookingStatus:status,checklist,
    metrics:[{label:"interpreters",value:interpreters},{label:"rest breaks",value:breaks},{label:"days left",value:daysLeft},{label:"checklist items",value:checklist.length}],
    lines:[`${input.scenario} appointment on ${input.eventDate}: ${daysLeft} days left, booking status ${status}`,
           `interpreters needed ${interpreters} · rest breaks ${breaks} · participants ${input.participants}`],
    disclaimer:DISCLAIMER.en};
}
export function demoInput():Input{return {scenario:"court",eventDate:"2027-01-15",referenceDate:"2026-12-18",durationMin:120,participants:12,interpreterBooked:false,remote:false};}
