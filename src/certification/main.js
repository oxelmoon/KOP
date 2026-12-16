// Структура іспиту ISTQB CTFL v4.0.
const EXAM = { questions: 40, passingScore: 26 };

const getResult = (correct) => ({
  correct,
  percent: correct / EXAM.questions |> % * 100 |> Math.round(%),
  missing: Math.max(EXAM.passingScore - correct, 0),
});

const formatResult = ({ correct, percent, missing }) =>
  `${correct} із ${EXAM.questions} (${percent}%). ` +
  (missing === 0
    ? "Прохідний бал набрано."
    : `До прохідного бала не вистачає відповідей: ${missing}.`);

const form = document.getElementById("exam-form");
const output = document.getElementById("exam-result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Без |> довелося б писати: formatResult(getResult(Number(new FormData(form).get("correct"))))
  output.value = new FormData(form)
    |> %.get("correct")
    |> Number(%)
    |> getResult(%)
    |> formatResult(%);
});
