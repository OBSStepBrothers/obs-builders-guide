/* Where every page lives. One home each. Fix is "something's wrong", Learn is a book, Build is "I want to change it".
   Loaded before everything that draws pages. Keys are wiring.js page keys; "#x" is a page outside wiring.js. */
window.OBSFIX=[
 ["Won't start, or dies","No crank, no fuel, dead battery",["crank","fuel","ns96","warm","gascap","draw","chg","dual","codes","codes2"],[175,215,215,335]],
 ["Runs bad or hot","Rough, misfires, losing coolant",["rough","hot","cool","time","h-jint","h-known"],[320,175,330,325]],
 ["Transmission and 4WD","Won't shift or won't engage",["trans","gears4","fwd"],[590,690,590,535]],
 ["Brakes, steering and ride","Soft pedal, wanders, leans",["pedal","abs","loose","lean","tirewear","h-jbj"],[420,690,330,580]],
 ["Lights","Brake, head, dash and trailer",["brake","turn","head","backup","trailer","dash","dome","fog","drl","roof","plow"],[45,255,98,385]],
 ["Gauges, wipers and horn","Dead, wrong or won't quit",["gauge","speed","wiper","horn","cruise","chime","rwip"],[415,110,428,285]],
 ["Heat and A/C","Won't blow or won't cool",["blow","comp","ac","rair"],[545,85,540,275]],
 ["Windows, locks and radio","Mirrors and power seats too",["win","rwin","mirror","seat","radio","defog"],[700,85,650,250]],
 ["Body, parts and wrecks","Find the piece, or start with the damage",["#wreck|It's been in a wreck","#repair|I need a body part","#dash|I need an interior part","mounts","plas","h-jcab"],[1010,190,1010,360]],
 ["Fuses, plugs, wire colors","Look up your wiring",["@look","rly","h-tq","fuse"],[585,430,425,400]]];
window.OBSBOOK=[
 {n:"How it came to be",s:"Why GM built it, and why we're still talking about it",p:["h-story","h-kits"],
  t:["GM started on this truck in the early 80s and called it the GMT400. The first ones rolled down the line in December of 1986.","Nobody called it an OBS. That came later, when the new Silverado showed up and the parts counter needed a way to tell the two apart. Old Body Style."],
  l:"Open a door. See how it wraps up into the roof, with no rain gutter over it? That was brand new on these. Close it and run your hand down the glass. It sits flush with the door, and that was new&nbsp;too."},
 {n:"Stand in front of it",s:"Chevy or GMC, what year, and how to tell",p:["h-grille","h-front"],
  t:["The grille is the fastest way to tell these trucks apart. People who've had them for years can do it from across a parking&nbsp;lot."],
  l:"Find the bowtie. Is it sitting on a flat pad, or is it sunk down into the chrome?",
  g:[["grille-chevy-8893.webp","Sitting on a pad","Chevy, 88 to 93. Square corners, and a gap between the corner lights."],["grille-chevy-9498.webp","Sunk into the chrome","Chevy, 94 to 98. Rounder all over, and the corner lights overlap."],["grille-gmc-8893.webp","No chrome bar at all","GMC, 88 to 93. One tall corner light on each side."]],
  e:"Don't bet on it, though. Grilles get swapped all the time, and plenty of early trucks are wearing a later one. Chapter 5 shows you the sticker that settles&nbsp;it."},
 {n:"Walk down the side",s:"Cab, bed, wheels and what's hiding underneath",p:["h-body","h-dims","h-axle","h-lugs","h-bearings","h-frame","h-paint"],
  t:["Start at the bed. If the side is smooth from the cab back, it's a Fleetside. If the rear fenders stick out on their own, it's a Sportside. The cab, doors, hood and front fenders are the same on&nbsp;both."],
  l:"Count the lug nuts on one wheel. Five means it's a two wheel drive half ton. Six is a four wheel drive half ton or a light 2500. Eight is a heavy&nbsp;truck.",
  e:"That one number tells you what rear end is under it, what wheels will bolt on and what brakes you're buying. You can know that about a truck before the owner gets off the&nbsp;porch."},
 {n:"Open the hood",s:"What makes it run, in plain words",p:["h-eng","basics","h-gears","h-manual"],
  t:["Most of these came with a small block Chevy, and there are two kinds of fuel injection to know about. Trucks from 88 to 95 have throttle body injection, or TBI. From 96 on they're&nbsp;Vortec."],
  l:"Is there a big round air cleaner sitting right on top of the engine? That's how most of the TBI trucks look. Under it are two injectors spraying fuel down a throttle body, and you can watch them do&nbsp;it.",
  e:"Every V8 in here fires in the same order: 1-8-4-3-6-5-7-2. If you've been around small blocks awhile, you just said it along with&nbsp;us."},
 {n:"Sit inside",s:"Square dash, round dash and the sticker that tells on it",p:["h-inside","h-idash","h-iseat","h-ibelt","h-idoor","h-bd"],
  t:["There are really two interiors. A square dash is an 88 to 94. A rounded one is 95 and up. Then GM changed small things inside each one, and that's what gets people when they buy&nbsp;parts."],
  l:"Open the glove box. There should be a sticker full of three letter codes. That's everything the truck left the factory with: gears, engine, paint, the works.",
  e:"Somebody can swap a grille, a badge or a whole dash. That sticker tells you what it was the day it was built."},
 {n:"What changed every year",s:"1988 to 2000, and the odd ones",p:["h-years","h-y95","h-g94","h-mod","h-conv","h-fits"],
  t:["GM kept changing these the whole time they built them, and not always when the new year started. The build date in the door matters more than the year on the&nbsp;title."],
  l:"Check the sticker in the driver's door for the month and year. If it was built in the fall, it could have next year's parts on&nbsp;it.",
  e:"And then there's 1995, which is a truck all by itself."},
 {n:"The 90s",s:"Belltech, Boyd and the magazines that started it all",p:["h-cult"],
  t:["You could pull up to about any red light, look over, and there'd be a custom truck next to&nbsp;you.","There wasn't much of an internet to ask, so you found out in the magazine aisle. You met your friends down the road, drove over to the bookstore together and read every truck magazine they had. Nobody had extra money, so you only bought the one that had something you really&nbsp;wanted.","When you found the part, you called the number in the ad and told them which one. Stylin' Concepts. Trenz. Stillen. Trader's. If you ever ordered from one of them, you just smiled."],
  l:"Is there a billet grille on it? A roll pan where the bumper used to be? Billet wheels? There's a good chance somebody picked those out of a magazine.",
  e:"They picked carefully, too. At a show you ran 88 to 98 full size, in mild, wild or radical, and everything on the truck counted for points. The judge met you at the gate. One piece of billet too many could bump you up a class, and now you're parked next to trucks with a lot more done than&nbsp;yours.",
  z:"And if a magazine shot your truck, that issue rode on your dash to every show. Make the cover, and you were the king. Then everybody had kids, built houses and traded the low trucks for minivans. Now they're in their 40s and 50s, and they're&nbsp;back."},
 {n:"Make it yours",s:"Where you take it from here",p:["h-first","#buy|Am I buying a bad one?","h-buy","h-hiding","h-tuck","#size|Lowering, wheels and sizes"],
  t:["Now you know what you're looking at. If you've got one, start with making it stop, then making it run. Pretty comes last.","If you don't have one yet, take us with you when you go look at&nbsp;it."]}];
/* pages that are jobs, so they live with Build */
window.OBSJOBS=["h-jdrop","h-iswap","h-automan","h-irs","h-ev","rdsc","e80","mcsw","ragj","lsb","gls","clsw","ls","swap-dakota","swap-relay","swaps"];
window.OBSHOME=k=>{const is=x=>x===k||x.split("|")[0]===k,f=OBSFIX.findIndex(x=>x[2].some(is));if(f>=0)return["fix",f];const b=OBSBOOK.findIndex(x=>x.p.some(is));if(b>=0)return["book",b];if(OBSJOBS.includes(k))return["build"];return["fix",9]};
