// Keep the script's art key for the shelf, evidence, and original-art viewer.
// These cutaways only exist during reading. Each sheet holds four separate paintings.
const panels = {
  water:['haven',0], laugh:['haven',1], plug:['haven',2], home:['haven',3],
  ask:['byfire',0], resign:['byfire',1], collar:['byfire',2], ledger:['byfire',3],
  cider:['witnesses',0], print:['witnesses',1], block:['witnesses',2], thread:['witnesses',3],
  absence:['confidences',0], grain:['confidences',1], empty:['confidences',2], supper:['confidences',3],
} as const
export type Insert = keyof typeof panels
export const sheet = (insert:Insert) => 'art/theatre/' + panels[insert][0] + '.jpg'
export const quadrant = (insert:Insert) => panels[insert][1]
export const extraPaintings = [...new Set((Object.keys(panels) as Insert[]).map(sheet))]

type Effect = 'rain'|'lastLight'|'lantern'|'bar'|'ale'|'water'|'stove'|'embers'|'soup'|'storm'|'shutter'|'knock'|'crystal'|'release'|'wick'
export type Shot = {
  art: string
  x: number
  y: number
  size: number
  move?: 'in'|'out'
  effect?: Effect
  insert?: Insert
  aspect?: number
}

// Coordinates are percentages of the single painting, after the panels are separated.
// Cut by scene AND page. A drawing can mean something quite different on a later visit.
export const shots: Record<string,Record<number,Shot>> = {
  arrival: {
    0: {art:'tower',x:45,y:51,size:1.02,move:'out',effect:'storm'},
    1: {art:'hands',x:49,y:49,size:1.05,effect:'lastLight'},
    2: {art:'boat',x:46,y:60,size:1.03,effect:'rain'},
    3: {art:'GH-01',x:52,y:49,size:1.02,aspect:16/9,effect:'rain'},
    4: {art:'letter',x:34,y:75,size:2.05},
    6: {art:'GEN-01',x:63,y:40,size:1.06,aspect:16/9,effect:'bar'},
    7: {art:'rosa',x:55,y:34,size:1.03,effect:'lantern'},
    8: {art:'rosa',x:50,y:47,size:1,insert:'cider',effect:'ale'},
  },
  table: {
    1: {art:'knock',x:50,y:65,size:1.4,effect:'knock'},
    4: {art:'hearth',x:12,y:75,size:2.45},
  },
  ludo: {
    1: {art:'letter',x:46,y:42,size:1.09},
    2: {art:'mother',x:51,y:28,size:1.2},
  },
  signature: {
    2: {art:'P-LUDO',x:43,y:76,size:1.56,aspect:.75},
    3: {art:'P-LUDO',x:50,y:24,size:1.09,aspect:.75,move:'in'},
  },
  blade: {0:{art:'rope',x:63,y:50,size:1.51,effect:'rain'}},
  quietDock: {1:{art:'nella',x:55,y:27,size:1.32}},
  nellaBack: {
    1: {art:'nella',x:50,y:45,size:1,insert:'grain'},
    2: {art:'nella',x:55,y:32,size:1.02},
    4: {art:'nella',x:56,y:32,size:1.08,effect:'shutter'},
    5: {art:'nella',x:55,y:23,size:1.44,move:'in'},
  },
  blueHand: {
    2: {art:'nella',x:56,y:31,size:1.12},
    3: {art:'nella',x:55,y:47,size:1,insert:'block'},
  },
  wardIntro: {0:{art:'wrist',x:36,y:51,size:1.6}},
  refuse: {
    0: {art:'mother',x:51,y:53,size:2.15},
    1: {art:'mother',x:52,y:30,size:1.12},
  },
  martaBack: {
    2: {art:'marta',x:56,y:42,size:1.05,insert:'thread'},
    3: {art:'marta',x:56,y:32,size:1.01,move:'out'},
    5: {art:'marta',x:55,y:28,size:1.16},
  },
  sleeping: {
    1: {art:'marta',x:51,y:37,size:1,insert:'empty'},
    3: {art:'marta',x:56,y:28,size:1.32},
  },
  pressBack: {4:{art:'agatha',x:40,y:28,size:1.26}},
  printer: {
    2: {art:'agatha',x:41,y:33,size:1.21},
    3: {art:'agatha',x:39,y:42,size:1,insert:'print'},
  },
  hall: {
    1: {art:'fabian',x:56,y:69,size:1.88,effect:'wick'},
    2: {art:'fabian',x:56,y:35,size:1.17},
  },
  clerk: {0:{art:'fabian',x:55,y:33,size:1.31}},
  cabinet: {0:{art:'fabian',x:60,y:55,size:1.47,effect:'wick'}},
  price: {0:{art:'felix',x:56,y:27,size:1.43}},
  worksBack: {3:{art:'ringer',x:58,y:33,size:1.37,move:'in'}},
  north: {2:{art:'road',x:55,y:56,size:1.39,move:'out'}},
  miner: {0:{art:'borin',x:58,y:71,size:1.85}},
  harbor: {
    1: {art:'rosa',x:52,y:35,size:1.18},
    2: {art:'rosa',x:50,y:40,size:1,insert:'absence'},
    5: {art:'flat',x:54,y:53,size:1.12,aspect:1.5,effect:'stove'},
  },
  'flat/skiff': {
    0: {art:'model',x:64,y:62,size:1.72,move:'out'},
    1: {art:'mother',x:53,y:28,size:1.2},
  },
  meal: {
    0: {art:'memory',x:55,y:57,size:1.07,effect:'soup'},
    3: {art:'mother',x:52,y:28,size:1.2},
    // Stay at table level. The two people in the upper half aren't both here.
    4: {art:'hearth',x:50,y:84,size:2.21},
  },
  repair: {
    0: {art:'flat',x:51,y:46,size:1,insert:'water',effect:'water'},
    1: {art:'mother',x:51,y:39,size:1,insert:'laugh',effect:'embers'},
    2: {art:'mother',x:51,y:33,size:1.13},
    3: {art:'model',x:49,y:50,size:1,insert:'plug'},
    4: {art:'mother',x:59,y:46,size:1,insert:'home',move:'in'},
  },
  dine: {
    0: {art:'marta',x:57,y:36,size:1},
    1: {art:'marta',x:50,y:42,size:1,insert:'supper'},
    2: {art:'memory',x:57,y:61,size:1.35,effect:'soup'},
    3: {art:'mother',x:52,y:31,size:1.17},
  },
  doorstep: {1:{art:'memory',x:52,y:50,size:1,effect:'soup'}},
  backQuay: {
    1: {art:'nella',x:55,y:25,size:1.29,effect:'shutter'},
  },
  backWard: {
    1: {art:'marta',x:52,y:41,size:1,insert:'empty'},
    3: {art:'marta',x:57,y:27,size:1.2},
  },
  nextInLine: {
    3: {art:'marta',x:57,y:28,size:1.42,move:'in'},
  },
  fifth: {
    4: {art:'rosa',x:50,y:41,size:1.16,insert:'absence'},
    5: {art:'knock',x:52,y:60,size:1.1,effect:'knock'},
    6: {art:'rosa',x:54,y:30,size:1.33,effect:'lantern'},
  },
  homeward: {3:{art:'P-LUDO',x:49,y:46,size:1,insert:'ask',effect:'embers'}},
  silence: {
    0: {art:'P-LUDO',x:47,y:38,size:1,insert:'resign'},
    1: {art:'P-LUDO',x:48,y:52,size:1,insert:'collar'},
    2: {art:'P-LUDO',x:51,y:23,size:1.72,aspect:.75},
  },
  trust: {
    1: {art:'P-LUDO',x:52,y:51,size:1,insert:'ledger'},
    3: {art:'P-LUDO',x:50,y:24,size:1.19,aspect:.75,move:'in'},
    2: {art:'wrist',x:36,y:50,size:1.59},
  },
  behindGate: {4:{art:'P-LUDO',x:52,y:22,size:1.51,aspect:.75,move:'in'}},
  well: {5:{art:'bell',x:74,y:72,size:1.67,effect:'crystal'}},
  caught: {
    0: {art:'bell',x:63,y:54,size:1.1,effect:'crystal'},
    2: {art:'hands',x:53,y:55,size:1.39,effect:'release'},
    3: {art:'knock',x:50,y:65,size:1.4,effect:'knock'},
    4: {art:'hands',x:46,y:50,size:1.04},
  },
  speak: {
    0: {art:'mother',x:51,y:64,size:1.68},
    1: {art:'mother',x:52,y:30,size:1.19},
    3: {art:'mother',x:51,y:27,size:1.5},
  },
  dinner: {4:{art:'cedric',x:57,y:25,size:1.34}},
  loaf: {
    2: {art:'cedric',x:80,y:76,size:2},
    3: {art:'cedric',x:57,y:25,size:1.52},
  },
  water: {4:{art:'cedric',x:56,y:88,size:2.18}},
  offer: {0:{art:'cedric',x:40,y:36,size:1.21}},
  contract: {0:{art:'ink',x:69,y:69,size:1.49}},
  broadcast: {3:{art:'crowd',x:37,y:68,size:1.86}},
  publish: {0:{art:'crowd',x:48,y:50,size:1.04,move:'out'}},
  register: {4:{art:'agatha',x:39,y:34,size:1.26}},
  deal: {3:{art:'mother',x:52,y:28,size:1.26}},
  break: {3:{art:'rosa',x:51,y:38,size:1.11,insert:'absence'}},
  oracle: {3:{art:'bell',x:74,y:72,size:1.67,effect:'crystal'}},
  returning: {
    2: {art:'mother',x:52,y:26,size:1.32},
    3: {art:'hearth',x:51,y:38,size:1,move:'out'},
    4: {art:'mother',x:51,y:29,size:1.07},
    6: {art:'memory',x:50,y:55,size:1.07},
  },
}
export function directing(path:string[],page:number,art:string) {
  if (path[0]!=='arrival') return
  const id=path.at(-1)!
  // Extra exhibits can push Ludo's request back. Don't give him the gesture on his earlier lines.
  const request=id==='homeward' && (page>=3 || (page===2 && !path.includes('duplicate')))
  const shot=shots[id]?.[request?3:page]
  // Some branches replace an absent person's line with narration.
  return shot?.art===art ? shot : undefined
}
