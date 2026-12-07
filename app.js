
const questions = [
  {
    text: 'Which tag is a heading?',
    choices: ['h1', 'p', 'div'],
    answer: 0
  },
  {
    text: 'Which language styles a page?',
    choices: ['CSS', 'SQL', 'C++'],
    answer: 0
  },
  {
    text: 'How many days in a week?',
    choices: ['5', '7', '9'],
    answer: 1
  }
];

let index = 0;
let score = 0;
let answered = false;

function render() {
  const question = document.getElementById('question');
  const answers = document.getElementById('answers');
  const feedback = document.getElementById('feedback');

  question.textContent = questions[index].text;
  feedback.textContent = '';
  answers.replaceChildren();

  answered = false;

  questions[index].choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');

    button.textContent = choice;
    button.type = 'button';

    button.onclick = () => {
      if (answered) return;

      answered = true;

      if (choiceIndex === questions[index].answer) {
        score++;
        feedback.textContent = 'Correct!';
      } else {
        feedback.textContent =
          'Incorrect! Correct answer: ' +
          questions[index].choices[questions[index].answer];
      }

      answers.querySelectorAll('button').forEach(btn => {
        btn.disabled = true;
      });
    };

    answers.appendChild(button);
  });
}

document.getElementById('next').onclick = () => {
  if (!answered) {
    document.getElementById('feedback').textContent =
      'Please select an answer first!';
    return;
  }

  if (index < questions.length - 1) {
    index++;
    render();
  } else {
    document.getElementById('question').textContent =
      'Quiz Completed!';

    document.getElementById('answers').replaceChildren();

    document.getElementById('feedback').textContent =
      'You have answered all questions.';

    document.getElementById('score').textContent =
      'Your final score: ' + score + ' out of ' + questions.length;

    document.getElementById('next').hidden = true;
  }
};

render();
