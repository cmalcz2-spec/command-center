// Training plan data. Weights, reps and protein people log live in the page's database, never here.
// Photos: img/<img>_0.jpg (start) and _1.jpg (finish), from free-exercise-db.
const EX = {
  hipthrust:{n:'Barbell hip thrust',img:'Barbell_Hip_Thrust',step:10,cues:['Upper back on the bench, bar padded across the hip crease.','Chin tucked, ribs down, push through your heels.','Squeeze for a full second when your thighs are level.'],avoid:'Arching your lower back to get higher. The hips lift, the ribs stay put.'},
  dbthrust:{n:'Dumbbell hip thrust',img:'Barbell_Hip_Thrust',vid:'hipthrust',step:5,note:'Photo shows a barbell. Hold one dumbbell on your hips; everything else is the same.',cues:['Upper back on a couch or bench, dumbbell on the hip crease.','Chin tucked, ribs down, push through your heels.','Squeeze for a full second when your thighs are level.'],avoid:'Letting the knees cave in as it gets hard.'},
  glutebridge:{n:'Glute bridge',img:'Butt_Lift_Bridge',bw:1,cues:['Heels close enough to brush with your fingertips.','Tip your belt buckle toward your chin, then lift.','Three seconds down, one-second squeeze up top.'],avoid:'Pushing through your toes, which turns it into a quad and calf move.'},
  slbridge:{n:'Single-leg glute bridge',img:'Single_Leg_Glute_Bridge',bw:1,side:1,cues:['One foot planted, the other leg up.','Keep both hip bones level the whole way.','Pause one second at the top.'],avoid:'Letting the free hip drop or twist.'},
  rdl:{n:'Romanian deadlift',img:'Romanian_Deadlift',step:10,cues:['Soft knees. Push your hips straight back.','Bar stays touching your legs.','Stop when you feel a strong hamstring stretch, then stand tall.'],avoid:'Rounding your back to reach the floor. Mid-shin is plenty.'},
  dbrdl:{n:'Dumbbell Romanian deadlift',img:'Stiff-Legged_Dumbbell_Deadlift',step:5,cues:['Soft knees. Push your hips straight back.','Dumbbells slide down the front of your legs.','Stop at a strong hamstring stretch, then stand tall.'],avoid:'Turning it into a squat. Your shins stay nearly vertical.'},
  goblet:{n:'Goblet squat',img:'Goblet_Squat',step:5,cues:['Hold the weight tight to your chest.','Sit down between your knees, elbows inside them.','Go as deep as you can with heels flat.'],avoid:'Cutting the depth. The bottom is where the glutes work hardest.'},
  bwsquat:{n:'Slow bodyweight squat',img:'Bodyweight_Squat',bw:1,cues:['Four seconds down, one-second pause at the bottom.','Knees follow your toes.','Drive up through the whole foot.'],avoid:'Bouncing out of the bottom.'},
  bss:{n:'Split squat with dumbbells',img:'Split_Squat_with_Dumbbells',step:5,side:1,cues:['Take a long stance; put the back foot on a bench when that feels easy.','Lean your chest slightly over the front thigh to load the glute.','Drop straight down, push through the front heel.'],avoid:'Pushing off the back leg. It is only there for balance.'},
  bwss:{n:'Split squat',img:'Split_Squats',vid:'bss',bw:1,side:1,cues:['Long stance, most of your weight on the front foot.','Lean slightly forward to load the glute.','Three seconds down.'],avoid:'A short stance that shoves the knee forward and lifts the heel.'},
  pullthrough:{n:'Cable pull-through',img:'Pull_Through',up:'one notch on the stack',cues:['Face away from a low cable, rope between your legs.','Push the hips back, arms stay loose.','Snap the hips forward and squeeze.'],avoid:'Pulling with your arms.'},
  stepup:{n:'Dumbbell step-up',img:'Dumbbell_Step_Ups',step:5,side:1,cues:['Knee-height step or lower, whole foot on it.','Lean forward a little and stand using the top leg only.','Lower for three seconds.'],avoid:'Bouncing off the bottom foot.'},
  donkey:{n:'Quadruped glute kickback',img:'Glute_Kickback',bw:1,side:1,cues:['Hands under shoulders, knees under hips.','Push one heel to the ceiling, knee bent.','Squeeze one second at the top.'],avoid:'Swinging the leg or sagging your lower back.'},
  plank:{n:'Plank',img:'Plank',bw:1,sec:1,cues:['Elbows under shoulders.','Squeeze your glutes hard and pull the ribs down.','Breathe the whole time.'],avoid:'Letting your hips sag. End the set when your form goes.'},
  sideplank:{n:'Side plank',img:'Side_Bridge',bw:1,sec:1,side:1,cues:['Elbow under shoulder, feet stacked.','Lift the hips into a straight line.','Drop to your knees if it is too hard.'],avoid:'Rolling the chest toward the floor.'},
  cablerow:{n:'Seated cable row',img:'Seated_Cable_Rows',up:'the smallest jump you have',cues:['Sit tall, chest up.','Drive your elbows toward your back pockets.','Let the shoulder blades slide forward on the way back.'],avoid:'Rocking your torso to move the weight.'},
  dbrow:{n:'One-arm dumbbell row',img:'One-Arm_Dumbbell_Row',step:5,side:1,cues:['Flat back, one hand and knee on the bench.','Pull the elbow toward your hip, not your armpit.','Full stretch at the bottom of every rep.'],avoid:'Twisting your torso to finish the rep.'},
  incrow:{n:'Chest-supported dumbbell row',img:'Dumbbell_Incline_Row',step:5,cues:['Chest on an incline bench, arms hanging.','Pull elbows back and squeeze the shoulder blades.','Lower for two to three seconds.'],avoid:'Lifting your chest off the bench.'},
  invrow:{n:'Inverted row',img:'Inverted_Row',bw:1,cues:['Lie under a sturdy bar or suspension straps.','Body straight from head to heels.','Pull your chest to the bar. Bend the knees to make it easier.'],avoid:'Using anything that could tip or slide. Test it first.'},
  pulldown:{n:'Lat pulldown',img:'Wide-Grip_Lat_Pulldown',up:'the smallest jump you have',cues:['Grip just outside shoulder width.','Pull your elbows down to your ribs, bar to upper chest.','Let your arms go fully long at the top.'],avoid:'Leaning way back or pulling behind your neck.'},
  pullover:{n:'Dumbbell pullover',img:'Bent-Arm_Dumbbell_Pullover',step:5,cues:['Upper back on the bench, dumbbell over your chest.','Reach back until you feel your lats stretch.','Pull it back over with your elbows, not your hands.'],avoid:'Going deeper than your shoulders comfortably allow.'},
  chinup:{n:'Chin-up (assisted is fine)',img:'Chin-Up',bw:1,cues:['Palms toward you, start from a full hang.','Pull your chest to the bar.','Cannot do one yet? Jump up and take five seconds to lower.'],avoid:'Half reps. A slow lower beats a sloppy pull.'},
  dbpress:{n:'Seated dumbbell shoulder press',img:'Seated_Dumbbell_Press',step:5,cues:['Bench one notch back from upright.','Elbows slightly in front of you, not straight out to the sides.','Press up, lower to ear height.'],avoid:'Flaring your ribs and arching to finish reps.'},
  bandpress:{n:'Band shoulder press',img:'Shoulder_Press_-_With_Bands',bw:1,cues:['Stand on the band, hands at shoulder height.','Press straight up, elbows slightly in front of you.','Fight the band on the way down.'],avoid:'Leaning back to finish reps.'},
  latraise:{n:'Dumbbell lateral raise',img:'Side_Lateral_Raise',step:2.5,cues:['Small lean forward, soft elbows.','Push the dumbbells out toward the walls.','Stop at shoulder height, two seconds down.'],avoid:'Going too heavy and swinging. This one is meant to be light.'},
  bandraise:{n:'Band lateral raise',img:'Lateral_Raise_-_With_Bands',bw:1,cues:['Stand on the band, handles at your sides.','Push out toward the walls.','Fight the band on the way down.'],avoid:'Shrugging the shoulders up to your ears.'},
  facepull:{n:'Cable face pull',img:'Face_Pull',up:'one notch on the stack',cues:['Rope at upper-chest to face height.','Pull toward your eyebrows and spread the rope.','Finish with knuckles pointing back.'],avoid:'Leaning back and turning it into a row.'},
  reardelt:{n:'Bent-over rear delt raise',img:'Seated_Bent-Over_Rear_Delt_Raise',step:2.5,cues:['Fold forward with a flat back.','Sweep the dumbbells wide with soft elbows.','Pause, then lower slowly.'],avoid:'Yanking with the upper back. Go lighter than you think.'},
  sldbthrust:{n:'One-leg hip thrust, dumbbell on hip',img:'Single_Leg_Glute_Bridge',step:5,side:1,note:'Photo shows it from the floor. Put your upper back on the bench instead; the video shows the full setup.',cues:['Bench pinned in place or against a wall so it cannot move. Upper back on the pad, dumbbell on the working hip.','Knee over ankle at the top, other knee held up, chin tucked.','Drive through the heel, squeeze two seconds, lower slowly.'],avoid:'Letting your hips tilt. Learn it with no weight first, then add the dumbbell.'},
  leversquat:{n:'Lever squat, shoulder pads',img:'Hack_Squat',up:'5 lb a side',note:'Photo shows a sled version. On yours, take the bench out and stand on the footplate under the pads.',cues:['Set the safety stops just below your lowest point before you load it.','Whole foot on the plate, feet a little forward, back flat.','Sit as deep as you can with heels down, then push the floor away.'],avoid:'Cutting the depth or letting your knees cave in.'},
  leverrdl:{n:'Lever Romanian deadlift',img:'Romanian_Deadlift',up:'5 lb a side',note:'Photo shows a barbell. Hold the lever arms at your sides with the bench out of the way.',cues:['Stand tall with the arms first, then soften your knees.','Push your hips straight back until your hamstrings stretch.','Stand up by squeezing your glutes.'],avoid:'Rounding your back or turning it into a squat.'},
  bss1:{n:'Split squat, one dumbbell',img:'Split_Squat_with_Dumbbells',vid:'bss',step:5,side:1,note:'Photo shows two dumbbells. Hold yours in the hand opposite your front leg and steady yourself on the rack with the other.',cues:['Take a long stance; put the back foot on the bench when that feels easy.','Lean your chest slightly over the front thigh to load the glute.','Drop straight down, push through the front heel.'],avoid:'Pushing off the back leg. It is only there for balance.'},
  cablekick:{n:'Cable glute kickback',img:'One-Legged_Cable_Kickback',up:'one notch on the stack',side:1,cues:['Pulley at the bottom, strap around your ankle, hands on the frame.','Lean forward a little and sweep the leg back and slightly out.','Stop when the glute is tight, hold one second, return slowly.'],avoid:'Swinging, or arching your lower back to kick higher.'},
  leverpress:{n:'Lever shoulder press',img:'Leverage_Shoulder_Press',up:'5 lb a side',cues:['Bench one notch back from upright, handles level with your ears or chin.','Elbows slightly in front of you, ribs down.','Press until your arms are nearly straight, lower for two seconds.'],avoid:'Starting so low that your shoulders pinch. Raise the start point.'},
  cablelat:{n:'One-arm cable lateral raise',img:'Standing_Low-Pulley_Deltoid_Raise',up:'one notch on the stack',side:1,cues:['Pulley at the bottom, handle in the hand farther from the machine.','Sweep out to the side, a little in front of you, elbow soft.','Stop at shoulder height, two seconds down.'],avoid:'Leaning or shrugging. Start at the lightest pin.'},
  ugpulldown:{n:'Underhand lat pulldown',img:'Underhand_Cable_Pulldowns',up:'the smallest jump you have',note:'Once you can do 8 clean chin-ups, use the pull-up bar for these instead.',cues:['Palms toward you, hands shoulder width.','Pull your elbows down in front of you to your ribs.','Let your arms go fully long at the top.'],avoid:'Rocking back to start each rep.'},
  cablerear:{n:'Cable rear delt fly',img:'Cable_Rear_Delt_Fly',up:'one notch on the stack',cues:['Both pulleys just above head height, no handles needed. Take the left cable in your right hand and the right in your left.','Sweep your arms out and back with soft elbows.','Pause, then return slowly until your hands cross.'],avoid:'Squeezing your shoulder blades hard. Lead with your hands, and go light.'},
  bandpull:{n:'Band pull-apart',img:'Band_Pull_Apart',bw:1,cues:['Arms straight at chest height.','Pull the band to your chest.','Return slowly, keep the tension.'],avoid:'Shrugging.'}
};
// g = glutes, b = back, s = shoulders, c = core. sets = [week 1, week 2]
const W = {
  A:{t:'Heavy glutes',m:'g',min:45,why:'Hip thrusts load the glutes at the top; squats and hinges load them in the stretch. You need both.',
     warm:['Standing_Hip_Circles','Bodyweight_Squat','Butt_Lift_Bridge'],cool:['Kneeling_Hip_Flexor','Ankle_On_The_Knee','Leg-Up_Hamstring_Stretch'],
     ex:[{k:'g',sets:[2,3],r:[8,12],rest:150,v:{home:'sldbthrust',gym:'hipthrust',db:'dbthrust',bw:'glutebridge'}},
         {k:'g',sets:[2,2],r:[8,12],rest:150,v:{home:'leversquat',gym:'rdl',db:'dbrdl',bw:'slbridge'}},
         {k:'g',sets:[2,2],r:[8,12],rest:120,v:{home:'leverrdl',gym:'goblet',db:'goblet',bw:'bwsquat'}},
         {k:'c',sets:[2,3],r:[20,45],rest:60,v:{home:'plank',gym:'plank',db:'plank',bw:'plank'}}]},
  B:{t:'Back and shoulders, rows first',m:'b',min:50,why:'Rows build thickness, pulldowns build width, and side raises make the shoulders look wider.',
     warm:['Arm_Circles','Cat_Stretch','Band_Pull_Apart'],cool:['Shoulder_Stretch','Upper_Back_Stretch','Childs_Pose'],
     ex:[{k:'b',sets:[3,3],r:[8,12],rest:150,v:{home:'cablerow',gym:'cablerow',db:'dbrow',bw:'invrow'}},
         {k:'b',sets:[2,3],r:[8,12],rest:120,v:{home:'pulldown',gym:'pulldown',db:'pullover',bw:'chinup'}},
         {k:'s',sets:[2,2],r:[8,12],rest:120,v:{home:'leverpress',gym:'dbpress',db:'dbpress',bw:'bandpress'}},
         {k:'s',sets:[2,2],r:[12,15],rest:90,v:{home:'cablelat',gym:'latraise',db:'latraise',bw:'bandraise'}},
         {k:'s',sets:[2,2],r:[12,15],rest:90,v:{home:'facepull',gym:'facepull',db:'reardelt',bw:'bandpull'}}]},
  C:{t:'Glutes, one leg at a time',m:'g',min:45,why:'One leg at a time makes lighter weights feel heavy and shows you which side is weaker.',
     warm:['Standing_Hip_Circles','Worlds_Greatest_Stretch','Butt_Lift_Bridge'],cool:['Kneeling_Hip_Flexor','Ankle_On_The_Knee','Leg-Up_Hamstring_Stretch'],
     ex:[{k:'g',sets:[2,2],r:[8,12],rest:120,v:{home:'bss1',gym:'bss',db:'bss',bw:'bwss'}},
         {k:'g',sets:[2,2],r:[10,15],rest:90,v:{home:'pullthrough',gym:'slbridge',db:'slbridge',bw:'slbridge'}},
         {k:'g',sets:[2,2],r:[10,15],rest:90,v:{home:'cablekick',gym:'pullthrough',db:'stepup',bw:'donkey'}},
         {k:'c',sets:[2,2],r:[15,30],rest:60,v:{home:'sideplank',gym:'sideplank',db:'sideplank',bw:'sideplank'}}]},
  D:{t:'Back and shoulders for width',m:'s',min:50,why:'Same muscles as the other upper day from new angles, with extra side raises for shoulder width.',
     warm:['Arm_Circles','Cat_Stretch','Band_Pull_Apart'],cool:['Shoulder_Stretch','Upper_Back_Stretch','Childs_Pose'],
     ex:[{k:'b',sets:[2,2],r:[8,12],rest:120,v:{home:'ugpulldown',gym:'pulldown',db:'incrow',bw:'chinup'}},
         {k:'b',sets:[2,2],r:[8,12],rest:120,v:{home:'dbrow',gym:'dbrow',db:'dbrow',bw:'invrow'}},
         {k:'s',sets:[2,2],r:[10,15],rest:120,v:{home:'leverpress',gym:'dbpress',db:'dbpress',bw:'bandpress'}},
         {k:'s',sets:[2,3],r:[12,15],rest:90,v:{home:'cablelat',gym:'latraise',db:'latraise',bw:'bandraise'}},
         {k:'s',sets:[2,2],r:[12,15],rest:90,v:{home:'cablerear',gym:'reardelt',db:'reardelt',bw:'bandpull'}}]}
};
const MOVE = {Standing_Hip_Circles:['Standing hip circles','10 each way, each leg'],Bodyweight_Squat:['Easy bodyweight squats','10 slow reps'],Butt_Lift_Bridge:['Glute bridges','12 reps, squeeze the top'],Worlds_Greatest_Stretch:['Lunge and reach','5 each side, keep moving'],Arm_Circles:['Arm circles','15 each way'],Cat_Stretch:['Cat and cow','8 slow breaths'],Band_Pull_Apart:['Band pull-aparts','15 light reps (or arms only)'],
  Kneeling_Hip_Flexor:['Kneeling hip flexor stretch','Each side'],Ankle_On_The_Knee:['Figure-four glute stretch','Each side'],'Leg-Up_Hamstring_Stretch':['Lying hamstring stretch','Each side'],Shoulder_Stretch:['Cross-body shoulder stretch','Each side'],Upper_Back_Stretch:['Upper back reach','Round and breathe'],Childs_Pose:["Child's pose",'Walk hands to each side']};
const REST = {
  R1:{t:'Easy walk and mobility',min:30,why:'Muscle is built between sessions. Light movement helps you feel less stiff without costing recovery.',do:['Walk 20 to 30 minutes at a pace where you can talk','Do the six stretches below once through','Hit your protein target','Lights out in time for 7 or more hours'],stretch:['Kneeling_Hip_Flexor','Ankle_On_The_Knee','Leg-Up_Hamstring_Stretch','Shoulder_Stretch','Upper_Back_Stretch','Childs_Pose']},
  R2:{t:'Something fun outside',min:45,why:'Hills are free glute work. Keep it easy enough that you could do it again tomorrow.',do:['Walk, hike or play with the family for 30 to 60 minutes','Hit your protein target','No hard running or max-effort lifting today'],stretch:['Kneeling_Hip_Flexor','Ankle_On_The_Knee','Childs_Pose']},
  R3:{t:'Full rest and food prep',min:20,why:'One proper day off a week, used to make next week easy.',do:['No training','Cook two or three proteins for the week','Weigh in on the Protein tab','Pick the time for each workout next week'],stretch:['Kneeling_Hip_Flexor','Childs_Pose']},
  R4:{t:'Rest, measure and plan the next block',min:20,why:'Two weeks builds the habit and the skill. The size comes from stacking more blocks on top.',do:['Weigh in and re-measure hips and shoulders','Compare your best sets with week 1','Take a progress photo in the same spot and light as day 1','Start the next block from the Plan tab'],stretch:['Kneeling_Hip_Flexor','Childs_Pose']}
};
const DAYS = ['A','B','R1','C','D','R2','R3','A','B','R1','C','D','R2','R4'];
const FOODS = [['Chicken breast, 4 oz cooked',35],['Whey scoop',25],['Greek yogurt, 3/4 cup',17],['2 eggs',12],['Lean ground beef, 4 oz cooked',28],['Salmon, 4 oz cooked',28],['Cottage cheese, 1 cup',24],['Can of tuna, drained',22],['Turkey, 3 oz',25],['Edamame, 1 cup',18],['Lentils, 1 cup',18],['Milk, 1 cup',8],['Beef jerky, 1 oz',9],['Protein bar',20],['Peanut butter, 2 tbsp',7]];
const VID = {
  hipthrust:{"id": "LM8XHLYJoYs", "channel": "Bret Contreras Glute Guy", "seconds": 275},
  glutebridge:{"id": "OUgsJ8-Vi0E", "channel": "Airrosti Rehab Centers", "seconds": 140},
  slbridge:{"id": "b1zTCyGJXCQ", "channel": "Dr. Carl Baird", "seconds": 123},
  rdl:{"id": "_oyxCn2iSjU", "channel": "Jeff Nippard", "seconds": 382},
  dbrdl:{"id": "hQgFixeXdZo", "channel": "Mike Dewar | J2FIT Strength & Conditioning", "seconds": 79},
  goblet:{"id": "gm4ln6PO4rc", "channel": "Colossus Fitness", "seconds": 271},
  bwsquat:{"id": "P-yaD24bUE8", "channel": "Runna", "seconds": 47},
  bss:{"id": "lG3MsPmEQQk", "channel": "Squat University", "seconds": 60},
  stepup:{"id": "aKj-6hgiViA", "channel": "Colossus Fitness", "seconds": 221},
  donkey:{"id": "KgghFOMKnkE", "channel": "Colossus Fitness", "seconds": 105},
  pullthrough:{"id": "yXopOhzEoeo", "channel": "Colossus Fitness", "seconds": 220},
  plank:{"id": "6LqqeBtFn9M", "channel": "Get Exercise Confident", "seconds": 165},
  sideplank:{"id": "XeN4pEZZJNI", "channel": "Well+Good", "seconds": 186},
  cablerow:{"id": "7o2oolbmzeI", "channel": "ScottHermanFitness", "seconds": 366},
  dbrow:{"id": "dFzUjzfih7k", "channel": "Max Euceda", "seconds": 120},
  incrow:{"id": "tZUYS7X50so", "channel": "Renaissance Periodization", "seconds": 18},
  invrow:{"id": "GdyhjXlxE-U", "channel": "Colossus Fitness", "seconds": 166},
  pulldown:{"id": "SALxEARiMkw", "channel": "ATHLEAN-X\u2122", "seconds": 355},
  pullover:{"id": "5YStMv6m2g8", "channel": "Muscle & Strength", "seconds": 197},
  chinup:{"id": "nwgUClIox7g", "channel": "Barbell Logic", "seconds": 301},
  dbpress:{"id": "rO_iEImwHyo", "channel": "Max Euceda", "seconds": 120},
  latraise:{"id": "v_ZkxWzYnMc", "channel": "Jeff Nippard", "seconds": 484},
  bandraise:{"id": "gfEyrmxbCbw", "channel": "Live Lean TV Daily Exercises", "seconds": 67},
  facepull:{"id": "7bLivsAhDFY", "channel": "Colossus Fitness", "seconds": 310},
  reardelt:{"id": "d1QEddtoOq0", "channel": "Colossus Fitness", "seconds": 186},
  bandpull:{"id": "bYsgk9SrJ48", "channel": "Hinge Health", "seconds": 72},
  sldbthrust:{"id": "L4nTaesNm0E", "channel": "Mike | J2FIT Strength & Conditioning", "seconds": 59},
  leversquat:{"id": "ePirqC_nslI", "channel": "Powertec", "seconds": 924, "at": 293},
  leverrdl:{"id": "ePirqC_nslI", "channel": "Powertec", "seconds": 924, "at": 404},
  leverpress:{"id": "ePirqC_nslI", "channel": "Powertec", "seconds": 924, "at": 79},
  ugpulldown:{"id": "ePirqC_nslI", "channel": "Powertec", "seconds": 924, "at": 179},
  cablekick:{"id": "5jJNfIlKTmg", "channel": "Colossus Fitness", "seconds": 192},
  cablelat:{"id": "Z5FA9aq3L6A", "channel": "PureGym", "seconds": 15},
  cablerear:{"id": "bQTWUT3Am08", "channel": "Colossus Fitness", "seconds": 137},
  warmup:{"id": "c0VxUFHdYzs", "channel": "Caroline Girvan", "seconds": 303},
  stretch:{"id": "1kD_Q-cxgNA", "channel": "mobility by julia reppel", "seconds": 563}
};
const SRC = [
 [
  "ACSM position stand, 2026",
  "https://doi.org/10.1249/MSS.0000000000003897",
  "Ten or more hard sets per muscle a week adds growth. A wide range of weights works, and training to failure is not required."
 ],
 [
  "Morton 2018, Br J Sports Med",
  "https://doi.org/10.1136/bjsports-2017-097608",
  "Extra protein stopped adding muscle at about 1.6 g per kg a day."
 ],
 [
  "Schoenfeld and Aragon 2018, JISSN",
  "https://doi.org/10.1186/s12970-018-0215-1",
  "About 0.4 g per kg per meal, over at least four meals."
 ],
 [
  "Plotkin 2023, Front Physiol",
  "https://doi.org/10.3389/fphys.2023.1279170",
  "Hip thrusts and squats grew the glutes about equally over 9 weeks, so this plan uses both."
 ],
 [
  "Singer 2024, Front Sports Act Living",
  "https://doi.org/10.3389/fspor.2024.1429789",
  "Resting over 60 seconds helps a little; past 90 seconds made no clear difference to growth. Longer rests on big lifts are there to keep your reps up."
 ],
 [
  "Campos 2020, J Hum Kinet",
  "https://doi.org/10.2478/hukin-2020-0033",
  "Side raises and overhead presses both work the side of the shoulder; bench press barely does. This measured muscle activity, not growth."
 ],
 [
  "Damas 2016, J Physiol",
  "https://doi.org/10.1113/JP272472",
  "Muscle fibers were measurably bigger at week 10 but not at week 3."
 ],
 [
  "Kay and Blazevich 2012, Med Sci Sports Exerc",
  "https://doi.org/10.1249/MSS.0b013e318225cb27",
  "Holding a stretch for a minute or more right before lifting can cost strength. Short holds are fine."
 ],
 [
  "Schumann 2022, Sports Med",
  "https://doi.org/10.1007/s40279-021-01587-7",
  "Adding cardio did not reduce muscle growth across 43 studies."
 ],
 [
  "Murphy and Koehler 2022, Scand J Med Sci Sports",
  "https://doi.org/10.1111/sms.14075",
  "Eating about 500 calories a day under your needs prevented muscle gain."
 ],
 [
  "Parr 2014, PLoS One",
  "https://doi.org/10.1371/journal.pone.0088384",
  "Heavy drinking after training cut muscle building by 24 percent, even with protein."
 ],
 [
  "Lamon 2021, Physiol Rep",
  "https://doi.org/10.14814/phy2.14660",
  "One night with no sleep cut muscle building by 18 percent."
 ],
 [
  "Piñero 2024, Eur J Sport Sci",
  "https://doi.org/10.1002/ejsc.12074",
  "Cold plunges right after lifting may blunt growth. The studies are small."
 ]
];
