// E-School EW · course content
// Question types (correct option is always written FIRST; the app mixes the order):
//   ["choose", prompt, [correct, wrong, wrong]]
//   ["fill",   prompt with ___, [correct, wrong, wrong], full sentence]
//   ["listen", sentence, [correct, wrong, wrong]]
//   ["order",  sentence]   (student puts the words in order)
window.COURSE = [
 // Prince's lessons go here
];
window.LESSONS2 = window.COURSE.flatMap(u => u.lessons.map(l => Object.assign({unit:u.unit}, l)));
