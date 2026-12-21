// E-School EW · course content
// Question types (correct option is always written FIRST; the app mixes the order):
//   ["choose", prompt, [correct, wrong, wrong]]
//   ["fill",   prompt with ___, [correct, wrong, wrong], full sentence]
//   ["listen", sentence, [correct, wrong, wrong]]
//   ["order",  sentence]   (student puts the words in order)
window.COURSE = [
{unit:"Unit 1", lessons:[
 {title:"Greetings", sub:"Nuyoo",
  rule:"Good morning (before 12 pm) · Good afternoon (12 pm to 6 pm) · Good evening (after 6 pm) · Good night (when you leave at night or go to bed).",
  ex:[
   ["Hello!","Bonjour ! / Salut !","Nuyu nala / fay naa la"],
   ["Hi!","Salut !","Nuyu nala / fay naa la"],
   ["Good *morning*.","Bonjour (le matin).","Assalaamu halaykum (nuyoo suba)"],
   ["Good *afternoon*.","Bon après-midi.","Assalaamu halaykum (nuyoo bëccëg)"],
   ["Good *evening*.","Bonsoir.","Assalaamu halaykum (nuyoo ngoon ak guddi)"],
   ["Good *night*.","Bonne nuit.","Ñu fanaan jàmm"],
   ["How are you *doing*?","Comment ça va ?","Naka nga def?"],
   ["I am doing good.","Je vais bien.","Maa ngi ci jàmm"],
   ["How is your *day*?","Comment se passe ta journée ?","Naka sa bisu tay?"],
   ["It's going well.","Ça se passe bien.","Mi ngui neex d"],
   ["How is the *night*?","Comment se passe la nuit ?","Naka guddi gi nk?"],
   ["It is good.","C'est bien.","Mi ngi neex"],
   ["I miss you.","Tu me manques.","Namm naa la d"],
   ["I miss you *more*.","Tu me manques encore plus.","Maala gën a namm"],
   ["Can I know your name?","Puis-je connaître ton nom ?","Ndax man na xam sa tur?"],
   ["I am called Muhammad.","Je m'appelle Muhammad.","Muhammad lan may wax"],
   ["Nice to meet you.","Enchanté(e).","Rafet lu naa sunu xamante"],
   ["Nice to meet you *too*.","Enchanté(e) aussi.","Rafet lu naa sunu xamante man itam"],
   ["Thank you.","Merci.","Jërëjëf"],
   ["You are welcome.","De rien.","Ñoo ko bokk"]],
  qs:[["choose","It is 8 a.m. You meet your teacher. What do you say?",["Good morning, teacher.","Good night, teacher.","Good evening, teacher."]],
   ["choose","Someone asks: How are you doing?",["I am doing good.","I doing good.","I am do good."]],
   ["fill","Good ___! (you are going to bed)",["night","morning","afternoon"],"Good night!"],
   ["choose","Someone says: Thank you. What do you answer?",["You are welcome.","You are thank you.","Nice to meet you."]],
   ["listen","Nice to meet you too.",["Nice to meet you too.","Nice to meet you.","Nice to see you too."]],
   ["order","Can I know your name?"]]}
]}
];
window.LESSONS2 = window.COURSE.flatMap(u => u.lessons.map(l => Object.assign({unit:u.unit}, l)));
