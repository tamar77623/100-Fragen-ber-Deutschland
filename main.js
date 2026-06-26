const questions = [
    {
        question: "Welches ist das Wappen des Bundeslandes Berlin?",
        answers: [
            {text: "Ein Löwe", correct: false},
            {text: "Ein Adler", correct: false},
            {text: "Ein Bär", correct: true},
            {text: "Ein Pferd", correct: false}
        ]
    },
    {
        question: "Wie heißt der Regierungschef / die Regierungschefin des Stadtstaates Berlin?",
        answers: [
            {text: "Regierender Bürgermeister / Regierende Bürgermeisterin", correct: true},
            {text: "Erster Bürgermeister / Erste Bürgermeisterin", correct: false},
            {text: "Stadtpräsident / Stadtpräsidentin", correct: false},
            {text: "Ministerpräsident / Ministerpräsidentin", correct: false}
        ]
    },
    {
        question: "Welches Bundesland ist ein Stadtstaat?",
        answers: [
            {text: "Brandenburg", correct: false},
            {text: "Bayern", correct: false},
            {text: "Sachsen", correct: false},
            {text: "Berlin", correct: true}
        ]
    },
    {
        question: "Wie nennt man das Parlament in Berlin?",
        answers: [
            {text: "Landtag", correct: false},
            {text: "Gemeindevertretung", correct: false},
            {text: "Abgeordnetenhaus", correct: true},
            {text: "Bürgerschaft", correct: false}
        ]
    },
    {
        question: "Ab welchem Alter darf man bei Kommunalwahlen in Berlin wählen?",
        answers: [
            {text: "18", correct: false},
            {text: "14", correct: false},
            {text: "21", correct: false},
            {text: "16", correct: true}
        ]
    },
    {
        question: "Welche Farbe hat das Bundesland Berlin auf der Landkarte der Bundesrepublik Deutschland?",
        answers: [
            {text: "Brandenburg", correct: true},
            {text: "Mecklenburg-Vorpommern", correct: false},
            {text: "Sachsen-Anhalt", correct: false},
            {text: "Thüringen", correct: false}
        ]
    },
    {
        question: "Wo hat das deutsche Bundesparlament (Bundestag) seinen Sitz?",
        answers: [
            {text: "In Frankfurt am Main", correct: false},
            {text: "In Berlin", correct: true},
            {text: "In Bonn", correct: false},
            {text: "In München", correct: false}
        ]
    },
    {
        question: "In welchem Jahr wurde die Berliner Mauer gebaut?",
        answers: [
            {text: "1953", correct: false},
            {text: "1961", correct: true},
            {text: "1945", correct: false},
            {text: "1989", correct: false}
        ]
    },
    {
        question: "Wann fiel die Berliner Mauer?",
        answers: [
            {text: "9. November 1989", correct: true},
            {text: "3. Oktober 1990", correct: false},
            {text: "8. Mai 1945", correct: false},
            {text: "17. Juni 1953", correct: false}
        ]
    },
    {
        question: "Was ist das Wahrzeichen der Stadt Berlin?",
        answers: [
            {text: "Das Kölner Dom", correct: false},
            {text: "Das Brandenburger Tor", correct: true},
            {text: "Die Frauenkirche", correct: false},
            {text: "Der Frankfurter Römer", correct: false}
        ]
    },
    {
        question: "Welches Organ der Bundesrepublik Deutschland vertritt die Bundesländer auf Bundesebene?",
        answers: [
            {text: "Der Bundesrat", correct: true},
            {text: "Der Bundestag", correct: false},
            {text: "Die Bundesregierung", correct: false},
            {text: "Das Bundesverfassungsgericht", correct: false}
        ]
    },
    {
        question: "Wie viele Bundesländer hat die Bundesrepublik Deutschland?",
        answers: [
            {text: "12", correct: false},
            {text: "14", correct: false},
            {text: "16", correct: true},
            {text: "18", correct: false}
        ]
    },
    {
        question: "Was ist die Hauptstadt der Bundesrepublik Deutschland?",
        answers: [
            {text: "Bonn", correct: false},
            {text: "München", correct: false},
            {text: "Berlin", correct: true},
            {text: "Frankfurt", correct: false}
        ]
    },
    {
        question: "Wann ist der Nationalfeiertag in Deutschland?",
        answers: [
            {text: "1. Mai", correct: false},
            {text: "3. Oktober", correct: true},
            {text: "9. November", correct: false},
            {text: "23. Mai", correct: false}
        ]
    },
    {
        question: "Wer wählt den Bundeskanzler oder die Bundeskanzlerin in Deutschland?",
        answers: [
            {text: "Das Volk direkt", correct: false},
            {text: "Der Bundesrat", correct: false},
            {text: "Der Bundestag", correct: true},
            {text: "Der Bundespräsident", correct: false}
        ]
    },
    {
        question: "Welche Farben hat die Nationalflagge der Bundesrepublik Deutschland?",
        answers: [
            {text: "Schwarz-Rot-Gold", correct: true},
            {text: "Rot-Weiß-Rot", correct: false},
            {text: "Schwarz-Weiß-Rot", correct: false},
            {text: "Blau-Weiß-Rot", correct: false}
        ]
    },
    {
        question: "Was steht im Mittelpunkt der deutschen Verfassung (Grundgesetz)?",
        answers: [
            {text: "Die Menschenwürde", correct: true},
            {text: "Die Marktwirtschaft", correct: false},
            {text: "Die Bundeswehr", correct: false},
            {text: "Die Staatsgrenze", correct: false}
        ]
    },
    {
        question: "Wer ist das Staatsoberhaupt der Bundesrepublik Deutschland?",
        answers: [
            {text: "Der Bundeskanzler", correct: false},
            {text: "Der Bundespräsident", correct: true},
            {text: "Der Bundestagspräsident", correct: false},
            {text: "Der Außenminister", correct: false}
        ]
    },
    {
        question: "Wie oft wird der Deutsche Bundestag im Regelfall gewählt?",
        answers: [
            {text: "Alle 3 Jahre", correct: false},
            {text: "Alle 4 Jahre", correct: true},
            {text: "Alle 5 Jahre", correct: false},
            {text: "Alle 6 Jahre", correct: false}
        ]
    },
    {
        question: "Welches Recht ist ein Grundrecht in Deutschland?",
        answers: [
            {text: "Recht auf Waffenbesitz", correct: false},
            {text: "Meinungsfreiheit", correct: true},
            {text: "Recht auf einen Arbeitsplatz", correct: false},
            {text: "Steuerfreiheit", correct: false}
        ]
    },
    {
        question: "Welche Stadt ist ein eigenes Bundesland (Stadtstaat)?",
        answers: [
            {text: "München", correct: false},
            {text: "Hamburg", correct: true},
            {text: "Köln", correct: false},
            {text: "Frankfurt", correct: false}
        ]
    },
    {
        question: "Wie heißt die deutsche Verfassung?",
        answers: [
            {text: "Grundgesetz", correct: true},
            {text: "Bundesgesetz", correct: false},
            {text: "Verfassungsvertrag", correct: false},
            {text: "Deutsches Recht", correct: false}
        ]
    },
    {
        question: "Wo befindet sich das Bundesverfassungsgericht in Deutschland?",
        answers: [
            {text: "In Berlin", correct: false},
            {text: "In Karlsruhe", correct: true},
            {text: "In Bonn", correct: false},
            {text: "In Frankfurt", correct: false}
        ]
    },
    {
        question: "Was bedeutet die Abkürzung BRD?",
        answers: [
            {text: "Bundesrepublik Deutschland", correct: true},
            {text: "Bund der Regionen Deutschlands", correct: false},
            {text: "Berliner Republik Deutschland", correct: false},
            {text: "Bundesrat Deutschland", correct: false}
        ]
    },
    {
        question: "Wer war der erste Bundeskanzler der Bundesrepublik Deutschland?",
        answers: [
            {text: "Willy Brandt", correct: false},
            {text: "Konrad Adenauer", correct: true},
            {text: "Helmut Kohl", correct: false},
            {text: "Angela Merkel", correct: false}
        ]
    },
    {
        question: "Welches Symbol ist auf dem deutschen Bundeswappen zu sehen?",
        answers: [
            {text: "Ein Bär", correct: false},
            {text: "Ein Löwe", correct: false},
            {text: "Ein Adler", correct: true},
            {text: "Ein Pferd", correct: false}
        ]
    },
    {
        question: "Was versteht man unter 'Gewaltenteilung' in Deutschland?",
        answers: [
            {text: "Die Aufteilung der Macht in Legislative, Exekutive und Judikative", correct: true},
            {text: "Die Trennung von Kirche und Staat", correct: false},
            {text: "Die Aufteilung Deutschlands nach 1945", correct: false},
            {text: "Die Verteilung von Steuereinnahmen", correct: false}
        ]
    },
    {
        question: "Ab welchem Alter darf man bei Bundestagswahlen in Deutschland wählen?",
        answers: [
            {text: "16", correct: false},
            {text: "18", correct: true},
            {text: "21", correct: false},
            {text: "25", correct: false}
        ]
    },
    {
        question: "Wer bildet die Exekutive auf Bundesebene in Deutschland?",
        answers: [
            {text: "Die Gerichte", correct: false},
            {text: "Der Bundestag", correct: false},
            {text: "Die Bundesregierung", correct: true},
            {text: "Der Bundesrat", correct: false}
        ]
    },
    {
        question: "Welches Gesetz regelt das Zusammenleben in Deutschland über allen anderen Gesetzen?",
        answers: [
            {text: "Das Bürgerliche Gesetzbuch (BGB)", correct: false},
            {text: "Das Grundgesetz (GG)", correct: true},
            {text: "Das Strafgesetzbuch (StGB)", correct: false},
            {text: "Das Wahlgesetz", correct: false}
        ]
    },
    {
        question: "Was passierte am 17. Juni 1953 in der DDR?",
        answers: [
            {text: "Der Bau der Berliner Mauer", correct: false},
            {text: "Ein Volksaufstand", correct: true},
            {text: "Die Wiedervereinigung", correct: false},
            {text: "Die Gründung der DDR", correct: false}
        ]
    },
    {
        question: "Welches Land war keine Besatzungsmacht in Deutschland nach 1945?",
        answers: [
            {text: "Großbritannien", correct: false},
            {text: "Sowjetunion", correct: false},
            {text: "Italien", correct: true},
            {text: "Frankreich", correct: false}
        ]
    },
    {
        question: "Wer wählt den Bundespräsidenten in Deutschland?",
        answers: [
            {text: "Das Volk direkt", correct: false},
            {text: "Die Bundesversammlung", correct: true},
            {text: "Der Bundestag", correct: false},
            {text: "Die Bundesregierung", correct: false}
        ]
    },
    {
        question: "Wie nennt man die Wirtschaftsform der Bundesrepublik Deutschland?",
        answers: [
            {text: "Planwirtschaft", correct: false},
            {text: "Soziale Marktwirtschaft", correct: true},
            {text: "Freie Marktwirtschaft ohne Regeln", correct: false},
            {text: "Sozialistische Wirtschaft", correct: false}
        ]
    },
    {
        question: "Welches Bündnis ist Deutschland 1955 beigetreten?",
        answers: [
            {text: "Der NATO", correct: true},
            {text: "Dem Warschauer Pakt", correct: false},
            {text: "Den Vereinten Nationen", correct: false},
            {text: "Der Europäischen Union", correct: false}
        ]
    },
    {
        question: "Aus wie vielen Abgeordneten besteht der Bundestag mindestens?",
        answers: [
            {text: "598", correct: true},
            {text: "300", correct: false},
            {text: "700", correct: false},
            {text: "450", correct: false}
        ]
    },
    {
        question: "Wer verfasst die Gesetze in Deutschland?",
        answers: [
            {text: "Die Legislative (Parlament)", correct: true},
            {text: "Die Judikative (Gerichte)", correct: false},
            {text: "Die Exekutive (Polizei)", correct: false},
            {text: "Die Bundeswehr", correct: false}
        ]
    },
    {
        question: "Was versteht man unter 'Gleichberechtigung' im Grundgesetz?",
        answers: [
            {text: "Frauen und Männer haben die gleichen Rechte", correct: true},
            {text: "Alle Bürger müssen das gleiche verdienen", correct: false},
            {text: "Alle Autos müssen gleich schnell fahren", correct: false},
            {text: "Alle Wohnungen müssen gleich groß sein", correct: false}
        ]
    },
    {
        question: "Welches Recht schützt das Briefgeheimnis?",
        answers: [
            {text: "Niemand darf meine Post ohne Erlaubnis öffnen", correct: true},
            {text: "Man darf keine Briefe mehr schreiben", correct: false},
            {text: "Briefe müssen kostenlos sein", correct: false},
            {text: "Alle Briefe werden vom Staat gelesen", correct: false}
        ]
    },
    {
        question: "Was ist keine staatliche Gewalt in Deutschland?",
        answers: [
            {text: "Die Presse / Medien", correct: true},
            {text: "Die Gesetzgebung", correct: false},
            {text: "Die Verwaltung", correct: false},
            {text: "Die Rechtsprechung", correct: false}
        ]
    },
    {
        question: "Welches Gericht entscheidet über Verfassungsstreitigkeiten?",
        answers: [
            {text: "Das Bundesverfassungsgericht", correct: true},
            {text: "Das Amtsgericht", correct: false},
            {text: "Das Oberlandesgericht", correct: false},
            {text: "Der Bundesgerichtshof", correct: false}
        ]
    },
    {
        question: "Wann wurde die Bundesrepublik Deutschland gegründet?",
        answers: [
            {text: "23. Mai 1949", correct: true},
            {text: "7. Oktober 1949", correct: false},
            {text: "3. Oktober 1990", correct: false},
            {text: "8. Mai 1945", correct: false}
        ]
    },
    {
        question: "Wann wurde die DDR gegründet?",
        answers: [
            {text: "7. Oktober 1949", correct: true},
            {text: "23. Mai 1949", correct: false},
            {text: "13. August 1961", correct: false},
            {text: "17. Juni 1953", correct: false}
        ]
    },
    {
        question: "Wie nennt man die Hymne Deutschlands?",
        answers: [
            {text: "Deutschlandlied", correct: true},
            {text: "Bundesgesang", correct: false},
            {text: "Nationalhymne der DDR", correct: false},
            {text: "Europa-Hymne", correct: false}
        ]
    },
    {
        question: "Wer leitet eine Sitzung des Deutschen Bundestages?",
        answers: [
            {text: "Der Bundestagspräsident", correct: true},
            {text: "Der Bundeskanzler", correct: false},
            {text: "Der Bundespräsident", correct: false},
            {text: "Der älteste Abgeordnete", correct: false}
        ]
    },
    {
        question: "Welche politische Partei gab es in der DDR als herrschende Einheitspartei?",
        answers: [
            {text: "SED", correct: true},
            {text: "CDU", correct: false},
            {text: "SPD", correct: false},
            {text: "FDP", correct: false}
        ]
    },
    {
        question: "Was bedeutet Opposition im Parlament?",
        answers: [
            {text: "Alle Parteien, die nicht an der Regierung beteiligt sind", correct: true},
            {text: "Die regierenden Parteien", correct: false},
            {text: "Die Richter des Bundesgerichts", correct: false},
            {text: "Die Wählerinnen und Wähler", correct: false}
        ]
    },
    {
        question: "Was ist Deutschland laut Grundgesetz?",
        answers: [
            {text: "Ein demokratischer und sozialer Bundesstaat", correct: true},
            {text: "Eine Monarchie", correct: false},
            {text: "Ein sozialistischer Staat", correct: false},
            {text: "Ein Zentralstaat", correct: false}
        ]
    },
    {
        question: "Welches Bundesland grenzt im Osten an Berlin?",
        answers: [
            {text: "Brandenburg", correct: true},
            {text: "Sachsen", correct: false},
            {text: "Mecklenburg-Vorpommern", correct: false},
            {text: "Polen", correct: false}
        ]
    },
    {
        question: "Wer schützt die Grundrechte in Deutschland?",
        answers: [
            {text: "Die Gerichte", correct: true},
            {text: "Die Parteien", correct: false},
            {text: "Die Wirtschaft", correct: false},
            {text: "Die Kirchen", correct: false}
        ]
    }
];
const questionElemnt = document.getElementById("question");
const answerbutton = document.getElementById("answerbutton");
const nextbtn = document.getElementById("next-btn")
let x = 0;
let score = 0;
function startQuiz(){
    x = 0;
    score = 0;
    nextbtn.innerHTML = "next";
    showquestions();
}
function showquestions(){
    resetState();
    let currrentQuestion = questions[x];
    let questionNO = x + 1;
    // 1. عرض رقم السؤال ومعه نص السؤال الألماني الحقيقي
    questionElemnt.innerHTML = questionNO + ". " + currrentQuestion.question;
    // 2. تنظيف الأزرار السابقة (إذا وجدت) قبل إضافة أزرار السؤال الجديد
    answerbutton.innerHTML = ""; 
    // 3. الدوران حول الإجابات الصحيحة داخل الكائن الحالي
    currrentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerbutton.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}
function resetState(){
    nextbtn.style.display = "none";
    while(answerbutton.firstChild){
        answerbutton.removeChild(answerbutton.firstChild)
    }
}
function selectAnswer(e){
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.correct === "true";
    if(isCorrect){
        selectBtn.classList.add("correct")
        score++;
    }else{
        selectBtn.classList.add("incorrect")
    }
    Array.from(answerbutton.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        }
        button.disabled = true;
    });
    nextbtn.style.display = "block"
}
nextbtn.addEventListener("click", ()=>{
    if(x< questions.length){
        handelnextbutton();
    }else{
        startQuiz();
    }
})
function showScore(){
    resetState();
    questionElemnt.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextbtn.innerHTML = "Play Agin";
    nextbtn.style.display = "block"
}
function handelnextbutton(){
    x++;
    if(x < questions.length){
        showquestions();
    }else{
        showScore()
    }
}
startQuiz()