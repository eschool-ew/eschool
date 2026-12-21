// E-School EW · course content
// Question types (correct option is always written FIRST; the app mixes the order):
//   ["choose", prompt, [correct, wrong, wrong]]
//   ["fill",   prompt with ___, [correct, wrong, wrong], full sentence]
//   ["listen", sentence, [correct, wrong, wrong]]
//   ["order",  sentence]   (student puts the words in order)
window.COURSE = [
{unit:"Unit 1 · First steps", lessons:[
 {title:"Greetings", sub:"Nuyoo · Les salutations",
  rule:"Choose your greeting by the time of day.",
  chart:[["Good morning","Before 12 pm","Avant midi"],["Good afternoon","12 pm to 6 pm","De midi à 18 h"],["Good evening","After 6 pm","Après 18 h"],["Good night","Going to bed","Pour aller dormir"]],
  ex:[
   "#Saying hello · Dire bonjour",
   ["Hello!","Bonjour !","Nuyu naa la!"],
   ["Hi!","Salut !","Nuyu naa la!"],
   "#Greetings by time of day · Selon le moment",
   ["Good *morning*!","Bonjour ! (le matin)","Assalaamu alaykum! (nuyoo suba)"],
   ["Good *afternoon*!","Bon après-midi !","Assalaamu alaykum! (nuyoo bëccëg)"],
   ["Good *evening*!","Bonsoir !","Assalaamu alaykum! (nuyoo ngoon ak guddi)"],
   ["Good *night*!","Bonne nuit !","Nu fanaan ak jàmm!"],
   "#Asking how someone is · Prendre des nouvelles",
   ["How are you *doing*?","Comment vas-tu ?","Naka nga def?"],
   ["I am doing *well*, thank you.","Je vais bien, merci.","Maa ngi ci jàmm, jërëjëf."],
   ["How is your *day*?","Comment se passe ta journée ?","Naka sa bisu tey?"],
   ["It is going well.","Ça se passe bien.","Mu ngi neex de."],
   ["How was your *night*?","Comment s'est passée ta nuit ?","Naka nga fanaanee?"],
   ["It was good.","C'était bien.","Mu ngi neex."],
   "#Showing your feelings · Exprimer ses sentiments",
   ["I miss you.","Tu me manques.","Namm naa la de."],
   ["I miss you *more*.","Tu me manques encore plus.","Maa la gën a namm."],
   "#Meeting someone new · Faire connaissance",
   ["May I know your *name*?","Puis-je connaître ton nom ?","Ndax mën naa xam sa tur?"],
   ["My name is Muhammad.","Je m'appelle Muhammad.","Maa ngi tudd Muhammad."],
   ["Nice to meet you.","Enchanté(e).","Bég naa ci sunu xamante."],
   ["Nice to meet you *too*.","Enchanté(e) également.","Man itam, bég naa ci sunu xamante."],
   "#Being polite · La politesse",
   ["Thank you.","Merci.","Jërëjëf."],
   ["You are *welcome*.","De rien.","Ñoo ko bokk."]],
  qs:[["choose","It is 8 a.m. You meet your teacher. What do you say?",["Good morning, teacher!","Good night, teacher!","Good evening, teacher!"]],
   ["choose","Someone asks you: How are you doing?",["I am doing well, thank you.","I doing well, thank you.","I am do well, thank you."]],
   ["fill","Good ___! (you are going to bed)",["night","morning","afternoon"],"Good night!"],
   ["choose","It is 7 a.m. Ask your friend about his night.",["How was your night?","How is your evening?","Good night, my friend!"]],
   ["choose","Someone says: Thank you. What do you answer?",["You are welcome.","You are thank you.","Nice to meet you."]],
   ["listen","Nice to meet you too.",["Nice to meet you too.","Nice to meet you.","Nice to see you too."]],
   ["fill","My ___ is Muhammad.",["name","called","am"],"My name is Muhammad."],
   ["order","May I know your name?"]]}
]}
];
window.LESSONS2 = window.COURSE.flatMap(u => u.lessons.map(l => Object.assign({unit:u.unit}, l)));
