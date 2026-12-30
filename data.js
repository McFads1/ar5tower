// Everything the tower says. Edit this file to change jokes, add people or add rooms.
//
// Headshots: put a square picture in img/ and add photo: 'name.webp' to the person.
// Rooms go top to bottom. win = where the window is on the tower picture,
// at = where a thing is in the room picture (dot moves its marker down by that percent, to keep it off a face). Both are [left, top, width, height] in percent.

const PEOPLE = {
  anthony: {
    name: 'Anthony', role: 'The reason there is a tower', room: 'suite', hidden: true,
    file: { Number: '5', Clearance: 'All of it', Floor: 'All of them', Reports: 'To no one' },
    note: 'Look outside. Every light in the building just came on.'
  },
  clyde: {
    name: 'Clyde', role: 'CEO', room: 'ceo', photo: 'clyde.webp',
    file: { Floor: '54', Clearance: 'Signs the clearances', Meetings: 'You will be told', 'Open door policy': 'It is a very heavy door' },
    note: 'This search has been reported to the CEO’s office.'
  },
  kurt: {
    name: 'Kurt Warner', role: 'Honorary Super Soldier', room: 'ceo', photo: 'kurt.webp', honor: true,
    file: { Status: 'Honorary', Clearance: 'Lifetime, every floor', Floor: 'Any of them', 'Wall of honor': 'CEO’s office, left wall' },
    note: 'Had AR5’s back after the 5 interception game, when it was not popular. The tower does not forget who showed up.'
  },
  hooyan: {
    name: 'Hooyan', role: 'President', room: 'president', photo: 'hooyan.webp',
    file: { Floor: '50', Clearance: 'Presidential', 'Term limit': 'Removed', 'Executive orders': 'Mostly lunch' },
    note: 'All portraits of the President must be hung level. They are checked.'
  },
  taylor: {
    name: 'Taylor', role: 'First Lady of the Tower', room: 'lounge', photo: 'taylor.webp',
    file: { Floor: '45', Clearance: 'Never been asked for it', Entrance: 'Everyone stands', 'Best table': 'Already taken' },
    note: 'The motorcade is three elevators long.'
  },
  antoine: {
    name: 'Antoine', role: 'Anthony’s personal bodyguard', room: 'suite', photo: 'antoine.webp',
    file: { Position: 'Within 3 feet of AR', Clearance: 'Wherever AR is', Blinks: '2 this season', 'Days off': 'Declined' },
    note: 'Has never missed a block. Has never been introduced to a blitz that wanted to meet twice.'
  },
  rachael: {
    name: 'Rachael', role: 'Chief of Staff', room: 'staff', photo: 'rachael.webp',
    file: { Floor: '53', Clearance: 'Decides yours', Calendar: 'AR’s, not yours', 'Meetings denied today': '555' },
    note: 'Promoted from Operations. If you want five minutes with AR, she is the five minutes.'
  },
  dashawn: {
    name: 'Dashawn', role: 'Director of Social Media', room: 'social', photo: 'dashawn.webp',
    file: { Floor: '10', Clearance: 'Every account, every password', 'Posts today': '55 and counting', 'Screen time': 'Yes' },
    note: 'Already posted about this search. It is doing numbers.'
  },
  frank: {
    name: 'Frank', role: 'Super Soldier Muscle', room: 'armory', photo: 'frank.webp',
    file: { Floor: '32', Clearance: 'Whatever door is in front of him', 'Bench press': 'Yes', Mask: 'Off, for now' },
    note: 'Took the mask off for the badge photo. Put it back on the second you started reading this.'
  },
  rond: {
    name: 'Ron’D', role: 'Recovery Coach', room: 'pool', photo: 'rond.webp',
    file: { Floor: '35', Clearance: 'Pool deck, ice bath, the good towels', 'Ice bath record': '5 hours, 5 minutes', Stopwatch: 'Has never been stopped' },
    note: 'Keeps AR fresh for Sunday. Keeps everyone else in the ice bath until they apologize.'
  },
  ron: {
    name: 'Ron', role: 'Data Engineering Director', room: 'data', photo: 'ron.webp',
    file: { Floor: '25', Clearance: 'Read and write', 'Sample size': 'Every throw', 'Margin of error': 'Fired' },
    note: 'Ron had you in a dashboard before you finished typing.'
  },
  fadi: {
    name: 'Fadi', role: 'Spokesperson', room: 'press', photo: 'fadi.webp',
    file: { Floor: '15', Clearance: 'On the record', 'Favorite phrase': 'Next question', 'Statements retracted': '0' },
    note: 'Speaks for the tower. The tower has asked for a little less of it.'
  },
  evan: {
    name: 'Evan', role: 'Head of HR', room: 'hr', photo: 'evan.webp',
    file: { Floor: '4', Clearance: 'Knows what you posted', 'Complaints received': '5,017', 'Complaints resolved': 'Define resolved' },
    note: 'Would like to see you. Bring nothing. Sit in the small chair.'
  },
  bigo: {
    name: 'Big O', role: 'Security Dog', room: 'lobby', photo: 'bigo.webp',
    file: { Post: 'The front door', Clearance: 'Decides yours', 'People who got past': '0', 'People who tried': '41' },
    note: 'Has not looked away from the entrance since the building opened.'
  },
  key: {
    name: 'Key', role: 'Enforcer', room: 'enforcement', photo: 'key.webp',
    file: { Floor: 'Basement', Clearance: 'Has the keys', Warnings: 'One, and this was it', 'Open cases': 'None. They close.' },
    note: 'Key already knows you looked.'
  },
  nikell: {
    name: 'N█k█ll', role: 'Undercover Secret Agent', hidden: true, photo: 'nikell.webp',
    file: { Assignment: 'Deep cover in every rival film room', Cover: 'Wears the other team’s hat. Hates it.', 'Under the coat': 'A number 5 jersey', 'Reports to': 'AR. Only AR.' },
    note: 'Knows every defense’s plan for AR before the defense does. Brings it straight to Ron. If found, act natural. You are not acting natural.'
  },
  undisputed: {
    name: 'Undisputed', role: 'Resident of Cell 1', room: 'prison', jail: true, photo: 'undisputed.webp',
    file: { Crime: 'The timeline', Sentence: 'Until further notice', Visitors: '0, ever', Appeals: 'Laughed at' },
    note: 'The one thing everybody in the tower agrees on.'
  },
  daniel: {
    name: 'Daniel Jones', role: 'Resident of Cell 1', room: 'prison', jail: true, photo: 'daniel.webp',
    file: { Crime: 'Wearing the Shoe', Released: 'By the Colts', Detained: 'By us', 'Escape attempts': '1. Tripped.' },
    note: 'Bottom bunk. Did not get to choose.'
  },
  blaine: {
    name: 'Blaine', role: 'Prison Security Guard', room: 'prison', photo: 'blaine.webp',
    file: { Post: 'Cell 1, both sides of the bars', Clearance: 'The keys, all of them', Smiles: '0 on shift', 'Takes heard': 'Every single one' },
    note: 'Has listened to Undisputed for three straight shifts. Has not blinked. Has not laughed.'
  },
  nick: {
    name: 'Nick Lee', role: 'Chief Pilot, Air 5', room: 'helipad', photo: 'nick.webp',
    file: { Callsign: 'Five', Passengers: '1, and you know who', 'Top speed': '4.43, like the 40', Clearance: '40.5 inches above yours' },
    note: 'Has never taken the sunglasses off. Not at night. Not in the elevator. Says he will when AR misses a throw.'
  }
};

const ALIASES = {
  ar: 'anthony', ar5: 'anthony', '5': 'anthony', richardson: 'anthony', tony: 'anthony', ant: 'anthony',
  'big o': 'bigo', big: 'bigo', o: 'bigo',
  rachel: 'rachael', nikel: 'nikell', nickell: 'nikell', dan: 'daniel', danny: 'daniel', dj: 'daniel', jones: 'daniel',
  guard: 'blaine', security: 'blaine',
  lee: 'nick', nicholas: 'nick', pilot: 'nick',
  ops: 'rachael', operations: 'rachael', staff: 'rachael', chief: 'rachael', 'chief of staff': 'rachael', ceo: 'clyde',
  warner: 'kurt', 'kurt warner': 'kurt',
  'ron d': 'rond', recovery: 'rond', coach: 'rond',
  punisher: 'frank', muscle: 'frank', franky: 'frank', frankie: 'frank',
  deshawn: 'dashawn', deshaun: 'dashawn', dashaun: 'dashawn', shawn: 'dashawn', social: 'dashawn', media: 'dashawn'
};

// Said when somebody clicks the pair of eyes that sometimes turns up in a room.
const NIKELL = ['Nobody was there.', 'That was a reflection. Of a person. Who does not work here.', 'You saw a plant.', 'The eyes have asked you to delete this.', 'Whoever it was had a number 5 under their coat. That is all you get.', 'A voice from the dark: “Cover 2. Blitz off the left edge.” Then nothing. AR already knows.'];

const ROOMS = [
  {
    id: 'helipad', floor: 'H', name: 'Helipad', win: [62, 24, 17, 8],
    text: 'Arrivals, departures, and one parking spot nobody else is allowed to use. Nick makes sure of it.',
    alt: 'A black helicopter with blue trim and AIR 5 on its tail on the glowing rooftop landing pad, with a giant chrome AR set into the pad. Nick, the pilot, stands to the right in sunglasses and a navy flight jacket with a number 5 patch, under a stormy sky over the city',
    hello: 'Windy. Hold on to your takes. Nick is not holding on to anything.',
    things: [
      { name: 'Helicopter', at: [41, 23, 36, 26], say: ['Fueled up and ready. It can fly 80 yards on its back foot.', 'The seat is already adjusted to 6 foot 4.', 'Please stop asking to sit in it.'] },
      { name: 'Tail', at: [67, 26, 10, 14], say: ['AIR 5. Nick asked for Air Force One. They said no. Nick made his own.', 'Painted in Colts blue. The paint was approved by Hooyan.'] },
      { name: 'Nick', at: [78.5, 25, 12.5, 48], say: ['Only one passenger has ever flown with Nick. He is 6 foot 4 and he sits up front.', 'You asked for a ride. Nick looked at you through the sunglasses. That was the answer.', 'Pre-flight checklist: fuel, rotors, the number 5. In that order. Actually, the 5 first.', 'Nick does not need a runway. Neither does AR. They both just go.', 'He flew over the stadium once and the whole place started chanting. They thought it was AR. Nick let them.'] },
      { name: 'Landing pad', at: [19, 52, 58, 20], say: ['Rated for 244 pounds of quarterback at full speed.', 'The scuff marks are from hurdling.'] },
      { name: 'Skyline', at: [91, 14, 9, 26], say: ['You can see Lucas Oil Stadium from here. It can see us too.', 'Somewhere down there, someone is typing a bad take. Ron has it on a chart.'] }
    ]
  },
  {
    id: 'suite', floor: '55', name: 'AR’s suite', win: [33.5, 11, 7, 4.5], eyes: [80, 7],
    text: 'Top of the tower. Antoine lets you look from the doorway.',
    alt: 'Antoine in a black suit and earpiece guarding a velvet rope, with a penthouse bedroom and a spotlighted number 5 jersey behind',
    hello: 'You are standing in the doorway. Stay there.',
    things: [
      { name: 'Jersey case', at: [62, 8, 11, 57], say: ['Do not touch the glass. You touched the glass.', 'It hums a little if you get close.'] },
      { name: 'Antoine', at: [73, 10, 27, 88], dot: 46, say: ['“That is close enough.”', '“He is sleeping. You are whispering. Keep it that way.”', 'He said something into the earpiece. The elevator is now waiting for you.'] },
      { name: 'Bed', at: [10, 37, 46, 20], say: ['King size. It was the only size considered.', 'Eight hours a night. The whole tower goes quiet for it.'] }
    ]
  },
  {
    id: 'ceo', floor: '54', name: 'CEO’s office', win: [43, 11.5, 14, 4], eyes: [92, 8],
    text: 'Clyde runs the building from here. You do not have an appointment.',
    alt: 'Clyde in a black suit smiling from his leather chair behind a huge marble desk, beside a gold-framed photo of Kurt Warner above a brass Honorary Super Soldier plaque, with a red button under glass and a chess board, next to a framed photo of Anthony Richardson from behind, name and number 5 on the jersey',
    hello: 'Clyde has been expecting you. That is not good news.',
    things: [
      { name: 'Kurt Warner', at: [5.2, 4.5, 12.4, 40], dot: 80, say: ['Honorary Super Soldier. After the 5 interception game, he still had AR’s back. Clyde had this frame made the same night.', 'Lifetime clearance to every floor. Big O salutes the frame on his way in.', 'Clyde dusts this frame himself every morning, before he touches the chess board.', 'The only plaque in the building nobody had to earn twice.'] },
      { name: 'Red button', at: [20, 45, 22, 38], shake: true, say: ['You pressed it. Somewhere, a man was just fired.', 'You pressed it again. He was rehired and fired.', 'It is wired to nothing now. Clyde just likes to see who does it.'] },
      { name: 'Chess board', at: [50, 46, 43, 23], say: ['Clyde is playing both sides and winning.', 'Mate in five. Of course it is five.'] },
      { name: 'The photo', at: [65, 14.2, 21.7, 20.2], dot: 93, say: ['It faces the visitor chair. That is not an accident.', 'Clyde’s favorite view of him: walking up to the line like he already read the ending.', 'You asked who that is. The name is on the jersey. So is your exit.'] },
      { name: 'Clyde', at: [33.5, 14, 24, 30], dot: 88, say: ['“You have thirty seconds. I started counting in the elevator.”', '“Great meeting.” There was no meeting.', '“Bench him? Security.” Big O is already in the doorway.'] }
    ]
  },
  {
    id: 'staff', floor: '53', name: 'Chief of Staff', win: [30, 17, 3, 13], eyes: [2, 6],
    text: 'Rachael’s office. Nobody gets to AR without getting past her first, and nobody gets past her.',
    alt: 'Rachael smiling in a navy blazer with an earpiece, holding a tablet, in a navy and gold office with a tall door marked with a gold 5 behind a royal blue velvet rope and a By Appointment sign, five clocks all reading 5:55 above a big AR’s Schedule board, and a glass desk with a Chief of Staff nameplate, two phones, a red DENIED stamp, a stack of papers and a number 5 mug, with the night skyline and clouds outside',
    hello: '“Do you have an appointment?”',
    things: [
      { name: 'Rachael', at: [25, 34.5, 20, 65.5], dot: 62, say: ['“Do you have an appointment?” You do not. She checked.', '“AR’s next opening is in 2031. I can put you on the waitlist for the waitlist.”', '“I never say no. I say ‘let me check.’ Then the stamp says no.”', '“Clyde runs the company. I run Clyde’s calendar.”', '“Who did you help win today?” She still asks. That is how she got promoted.'] },
      { name: 'The door', at: [5, 10, 19, 42], say: ['AR’s suite is two floors up. This door is the only way there. Do not ask how.', 'Big O tried the door once, as a test. He passed the test. He did not get through the door.'] },
      { name: 'Velvet rope', at: [5, 53, 19, 23], say: ['Royal blue velvet. Stronger than steel.', 'You touched the rope. Rachael booked you in for Never, 5:55.'] },
      { name: 'Clocks', at: [35, 21.5, 38, 7.5], say: ['Five clocks, five time zones. They all say 5:55, because AR’s time is the only time.', 'She is never late. Time is late.'] },
      { name: 'AR’s schedule', at: [45.5, 29.5, 26.5, 29], say: ['Every block says the same thing: Win.', 'Tuesday 5:55: ice bath with Ron’D. Tuesday 5:56: be him.', 'Your meeting is on there somewhere. Keep scrolling. Keep scrolling. It is in 2031.'] },
      { name: 'Nameplate', at: [59, 68, 12.5, 7], say: ['Chief of Staff. Promoted from Operations. Operations still calls her first.', 'Solid brass. Clyde’s says CEO. Hers is bigger.'] },
      { name: 'DENIED stamp', at: [75, 66, 4.5, 9], shake: true, say: ['DENIED.', 'DENIED. You did not even ask for anything.', 'She stamped your search. It is in the pile now.'] },
      { name: 'The pile', at: [80.5, 65, 12, 6], say: ['Meeting requests for AR. Every one stamped. The pile grows faster than the bad takes.', 'Somewhere in there is a request from a reporter who called AR a bust. It is at the bottom. It will stay at the bottom.'] },
      { name: 'Mug', at: [84.5, 71.5, 6.5, 8], say: ['The number 5 mug came up from Operations with her. Do not touch the mug.', 'Black coffee. Refilled at 5:55. Every 5:55.'] },
      { name: 'Phones', at: [48.5, 59.5, 14, 7.5], say: ['One line is for AR. The other is for everyone else. Guess which one she picks up.', 'The left phone rang. It was Clyde. She put him on hold.'] },
      { name: 'Chair', at: [75, 53, 12.5, 12], say: ['She has never sat in it. Sitting is for people without a schedule.'] },
      { name: 'Windows', at: [76, 8, 24, 42], say: ['Fifty-three floors up. The clouds need an appointment too.', 'She can see the stadium from here. She has it booked through February.'] }
    ]
  },
  {
    id: 'president', floor: '50', name: 'President’s office', win: [32.5, 38, 11, 5], eyes: [8, 24],
    text: 'Hooyan’s office. Stand when the bell rings.',
    alt: 'Hooyan in a black suit behind a marble desk with a red phone and a gold bell, between two flags with a 5 on them, under a framed photo of Anthony Richardson saluting',
    hello: 'Please remain standing for the President.',
    things: [
      { name: 'Red phone', at: [27, 49, 14, 11], say: ['A direct line to the huddle.', 'It rang once. The caller said “let him throw it” and hung up. The caller was Hooyan.'] },
      { name: 'Bell', at: [63, 51, 7, 9], shake: true, say: ['You rang the bell. The whole floor is now standing. Nobody knows why.', 'Twice means parade. The parade has been booked.'] },
      { name: 'The portrait', at: [37, 3, 26, 26], dot: 4, say: ['You salute it. It is already saluting you.', 'Other presidents hang a picture of themselves. Hooyan hung the reason.', 'The frame is gold. The frame is also not the point.'] },
      { name: 'Flag', at: [65.5, 5, 9, 47], dot: 86, say: ['The flag of the tower. One number. No further design was needed.', 'It is raised every morning at 5:05.'] },
      { name: 'Hooyan', at: [41.5, 30, 18.5, 25], dot: 84, say: ['“I have reviewed your take. It has been vetoed.”', '“AR starts. That is not a prediction. That is an executive order.”', 'Hooyan nodded once. You have been dismissed.'] }
    ]
  },
  {
    id: 'lounge', floor: '45', name: 'Lounge', win: [32.5, 44, 8, 5], eyes: [83, 58],
    text: 'Game day headquarters. The bar takes good takes as payment.',
    alt: 'Taylor smiling from a stool at a blue neon bar with a neon 5 over the fireplace, Anthony Richardson celebrating on the big TV, and a potted plant with binoculars in it',
    hello: 'First round is on Fadi. Fadi has not been told.',
    things: [
      { name: 'Taylor', at: [17, 20, 25, 78], dot: 42, say: ['“Sit anywhere. Not there.”', '“I heard your take from across the room. We all did.”', '“Drinks are on the house. I am the house.”'] },
      { name: 'Bar', at: [3, 13, 14, 34], say: ['House special: the Deep Ball. It takes a while to come down.', 'No, we do not serve checkdowns.', 'Your tab says 4 for 17. That is not a price, it is a memory. Pay up.'] },
      { name: 'Potted plant', at: [73, 25, 19, 17], say: ['It is a plant.', 'It is still a plant. It leaned in, but it is a plant.', 'The plant would like you to talk about something else.'] },
      { name: 'The TV', at: [44.8, 26.2, 20.6, 15.2], dot: 95, say: ['It gets one channel. Nobody has asked for the remote.', 'The sound is off. You can still hear him.', 'Someone tried to put on another game. We do not talk about someone.'] },
      { name: 'Neon 5', at: [34.8, 25.2, 4.4, 10], dot: 2, say: ['It is always 5 o’clock in here.', 'The bill for this sign is enormous. HR filed the complaint. You know where that went.'] },
      { name: 'Fireplace', at: [33.5, 36, 7.5, 7], say: ['Fueled entirely by printed-out bust takes.', 'Someone put a mock draft in there. It went up fast.'] }
    ]
  },
  {
    id: 'theater', floor: '40', name: 'Theater', win: [32.5, 50, 6, 5], eyes: [5, 45],
    text: 'One film. He has not come down yet.',
    alt: 'Rows of black leather recliners facing a giant screen showing a glowing 5 and Anthony Richardson leaping in the end zone with the ball held high',
    hello: 'Now showing: the leap. Again.',
    things: [
      { name: 'Screen', at: [24, 21, 52, 35], say: ['He is still in the air. He took off on Tuesday.', 'All-22, all night, all 5.', 'Critics call it “a lot of the same touchdown.” Critics are not allowed back.'] },
      { name: 'Popcorn', at: [80.5, 36, 12, 26], say: ['Free for Super Soldiers. Eleven dollars for everyone else.', 'Extra butter. The receivers have been warned.'] },
      { name: 'Best seat', at: [70, 69, 30, 31], say: ['Reserved for AR. It reclines further than you are comfortable with.', 'You sat in it for one second. Antoine has written it down.'] }
    ]
  },
  {
    id: 'pool', floor: '35', name: 'Pool and spa', win: [48, 40, 9, 7], eyes: [64, 25],
    text: 'Recovery floor. Ron’D runs it: cold tubs, warm lights, no doubters in the water.',
    alt: 'Ron’D smiling in a royal blue RECOVERY quarter-zip with a towel on his shoulder, a stopwatch and a foam roller, beside an indoor pool with blue lights, a waterfall wall, a horseshoe-shaped float, AR towels and a giant 5 glowing on the pool floor',
    hello: 'No running. Unless it is a designed run.',
    things: [
      { name: 'Ron’D', at: [39.5, 32.7, 25.5, 67.3], dot: 55, say: ['“Ice bath first. Then the foam roller. Then you can talk about AR.”', '“His arm is not sore. The ball is sore.”', '“I time everything. AR ran a 4.43. My lunch break is 4.43.”', '“Hydrate. Stretch. Stop reading the comments.”', '“Recovery is a mindset. The mindset is: he is him.”'] },
      { name: 'Horseshoe float', at: [65, 49.8, 12.6, 12.2], say: ['Good luck floats.', 'Weight limit: one horse.'] },
      { name: 'The 5', at: [70.6, 59.2, 24.7, 16.6], dot: 99, say: ['It is painted on the bottom. It is still the deepest ball in the building.', 'You can see it from the helipad. That was the whole budget.', 'Swim over it once for luck. Twice is showing off.'] },
      { name: 'AR towels', at: [14.2, 48.4, 7.8, 11.3], say: ['Take one. Kidding. Put it back.', 'They come out of the dryer already warm on AR.'] },
      { name: 'Ice bath', at: [3.5, 63, 36, 35], say: ['34 degrees. AR calls it lukewarm.', 'Big O does an hour in it and does not blink.'] },
      { name: 'Waterfall', at: [26, 21, 13.5, 29], say: ['There is no secret room behind the waterfall.', 'Please stop checking behind the waterfall.'] }
    ]
  },
  {
    id: 'armory', floor: '32', name: 'The Armory', win: [29.5, 57, 4, 9], eyes: [60, 24],
    text: 'Frank’s floor. The Super Soldiers’ muscle trains here, and so does anyone who doubted AR, once.',
    alt: 'Frank, a big bearded man in a black tactical vest holding a skull balaclava, standing with his arms crossed in a dark weight room with a white spray-painted skull wearing a number 5 football helmet on the wall, an AR5 squat rack, a taped punching bag, a HIT LIST whiteboard with every line crossed out, a training dummy in a red jersey and a giant tractor tire by the night city windows',
    hello: 'Frank does not say hello. Frank nods. You have been nodded at.',
    things: [
      { name: 'Frank', at: [44.5, 31, 13.5, 56], dot: 72, say: ['Frank nods. That was the whole conversation.', 'He benched the squat rack. With the plates on. Then put it back exactly where it was.', 'Somebody said AR can’t throw. Frank wrote it down.', 'He took the mask off for you. That is the nicest thing Frank has ever done.', 'He takes the stairs. All 32 floors. Carrying the elevator.'] },
      { name: 'Hit list', at: [60.5, 31, 12.5, 18], say: ['Every name on it said AR was a bust. Every name is crossed out.', 'They were not hurt. They were corrected. Some of them post Super Soldier content now.', 'There is room for one more name. Choose your next tweet carefully.'] },
      { name: 'The skull', at: [22, 7, 36, 23], say: ['Frank painted it himself, in one night, with one can.', 'It wears a helmet because Frank believes in safety.', 'The 5 was not optional.'] },
      { name: 'Punching bag', at: [24.5, 30, 5.5, 30], shake: true, say: ['You hit it. It did not move. Frank saw that.', 'The duct tape is holding it together. Frank is holding the duct tape together.'] },
      { name: 'Squat rack', at: [0, 12, 21, 66], say: ['Warm-up weight. For Frank. Do not touch it.', 'Every plate says AR5, so every rep counts for him.'] },
      { name: 'Chalk', at: [8, 79.7, 8, 12.5], say: ['Not chalk. Crushed doubts.', 'Frank uses a whole bucket a day. His hands are dry from all the receipts.'] },
      { name: 'Dumbbells', at: [31, 50, 13, 17], say: ['They go up to 150. Frank asked for heavier ones. They do not make heavier ones.', 'Re-rack your weights. Frank is watching. Frank is always watching.'] },
      { name: 'Training dummy', at: [78, 38.5, 9, 30.5], say: ['Wears whatever jersey the next opponent wears.', 'This one has been through four seasons and one very long Tuesday.'] },
      { name: 'Protein shakes', at: [68, 46, 7.6, 20], say: ['Chocolate, vanilla and “5”. Do not ask what is in “5”.', 'Take one and Frank will know. He counts them.'] },
      { name: 'Tire', at: [74.5, 70, 25.5, 26], say: ['Off a monster truck. Frank flips it to warm up.', 'Frank flipped it out the window once. The people on 31 still talk about it.'] },
      { name: 'Windows', at: [87, 4, 13, 30], say: ['Frank watches the city from here. The city behaves.'] }
    ]
  },
  {
    id: 'field', floor: '30', name: 'Indoor field', win: [32, 67, 19, 7], eyes: [57, 22],
    text: '120 yards of turf on the thirtieth floor. The people on twenty-nine have complained.',
    alt: 'A full indoor football field with a big 5 at midfield and a hole burned through a target net',
    hello: 'The far windows are replaced weekly.',
    things: [
      { name: 'Target net', at: [71, 29, 25, 37], say: ['The hole is still smoking.', 'They stopped using nets. This one is a monument.'] },
      { name: 'Midfield', at: [31, 50, 33, 11], say: ['Painted by hand. All of it. Just the 5 took a year.', 'Wipe your feet before you step on the 5.'] },
      { name: 'Ball', at: [54.5, 68, 9, 20], shake: true, say: ['You threw it 23 yards. It is fine. Everybody starts somewhere.', 'You threw it out of the tower. Ron logged it as a completion.', 'Evan needs a word about the window.'] }
    ]
  },
  {
    id: 'data', floor: '25', name: 'Data room', win: [49, 50, 7, 6],
    text: 'Ron turns every snap into a chart. Every chart says start AR.',
    alt: 'A blue data center with three giant screens, a wall of servers, and Ron thinking behind a marble desk',
    hello: 'Do not unplug anything. Do not even look at the plugs.',
    things: [
      { name: 'The chart', at: [40, 25, 20.5, 18], say: ['It only goes up. Ron did not draw it.', 'The line is about to leave the building.', 'You asked what it measures. Ron said “yes.”'] },
      { name: 'The big screen', at: [61, 25, 22, 17], dot: 82, say: ['Every throw, from every angle, all day.', 'The screen saver is also AR.'] },
      { name: 'Servers', at: [90.5, 26, 9.5, 40], say: ['Every bad take ever posted, backed up three times.', 'Bad takes go in. Nothing comes out.', 'The warm one is just Undisputed’s replies.'] },
      { name: 'Books', at: [40, 65, 8, 8.5], say: ['Four books. They all end with “start AR.”', 'The bottom one is there to make it four.'] },
      { name: 'Ron', at: [51, 41, 21.5, 28], dot: 80, say: ['“I ran it 5 ways. Same answer.”', '“The data is in. It has been in since the draft.”', '“That is not an outlier. That is Anthony.”'] }
    ]
  },
  {
    id: 'ops', floor: '20', name: 'Operations', win: [58, 66.5, 5.5, 8], eyes: [12, 19],
    text: 'Operations. Rachael ran this floor until she was promoted to Chief of Staff. The job is open. The floor still runs on her schedule.',
    alt: 'A huge round blue-lit operations center, empty, with a headset left on the curved control console, a a neon sign reading Who did you help win today, an elevator diagram of the tower, an Air 5 cleared for takeoff screen, a Bad Takes Intercepted 5,555 counter, a clock at 5:55, a number 5 mug, empty workstations and windows over the night skyline',
    hello: 'The headset is still warm. Rachael is up on 53 now, and she can still hear you.',
    things: [
      { name: 'Her headset', at: [46, 54, 8, 9], say: ['Rachael left it here when she moved up to 53. It still picks up everything.', 'Put it on. You hear: “Who did you help win today?” She is on the line. She is always on the line.', 'The job is open. The headset is not. Do not touch the headset.'] },
      { name: 'The sign', at: [6.5, 25, 11.5, 21], dot: 96, say: ['Rachael asks everybody. Every morning. Even the elevator.', 'Wrong answers get reassigned to the prison. Blaine has the paperwork.'] },
      { name: 'Elevators', at: [20.7, 28, 10.3, 24], say: ['Every elevator in the building, live. The one going to 55 never waits.', 'Rachael can stop any car between floors. She has. Ask Undisputed.'] },
      { name: 'Air 5', at: [32.4, 30.8, 18.7, 9.3], dot: 88, say: ['Nick is cleared. Nick is always cleared.', 'Flight plan: the tower, the stadium, the end zone.'] },
      { name: 'Bad takes', at: [51.8, 30.5, 15.3, 10], dot: 92, say: ['It went up by one while you read this.', 'Intercepted, logged and sent down to Ron. Most of them come from Cell 1.'] },
      { name: 'Cameras', at: [56, 41, 11, 10.5], say: ['Every hallway on every floor. One camera only shows a coat. It is fine. It is one of ours.', 'You are on camera 6. Wave.'] },
      { name: 'Clock', at: [68.4, 31, 9, 8], say: ['It has said 5:55 since the tower opened. Rachael says it is right.', 'Shift starts at 5:55. Shift ends when AR says.'] },
      { name: 'Mug', at: [58.5, 56.5, 4, 5], say: ['Her spare number 5 mug. The real one went up to 53 with her.', 'You touched the mug. Rachael saw it on camera 6, from 33 floors up.'] },
      { name: 'Control board', at: [62.5, 55.5, 6.5, 5.5], shake: true, say: ['You flipped a switch. Every light in the tower blinked. Rachael did not look up.', 'That was the big red one. Every elevator is now express to 55.', '“Hands off the board.”'] },
      { name: 'Windows', at: [79, 23.5, 21, 27], say: ['Rachael used to check on the stadium from here every hour. Now she checks from 53, every half hour.', 'You can see the helipad lights from here. Nick just waved. Or that was a star.'] },
      { name: 'Empty desks', at: [6, 50, 13.5, 9.5], say: ['Every desk has a name on it. Rachael still runs all of them, from upstairs.', 'One chair is always warm. Nobody has ever seen who sits there.'] }
    ]
  },
  {
    id: 'press', floor: '15', name: 'Press room', win: [50, 59, 8, 6], eyes: [6, 30],
    text: 'Fadi takes your questions here and gives them back.',
    alt: 'Fadi smiling in a navy suit behind a chrome AR podium lined with microphones, facing rows of empty chairs',
    hello: 'You raised your hand. Fadi called on an empty chair.',
    things: [
      { name: 'Fadi', at: [41.5, 21, 17.5, 26], dot: 80, say: ['“No further questions.” There had been no questions.', '“We do not comment on hypotheticals, and losing is a hypothetical.”', '“Is he him? He is. Next.”', '“I have read your tweet. I have read it to the group. We laughed.”', '“For the Shoe. That is the whole statement.”'] },
      { name: 'Microphones', at: [35.8, 37, 5.6, 8.5], say: ['All these microphones. One of them is on.', 'You leaned in and said “testing.” It is already a headline.'] },
      { name: 'Camera', at: [80, 38, 16, 36], say: ['It has been recording this whole time. You were great.', 'Ron has already made a chart of it.'] },
      { name: 'Press seats', at: [0, 64, 32, 36], say: ['Every seat has a name on it. The national media seats are in the parking lot.', 'Somebody left a notebook. It just says “sorry” over and over.'] }
    ]
  },
  {
    id: 'social', floor: '10', name: 'Social Media', win: [51.5, 78, 11, 5.5], eyes: [80, 7],
    text: 'Dashawn runs every account the tower has. If AR did it, it is already posted. If you said something, it is already screenshotted.',
    alt: 'A blue-lit social media command room with Dashawn in a royal blue SOCIAL hoodie and gold chain holding up his phone, in front of a curved wall of screens reading #HEISHIM and 5,555,555 followers, a POST IT neon sign over a wall of phones covered in notifications, a ring light on a tripod, a framed number 5 jersey, a gaming chair with a 5 on it, a red RATIO button, an AR Tower floor 10 plaque and windows over the night skyline',
    hello: 'Dashawn looked up from his phone for half a second. You are in his story now.',
    things: [
      { name: 'Dashawn', at: [36, 40, 26.5, 60], dot: 55, say: ['“Hold still. Okay, you are posted.”', '“Engagement is up 555 percent. I did not do anything. AR threw a ball.”', '“I do not argue with doubters. I quote tweet them and go to lunch.”', '“Your take has been screenshotted, archived and sent to Ron. Have a good day.”', '“Caption: he is him. That is the whole caption.”'] },
      { name: 'Trending', at: [17, 18, 36, 22], dot: 80, say: ['Number 1 trending, every day since the tower opened. Dashawn says it is organic.', 'It was number 2 for four minutes once. Dashawn does not talk about those four minutes.'] },
      { name: 'Followers', at: [53.5, 18, 27.5, 22], dot: 80, say: ['5,555,555 followers. One more and the number gets ugly, so Dashawn blocks someone.', 'Every follower is a real person. Most of them are Super Soldiers. One of them is Ron with 40 accounts.'] },
      { name: 'POST IT', at: [3.3, 9, 11.6, 14], dot: 70, say: ['The only rule on this floor.', 'There used to be a second sign that said THINK FIRST. Nobody knows where it went.'] },
      { name: 'Phone wall', at: [1.5, 23, 11.5, 52], say: ['Every phone is a different account. Every account is AR. Every notification is love.', 'One phone is just for replying “he is him.” It has never been put down.'] },
      { name: 'Ring light', at: [13, 55, 8, 45], dot: 25, say: ['You stepped into the ring light. Dashawn went live. 80,000 people are watching you blink.', 'Good lighting is half the content. The other half is AR.'] },
      { name: 'Jersey', at: [25.7, 47.5, 6.7, 15], say: ['Signed. Framed. Posted 5,555 times.', 'Dashawn posts a picture of it every Sunday at 5:55. It gets more likes every time.'] },
      { name: 'Couch', at: [23, 63.5, 13, 11], say: ['The content couch. Nobody sits on it without a caption.', 'Big O took a nap here once. Dashawn got 2 million views out of it.'] },
      { name: 'Plaque', at: [84, 16, 7.5, 31], say: ['Floor 10. Close enough to the street to hear the doubters. Far enough up to ignore them.'] },
      { name: 'Chair', at: [79, 62.5, 9, 18], say: ['Dashawn has not sat in it since the tower opened. He posts standing up.', 'It spins. It also posts. Do not ask how.'] },
      { name: 'RATIO', at: [88, 80, 12, 14], shake: true, say: ['You pressed it. A doubter somewhere just got ratioed. They will feel it tomorrow.', 'You pressed it again. They deleted the tweet.', '“That button is not a toy.” He pressed it too.'] },
      { name: 'Windows', at: [92.5, 2, 7.5, 50], say: ['Dashawn can see the stadium lights from here. He has already posted them.', 'Somewhere out there, someone is typing a bad take. Dashawn can feel it.'] }
    ]
  },
  {
    id: 'hr', floor: '4', name: 'Human Resources', win: [63, 82, 20, 6], eyes: [7, 30],
    text: 'Evan has your file open. It is thicker than you hoped.',
    alt: 'Evan sitting unimpressed at a desk in a glass-walled office with a tall stack of complaint folders and a red complaints box that is a shredder, under a poster of Anthony Richardson saluting that says Respect the 5',
    hello: 'Sit down. Not there.',
    things: [
      { name: 'Evan', at: [40, 30, 20, 27], dot: 82, say: ['“I am not mad. I am documenting.”', '“This is a safe space. It is also being recorded.”', '“Let us circle back to what you posted in Week 3.”'] },
      { name: 'Complaints box', at: [66, 36, 14, 23], say: ['You filed a complaint. Brrrrrrrt.', 'You filed a complaint about the complaint box. Brrrrrrrt.', 'HR thanks you for your feedback, which no longer exists.'] },
      { name: 'The poster', at: [63, 16.6, 17.4, 19.1], dot: 4, say: ['The entire employee handbook, on one page.', 'It used to say “teamwork.” Evan had it corrected.', 'You nodded at it. Good. That was the training.'] },
      { name: 'Folders', at: [20, 2, 21, 57], shake: true, say: ['All of these are about Undisputed.', 'You moved one folder. It is structural. Please put it back.'] },
      { name: 'Small chair', at: [43, 63, 15, 36], say: ['“So. Tell me about a time you doubted AR.”', '“And where do you see yourself in five years? Wrong. Five is taken.”', 'The chair is two inches lower than it was a minute ago.'] }
    ]
  },
  {
    id: 'lobby', floor: 'L', name: 'Lobby', win: [24, 77, 27, 8], eyes: [20, 37],
    text: 'Everyone is welcome. Everyone also goes through Big O.',
    alt: 'Big O in a navy security uniform and SECURITY cap, a badge on his chest and a radio on his shoulder, standing guard with crossed arms in a black marble lobby with a chrome AR over the front desk, a blue staircase and a security gate',
    hello: 'Welcome to the tower. Big O saw you coming from the parking lot.',
    things: [
      { name: 'Directory', at: [29, 53, 9, 8], open: true },
      { name: 'Big O', at: [66, 20, 29, 78], dot: 44, say: ['“Name.” You gave your name. “No.”', 'Big O has not blinked since you walked in. You have blinked eleven times. Big O counted.', '“You are good.” You have never been prouder of anything.'] },
      { name: 'Scanner', at: [8, 44, 11.5, 34], shake: true, say: ['It beeped. Big O looked at you. You confessed to something from 2019.', 'Step back. Go again. You are now carrying one fewer bad take.', 'It has never been wrong. Big O checks anyway.'] },
      { name: 'Velvet rope', at: [19, 62, 8.5, 18], say: ['You stepped over it. You are back outside it. You did not see how.', 'The rope is decorative. Big O is the security.'] },
      { name: 'The AR', at: [38, 29, 24, 23], say: ['Solid chrome. Polished every hour by people who volunteered.', 'You bowed a little. Everyone does.'] }
    ]
  },
  {
    id: 'enforcement', floor: 'B', name: 'Enforcement', win: [64, 90, 18, 7], eyes: [61, 64],
    text: 'Key’s floor. If you were sent here, you know why. Key is already waiting.',
    alt: 'Key in a red backwards cap, a black tactical vest with an ENFORCEMENT patch and taped fists, cracking his knuckles with a ring of keys on his belt, in a dark basement room with a vault door, a punching bag, a rack of number 5 jerseys and foam fingers, and one chair under a hanging lamp beside a framed photo of Anthony Richardson throwing',
    hello: 'The door closed behind you. It does that.',
    things: [
      { name: 'Key', at: [33, 37.6, 24, 62.4], dot: 45, say: ['“You know why you are here.”', '“You called him a bust in 2024. I have the screenshot. I have all the screenshots.”', '“The knuckles crack once for every bad take. You will be here a while.”', '“Every key on this ring opens a door. This one opens yours.”', '“I am not mad. I am just going to stand here until you say he is him.”'] },
      { name: 'Vault door', at: [6, 13, 27, 60], say: ['Behind this door: every deleted tweet.', 'You knocked. Something knocked back.'] },
      { name: 'Punching bag', at: [38, 22, 9, 15.5], shake: true, say: ['It has a face drawn on it. You recognize the face.', 'The bag apologized.'] },
      { name: 'The chair', at: [71, 50, 15, 29], say: ['“Say it. Say he is him.”', '“Good. Now say it like you mean it.”', '“You can go. Key will be in touch. Key is always in touch.”'] },
      { name: 'Foam fingers', at: [59, 46, 13, 13], say: ['Four of them. Key only uses one.', 'Issued to staff for emergencies. Every first down is an emergency.'] },
      { name: 'Jerseys', at: [57, 21, 14.5, 24], say: ['One size. It fits everyone who apologizes.', 'You leave wearing one. That is how we know it worked.'] },
      { name: 'The photo', at: [74.3, 32, 11.1, 12.2], dot: 92, say: ['It hangs where you have to look at it. From the chair.', 'He is looking downfield. You are not even in his progression.'] },
      { name: 'Keys', at: [86, 13, 13, 37], say: ['Every key in the tower, and one for your place.', 'That is where the name comes from. Do not ask a follow-up.'] }
    ]
  },
  {
    id: 'prison', floor: 'X', name: 'The prison', win: [91, 84, 9, 12], jail: true,
    text: 'Not part of the tower, on purpose. One cell, two inmates, one guard, no visitors before you.',
    alt: 'A red-lit prison cell seen from the corridor. Blaine, a security guard in a navy uniform and a SECURITY cap, stands in front of the bars with his arms crossed and a stern face, keys and a baton on his belt. Behind the bars, Daniel Jones in a number 17 jersey sits glumly on a bottom bunk next to a cracked phone, a cartoon inmate in an orange jumpsuit, chained to a football, waves a foam finger that says Bench AR, and a spare 17 jersey hangs on the wall beside a barred window facing the tower',
    hello: 'Blaine: “Visiting hours are five minutes.” Undisputed: “Finally, a visitor.” Daniel: “They are here to laugh.”',
    things: [
      { name: 'Blaine', at: [38, 12, 19, 83], say: ['Blaine does not look at you. Blaine looks through you.', 'You ask how his day is going. He tells you that is not a visitor question.', 'Undisputed has been explaining the timeline to him for six hours. His face has not moved.', 'You try to make him smile. He writes your name down.', 'He checks the keys. All of them. Twice. Then he looks at you again.'] },
      { name: 'Daniel', at: [14, 36, 16.5, 41], say: ['Daniel: “I started here, you know.” Blaine: “Sit down.” Daniel: “I am sitting.” Blaine: “Sit down more.”', 'Daniel: “What are you in for?” Undisputed: “Being right.” Blaine, without turning around: “No.”', 'Daniel: “Is there any chance of parole?” Blaine taps the keys. Daniel stops asking.'] },
      { name: 'Listen in', at: [71, 29, 17, 43], say: ['Undisputed: “Debate me.” Blaine: “No.”', 'Undisputed: “I have a thread about this.” Daniel: “Guard. Guard!” Blaine: “I heard. I chose not to.”', 'Undisputed: “They will miss me.” The tower, in the distance, throws a party.', 'He waves the foam finger at Blaine. Blaine stares at the foam finger until it lowers itself.'] },
      { name: 'Jersey', at: [30.5, 27, 7.5, 18], say: ['Size: returned.', 'He asked if he could keep it. Nobody else had asked for it.'] },
      { name: 'Phone', at: [12, 62, 6.5, 6], say: ['No signal. Blaine made sure.', '214 unsent posts. All of them start with “Actually”.'] },
      { name: 'Window', at: [54.5, 21, 14, 22], say: ['A perfect view of the tower. That is the punishment.', 'At night the AR sign lights up the whole cell. It cannot be turned off.'] },
      { name: 'Toilet', at: [56.5, 47, 5.5, 18.5], say: ['Undisputed’s take archive.', 'It has better opinions than one of the inmates.'] },
      { name: 'Ask for their release', at: [63, 44.5, 4.5, 9.5], shake: true, say: ['Blaine steps in front of the lock. Denied.', 'Denied by HR, the CEO and the President. Big O laughed, which nobody had seen before. Blaine did not.', 'A vote was held. It was the fastest vote in tower history.'] }
    ]
  }
];

// Rooms that are not on the elevator panel or the tower. The first one is where Nikell's trail ends:
// the "Follow the trail" button on his badge.
const SECRET = [
  {
    id: 'safehouse', floor: '?', name: 'The safehouse', secret: true,
    text: 'This floor is not on the panel. This room is not on the floor. You are not in it.',
    alt: 'A dark wood-paneled spy office at night. Nikell, in a wet trench coat, black fedora, sunglasses and an earpiece, sits at a desk with a sly smile and a blue number 5 jersey under his coat. A corkboard of football photos and plays tied together with red string circles a big red 5. Monitors on the back wall play game film of defenses, a blue 5 jersey and a spare fedora hang on a coat rack, a green banker’s lamp lights a rotary phone, a coffee cup and a folder stamped TOP SECRET, and a rainy window looks out at the AR tower',
    hello: 'N█k█ll: “Took you long enough. Sit. You were never here.”',
    things: [
      { name: 'N█k█ll', at: [45, 22, 43, 57], dot: 75, say: ['“Every defense in the league has a plan for AR. I have every plan.”', '“My cover? I wear the other team’s hat. Every Sunday. It itches.”', '“Ron gets the numbers. Key gets the names. AR gets the answers. You get nothing.”', '“The glasses stay on. I have seen things in film rooms you would not believe.”', '“You found me. That means I let you. Do not tell Big O.”'] },
      { name: 'The board', at: [0, 6, 31.5, 56], say: ['Every red string ends at the 5. Every single one.', 'Thirty-one defensive coordinators. Thirty-one plans to stop AR. All of them pinned here. None of them worked.', 'One photo is just a blitz with “LOL” written on it.'] },
      { name: 'Film', at: [47.5, 4, 29, 18], say: ['Rival film rooms, live. They have not noticed the extra guy in the back row.', 'He has watched this blitz 400 times. AR only needed to see it once.'] },
      { name: 'Jersey', at: [31.7, 24, 12, 35.5], say: ['The spare. He wears one under the coat. Always.', 'Washed in secret. Dried in secret. Folded by Antoine, who also does not know about this room.'] },
      { name: 'TOP SECRET folder', at: [42.6, 79, 35.8, 13], shake: true, say: ['You reach for it. N█k█ll clears his throat. You stop.', 'Operation 5. Page one says “He starts.” Every other page is redacted.', 'You read one line. The lights flickered. Put it back.'] },
      { name: 'Rotary phone', at: [0, 70, 23, 23], say: ['One line. It only calls Ron.', 'It rang once. He said “Cover 2” and hung up. AR threw a touchdown four minutes later.'] },
      { name: 'Coffee', at: [30.6, 71, 9, 9], say: ['Still hot. It is always still hot. Nobody has seen him make it.'] },
      { name: 'Window', at: [88, 4, 12, 60], say: ['The tower, from somewhere you cannot find on a map.', 'The AR sign is the only light he trusts.'] }
    ]
  }
];
