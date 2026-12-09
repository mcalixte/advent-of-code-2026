import * as fs from 'fs';
import * as path from 'path';

class AdventOfCode {
    constructor() { }

    parseNumbersFile(filepath: string): number[] {
        const rawData = fs.readFileSync(filepath, 'utf-8');
        const blocks = rawData.trim().split(/\r?\n\s*\r?\n/);

        const numberArrays: number[][] = blocks.map((block: string) => {
            return block
                .split(/\r?\n/)                 // Split block into individual lines
                .map((line) => line.trim())     // Clean up extra spaces
                .filter((line) => line !== '')  // Ignore accidental empty lines
                .map(Number);                   // Convert strings to numbers
        });

        return numberArrays[0] || [];
    }

    dayOne(ids: number[]): number[] {
        const localIdMap = new Map<number, number>();
        ids.forEach((id: number) => {
            let currentAmountOfAppearances = localIdMap.get(id) || 0;
            localIdMap.set(id, currentAmountOfAppearances + 1);
        });
        let sortedArray = [...localIdMap.entries()].sort((a, b) => a[1] - b[1]).map(([key]) => key);
        let res1 = sortedArray.slice(0, 3);
        let res2 = sortedArray.slice(sortedArray.length - 3, sortedArray.length);
        const hiddenCode1 = res1.reduce(((a, current) => a * current), 1);
        const hiddenCode2 = res2.reduce(((a, current) => a * current), 1);

        return [hiddenCode1, hiddenCode2];
    }

    dayTwo(programString: string, waypointString: string) {
        let progPtr = 0;
        let position = 0;
        let totalDistanceTravelled = 0

        while (progPtr < programString.length) {
            let distanceToTravel = this.calculateDistanceToTravel(position, programString[progPtr] || '', waypointString);
            position += distanceToTravel;
            totalDistanceTravelled += distanceToTravel;
            progPtr++;
        }

        return totalDistanceTravelled;
    }

    calculateDistanceToTravel(currentPostion: number, nextPositiontargetChar: string, waypointString: string): number {
        let nextPosition = currentPostion;
        if (!waypointString.includes(nextPositiontargetChar)) return 0;

        while (nextPosition < waypointString.length) {
            if (waypointString[nextPosition] === nextPositiontargetChar && (nextPosition != currentPostion)) {
                console.log(`Found next position, distance to cover ${nextPositiontargetChar}: `, nextPosition - currentPostion);
                return nextPosition - currentPostion;
            }
            nextPosition++;
        }
        return nextPosition;
    }
}



const aoc = new AdventOfCode();

// Day 1
// const filePath = path.join(__dirname, 'd1-input.txt');
// const input = aoc.parseNumbersFile(filePath);
// // const input = [57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76];
// console.log(aoc.dayOne(input));

// Day 2
const res1 = aoc.dayTwo('roygbv', 'roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv');
const res2 = aoc.dayTwo('vbgyor', 'roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv');
const res3 = aoc.dayTwo('vvvvvv', 'roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv');
let waypoint = 'ryyrbvbrorovryoboroborobvyvvvyyryvroyrboooyyooovbrroroobororrobobooyobrvobyovorovbrvbborvoobvroorrvroyoovvbbvooorrvobyvobvyrobbobrrbyorovbyvrbrrbooryyryrrrrovoyooorrboboyvyorbbooorvborvyyborbboroyrvrrrovrboorrovbrvbrobbvbrrrroorovvoyrrbvoorovvoboorvrrboooybrbrrrooorryrooorbryrorovyyryoyrvrrobbbbovvvorrooroyorovoyryvbvobrbvyorobvyvvyrovrrvvbvbyovvyorrrbyrybyrrrvrrovrovorryoyyrryoorbobrrvovyvrbobrvbvrobrovrbbyoryyoobvorrvboybbobrroyvorooyyovrbbvbyovovooyvbrobobbbyybbrvvrvyrrobbbooovoyovrovbobyvvyrooobyrbvrobvooybvbborooryrbbrvbybrrbroorvbyyyrbvrbyororyrryrrrroyoorryvvyoorbovrvrvbyryvboboroorovvbyryoboroobbbybbovyvorbrvorooovyrbbvoyobvrvvboorroooyyrrbrobyvvbobryorybrbbrrborvybrbroovrbvvrvbvrvrrobovvovoyrrrbyryvooyrobvrboroororovorvrrrorvyoorovvbvrborbrbobrovobvybrovvbboyoooyroorrvroyryvbvoorvbbrbbbbyyryyrovyybororbbrrovvrrvvrrvryoyorororoobvbrboobvvyrbyvbrvrorbvoyyoorovbvybbyoyrrrbvvyvvvboorrrvoyryrvrrrybbvyoybrbbvrvyoobybovroboovororyrbrrboyyvyobrvvvorbobbvybryobrybvooobvroobrrorvyryvobooovbrobrrrvrbyrbbrrvorvvryoyrrrorbvbrbbbovroyvoorooorbvybbobvyyryrvovobrbboy';
const res4 = aoc.dayTwo('roygbv', waypoint);

console.log("Distance travelled per sample 1:", res1);
console.log("Distance travelled per sample 2:", res2);
console.log("Distance travelled per sample 3:", res3);
console.log("Distance travelled per sample 4:", res4);
