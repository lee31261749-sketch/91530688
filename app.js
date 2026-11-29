(function () {
  "use strict";

  var LEVEL_NAMES = { 1: "기본", 2: "실력", 3: "최상위" };
  var STORAGE_KEY = "kaka-math-progress-v1";
  var CIRCLED = ["①", "②", "③", "④", "⑤"];
  var bank = globalThis.BANK || {};
  var units = Array.isArray(bank.units) ? bank.units : [];
  var generators = Array.isArray(bank.generators) ? bank.generators : [];
  var state = loadState();
  var activeUnit = "all";
  var groups = [];

  var unitLinks = document.getElementById("unit-links");
  var problemList = document.getElementById("problem-list");
  var pageTitle = document.getElementById("page-title");
  var problemCount = document.getElementById("problem-count");
  var correctCount = document.getElementById("correct-count");
  var solvedCount = document.getElementById("solved-count");
  var modal = document.getElementById("pdf-modal");
  var printRoot = document.getElementById("print-root");

  function loadState() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        cards: saved && saved.cards && typeof saved.cards === "object" ? saved.cards : {},
        levels: saved && saved.levels && typeof saved.levels === "object" ? saved.levels : {},
        results: saved && saved.results && typeof saved.results === "object" ? saved.results : {}
      };
    } catch (error) {
      console.warn("저장된 학습 기록을 읽지 못했습니다.", error);
      return { cards: {}, levels: {}, results: {} };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("학습 기록을 저장하지 못했습니다.", error);
    }
  }

  function randomSeed() {
    return Math.floor(Math.random() * 2147483649);
  }

  function newSeed(previousSeed) {
    var seed = randomSeed();
    return seed === Number(previousSeed) ? (seed + 1) % 2147483649 : seed;
  }

  function getGenerator(group, level) {
    return group.generators.find(function (generator) { return Number(generator.level) === Number(level); });
  }

  function getCardState(group) {
    var card = state.cards[group.key];
    if (!card || !getGenerator(group, card.level) || !Number.isInteger(Number(card.seed)) || Number(card.seed) < 0 || Number(card.seed) > 2147483648) {
      var legacyLevel = Number(state.levels[group.key]);
      var level = getGenerator(group, legacyLevel) ? legacyLevel : Number(group.generators[0].level);
      card = { level: level, seed: randomSeed() };
      state.cards[group.key] = card;
      saveState();
    }
    return card;
  }

  function getSelectedLevel(group) {
    return Number(getCardState(group).level);
  }

  function getSelectedProblem(group) {
    var card = getCardState(group);
    var generator = getGenerator(group, card.level);
    return generator && typeof bank.make === "function" ? bank.make(generator.id, Number(card.seed)) : null;
  }

  function buildGroups() {
    var byKey = new Map();
    generators.forEach(function (generator) {
      if (!generator || !Number.isInteger(Number(generator.unit)) || !generator.topic || !generator.id) return;
      var key = String(generator.unit) + "|" + generator.topic;
      if (!byKey.has(key)) {
        byKey.set(key, { key: key, unit: Number(generator.unit), topic: String(generator.topic), generators: [] });
      }
      byKey.get(key).generators.push(generator);
    });
    groups = Array.from(byKey.values()).map(function (group) {
      group.generators.sort(function (a, b) { return Number(a.level) - Number(b.level); });
      return group;
    }).sort(function (a, b) {
      return a.unit - b.unit; // stable sort keeps data order t1→t4 within a unit
    });
  }

  function renderUnits() {
    unitLinks.textContent = "";
    units.forEach(function (unit) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "unit-link";
      button.dataset.unit = String(unit.no);
      button.textContent = unit.no + "단원 · " + unit.title;
      unitLinks.appendChild(button);
    });
  }

  function createLevelButton(level, selected, onClick) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "level-button level-" + level;
    button.textContent = LEVEL_NAMES[level];
    button.setAttribute("aria-pressed", selected ? "true" : "false");
    button.addEventListener("click", onClick);
    return button;
  }

  function selectedGroups() {
    return activeUnit === "all" ? groups : groups.filter(function (group) {
      return group.unit === Number(activeUnit);
    });
  }

  function renderAll() {
    problemList.textContent = "";
    var visibleGroups = selectedGroups();
    pageTitle.textContent = activeUnit === "all"
      ? "전체 단원"
      : (units.find(function (unit) { return unit.no === Number(activeUnit); }) || { title: "단원 " + activeUnit }).title;
    problemCount.textContent = visibleGroups.length + "개 토픽 · " + visibleGroups.length + "문제";
    updateNavigation();

    if (generators.length === 0) {
      var empty = document.createElement("div");
      empty.className = "empty-state";
      var title = document.createElement("strong");
      title.textContent = "문제 데이터 없음";
      var detail = document.createElement("span");
      detail.textContent = "생성기 데이터가 준비되면 이곳에서 학습을 시작할 수 있어요.";
      empty.append(title, detail);
      problemList.appendChild(empty);
      updateProgress();
      return;
    }

    if (visibleGroups.length === 0) {
      var noUnit = document.createElement("div");
      noUnit.className = "empty-state";
      noUnit.textContent = "이 단원에는 아직 문제가 없습니다.";
      problemList.appendChild(noUnit);
      updateProgress();
      return;
    }

    visibleGroups.forEach(function (group) {
      var selected = getSelectedProblem(group);
      if (selected) problemList.appendChild(renderCard(group, selected, visibleGroups.indexOf(group) + 1));
    });
    updateGlobalLevelButtons();
    updateProgress();
  }

  function updateNavigation() {
    document.querySelectorAll(".unit-link").forEach(function (button) {
      var selected = button.dataset.unit === String(activeUnit);
      button.classList.toggle("is-active", selected);
      if (selected) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
  }

  function updateGlobalLevelButtons() {
    var visibleGroups = selectedGroups();
    document.querySelectorAll("[data-global-level]").forEach(function (button) {
      var level = Number(button.dataset.globalLevel);
      var allMatch = visibleGroups.length > 0 && visibleGroups.every(function (group) {
        return getSelectedLevel(group) === level;
      });
      button.setAttribute("aria-pressed", allMatch ? "true" : "false");
    });
  }

  function renderCard(group, problem, questionNumber) {
    var card = document.createElement("article");
    card.className = "problem-card";
    card.tabIndex = 0;
    card.dataset.problemId = String(problem.id);

    var heading = document.createElement("div");
    heading.className = "card-heading";
    var topic = document.createElement("h2");
    topic.className = "topic-title";
    topic.textContent = group.topic;
    var titleRow = document.createElement("div");
    titleRow.className = "card-title-row";
    var shuffle = document.createElement("button");
    shuffle.type = "button";
    shuffle.className = "button button-quiet shuffle-card";
    shuffle.textContent = "🔀 새 문제";
    shuffle.addEventListener("click", function () {
      var cardState = getCardState(group);
      cardState.seed = newSeed(cardState.seed);
      saveState();
      renderAll();
    });
    titleRow.append(topic, shuffle);
    var controls = document.createElement("div");
    controls.className = "card-heading-controls";
    var levelControls = document.createElement("div");
    levelControls.className = "card-levels";
    levelControls.setAttribute("role", "group");
    levelControls.setAttribute("aria-label", group.topic + " 난도 선택");
    [1, 2, 3].forEach(function (level) {
      var exists = Boolean(getGenerator(group, level));
      var button = createLevelButton(level, Number(problem.level) === level, function () {
        if (!exists) return;
        getCardState(group).level = level;
        saveState();
        renderAll();
      });
      button.disabled = !exists;
      if (!exists) button.title = "이 난도 문제는 아직 없습니다.";
      levelControls.appendChild(button);
    });
    controls.append(levelControls);
    heading.append(titleRow, controls);
    card.appendChild(heading);

    var meta = document.createElement("p");
    meta.className = "question-meta";
    var number = document.createElement("span");
    number.textContent = "문제 " + questionNumber;
    var variant = document.createElement("small");
    variant.textContent = "변형 #" + problem.seed;
    meta.append(number, variant);
    card.appendChild(meta);

    var question = document.createElement("div");
    question.className = "question-body";
    question.innerHTML = problem.q || "";
    card.appendChild(question);
    if (problem.figure) {
      var figure = document.createElement("div");
      figure.className = "question-figure";
      figure.setAttribute("role", "img");
      figure.setAttribute("aria-label", group.topic + " 문제 그림");
      figure.innerHTML = problem.figure;
      card.appendChild(figure);
    }

    var result = state.results[String(problem.id)] || null;
    var choices = document.createElement("div");
    choices.className = "choice-grid";
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", "답을 선택하세요");
    (Array.isArray(problem.choices) ? problem.choices : []).slice(0, 5).forEach(function (choice, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "answer-choice";
      var number = document.createElement("span");
      number.className = "choice-number";
      number.textContent = CIRCLED[index];
      var text = document.createElement("span");
      text.textContent = String(choice);
      button.append(number, text);
      if (result) {
        button.disabled = true;
        if (index === Number(result.selected)) {
          button.classList.add(result.correct ? "is-correct" : "is-wrong");
          var mark = document.createElement("span");
          mark.className = "choice-feedback";
          mark.setAttribute("aria-hidden", "true");
          mark.textContent = result.correct ? "✔" : "✘";
          button.appendChild(mark);
        }
        if (!result.correct && index === Number(problem.answer)) button.classList.add("is-answer");
      } else {
        button.addEventListener("click", function () { answerProblem(problem, index, card); });
      }
      choices.appendChild(button);
    });
    card.appendChild(choices);

    if (result) {
      var isCorrect = Boolean(result.correct);
      var status = document.createElement("p");
      status.className = "answer-status " + (isCorrect ? "is-correct" : "is-wrong");
      status.setAttribute("role", "status");
      status.textContent = isCorrect
        ? "✔ 정답입니다!"
        : "✘ 오답입니다. 정답은 " + CIRCLED[Number(problem.answer)] + "번입니다.";
      card.appendChild(status);
      var solution = renderSolution(problem, result.stepsShown);
      card.appendChild(solution.element);
    }

    return card;
  }

  function renderSolution(problem, shownCount) {
    var panel = document.createElement("section");
    panel.className = "solution-panel";
    panel.setAttribute("aria-label", "풀이보기");
    var title = document.createElement("h3");
    title.textContent = "풀이보기";
    panel.appendChild(title);
    var steps = Array.isArray(problem.steps) ? problem.steps : [];
    var maxShown = Math.max(1, Math.min(steps.length, Number(shownCount) || 1));
    var stepList = document.createElement("div");
    stepList.className = "solution-steps";
    steps.slice(0, maxShown).forEach(function (step, index) {
      var paragraph = document.createElement("p");
      paragraph.className = "solution-step";
      var number = document.createElement("strong");
      number.textContent = (index + 1) + "단계";
      var text = document.createElement("span");
      text.textContent = String(step);
      paragraph.append(number, text);
      stepList.appendChild(paragraph);
    });
    panel.appendChild(stepList);
    if (problem.figureSol) {
      var figure = document.createElement("div");
      figure.className = "solution-figure";
      figure.setAttribute("role", "img");
      figure.setAttribute("aria-label", "풀이 그림");
      figure.innerHTML = problem.figureSol;
      panel.appendChild(figure);
    }

    var controls = document.createElement("div");
    controls.className = "solution-controls";
    var progress = document.createElement("p");
    progress.className = "solution-progress";
    progress.textContent = Math.min(maxShown, steps.length) + " / " + steps.length + "단계";
    controls.appendChild(progress);

    var next = document.createElement("button");
    next.type = "button";
    next.className = "button button-quiet";
    next.textContent = "다음 단계";
    next.disabled = maxShown >= steps.length;
    next.addEventListener("click", function () {
      updateResult(problem, { stepsShown: Math.min(steps.length, maxShown + 1) });
      renderAll();
    });
    controls.appendChild(next);

    var showAll = document.createElement("button");
    showAll.type = "button";
    showAll.className = "button button-quiet";
    showAll.textContent = "전체 보기";
    showAll.disabled = maxShown >= steps.length;
    showAll.addEventListener("click", function () {
      updateResult(problem, { stepsShown: steps.length });
      renderAll();
    });
    controls.appendChild(showAll);

    var retry = document.createElement("button");
    retry.type = "button";
    retry.className = "button button-quiet";
    retry.textContent = "다시 풀기";
    retry.addEventListener("click", function () {
      delete state.results[String(problem.id)];
      saveState();
      renderAll();
    });
    controls.appendChild(retry);
    panel.appendChild(controls);
    return { element: panel };
  }

  function updateResult(problem, changes) {
    var key = String(problem.id);
    state.results[key] = Object.assign({}, state.results[key] || {}, changes);
    saveState();
  }

  function answerProblem(problem, selected, card) {
    var key = String(problem.id);
    if (state.results[key]) return;
    var correct = selected === Number(problem.answer);
    state.results[key] = { selected: selected, correct: correct, stepsShown: 1 };
    saveState();
    renderAll();
    var newCard = problemList.querySelector('[data-problem-id="' + cssEscape(String(problem.id || "")) + '"]');
    if (newCard) {
      var panel = newCard.querySelector(".solution-panel");
      if (panel) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    } else if (card) {
      card.focus();
    }
  }

  function cssEscape(value) {
    if (window.CSS && typeof window.CSS.escape === "function") return window.CSS.escape(value);
    return value.replace(/["\\]/g, "\\$&");
  }

  function updateProgress() {
    var attempted = Object.keys(state.results);
    var correct = attempted.filter(function (id) { return state.results[id] && state.results[id].correct; });
    correctCount.textContent = String(correct.length);
    solvedCount.textContent = String(attempted.length);
  }

  function handleUnitClick(event) {
    var button = event.target.closest("[data-unit]");
    if (!button) return;
    activeUnit = button.dataset.unit === "all" ? "all" : Number(button.dataset.unit);
    renderAll();
  }

  function handleGlobalLevel(event) {
    var button = event.target.closest("[data-global-level]");
    if (!button) return;
    var level = Number(button.dataset.globalLevel);
    groups.forEach(function (group) {
      if (getGenerator(group, level)) {
        getCardState(group).level = level;
      }
    });
    saveState();
    renderAll();
  }

  function shuffleVisibleGroups() {
    selectedGroups().forEach(function (group) {
      var cardState = getCardState(group);
      cardState.seed = newSeed(cardState.seed);
    });
    saveState();
    renderAll();
  }

  function handleKeyboardChoice(event) {
    if (!/^[1-5]$/.test(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
    var target = event.target;
    if (target && (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable)) return;
    var card = target && target.closest ? target.closest(".problem-card") : null;
    if (!card) return;
    var choices = card.querySelectorAll(".answer-choice:not(:disabled)");
    var button = choices[Number(event.key) - 1];
    if (button) {
      event.preventDefault();
      button.click();
    }
  }

  function openModal() {
    var label = document.getElementById("current-unit-label");
    var unit = units.find(function (item) { return Number(item.no) === Number(activeUnit); });
    label.textContent = activeUnit === "all" ? "— 전체 단원" : "— " + activeUnit + "단원" + (unit ? " " + unit.title : "");
    modal.hidden = false;
    document.getElementById("close-pdf").focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.getElementById("open-pdf").focus();
  }

  function printableProblem(group) {
    return getSelectedProblem(group);
  }

  function printableProblems(group, count) {
    var current = printableProblem(group);
    if (!current) return [];
    var problems = [current];
    var seeds = new Set([Number(current.seed)]);
    var generator = getGenerator(group, current.level);
    if (!generator || typeof bank.make !== "function") return problems;
    while (problems.length < count) {
      var seed = randomSeed();
      while (seeds.has(seed)) seed = (seed + 1) % 2147483649;
      seeds.add(seed);
      var problem = bank.make(generator.id, seed);
      if (problem) problems.push(problem);
    }
    return problems;
  }

  function getPrintCount() {
    var input = document.getElementById("print-count");
    var count = Number(input.value);
    if (!Number.isInteger(count)) count = 1;
    count = Math.max(1, Math.min(10, count));
    input.value = String(count);
    return count;
  }

  function buildPrintDocument(includeSolutions, range) {
    var selected = range === "all"
      ? groups
      : selectedGroups();
    var printCount = getPrintCount();
    var title = document.createElement("h1");
    title.className = "print-title";
    title.textContent = "까까 최상위 수학 · 중1 2학기";
    var subtitle = document.createElement("p");
    subtitle.className = "print-subtitle";
    subtitle.textContent = range === "all" || activeUnit === "all" ? "전체 단원 문제" : pageTitle.textContent + " 문제";
    printRoot.textContent = "";
    printRoot.append(title, subtitle);

    var printProblems = [];
    var questionNumber = 0;
    selected.forEach(function (group) {
      printableProblems(group, printCount).forEach(function (problem) {
        questionNumber += 1;
        var entry = { group: group, problem: problem, questionNumber: questionNumber };
        printProblems.push(entry);
        var section = document.createElement("section");
        section.className = "print-problem";
        var number = document.createElement("p");
        number.className = "print-subtitle print-question-number";
        number.textContent = "문제 " + questionNumber + " · 변형 #" + problem.seed;
        var heading = document.createElement("h2");
        heading.textContent = group.unit + "단원 · " + group.topic + " · " + LEVEL_NAMES[problem.level];
        var question = document.createElement("div");
        question.className = "print-question";
        question.innerHTML = problem.q || "";
        section.append(number, heading, question);
        if (problem.figure) {
          var figure = document.createElement("div");
          figure.className = "print-figure";
          figure.innerHTML = problem.figure;
          section.appendChild(figure);
        }
        var choices = document.createElement("div");
        choices.className = "print-choices";
        (Array.isArray(problem.choices) ? problem.choices : []).slice(0, 5).forEach(function (choice, choiceIndex) {
          var option = document.createElement("span");
          option.textContent = CIRCLED[choiceIndex] + " " + String(choice);
          choices.appendChild(option);
        });
        section.appendChild(choices);
        printRoot.appendChild(section);
      });
    });

    if (includeSolutions && printProblems.length) {
      var solutions = document.createElement("section");
      solutions.className = "print-solutions";
      var solutionsTitle = document.createElement("h2");
      solutionsTitle.textContent = "정답 및 풀이";
      solutions.appendChild(solutionsTitle);
      printProblems.forEach(function (entry) {
        var problem = entry.problem;
        var item = document.createElement("article");
        item.className = "print-solution";
        var heading = document.createElement("h3");
        heading.textContent = "문제 " + entry.questionNumber + " · 변형 #" + problem.seed + " · " +
          entry.group.unit + "단원 · " + entry.group.topic + " · " + LEVEL_NAMES[problem.level];
        var answer = document.createElement("p");
        answer.className = "print-answer";
        answer.textContent = "정답: " + CIRCLED[Number(problem.answer)] + " " + String((problem.choices || [])[Number(problem.answer)] || "");
        item.append(heading, answer);
        (Array.isArray(problem.steps) ? problem.steps : []).forEach(function (step, index) {
          var stepText = document.createElement("p");
          stepText.textContent = (index + 1) + "단계. " + String(step);
          item.appendChild(stepText);
        });
        if (problem.figureSol) {
          var figure = document.createElement("div");
          figure.className = "print-figure";
          figure.innerHTML = problem.figureSol;
          item.appendChild(figure);
        }
        solutions.appendChild(item);
      });
      printRoot.appendChild(solutions);
    }
  }

  function printSelected() {
    var range = document.querySelector('input[name="print-range"]:checked').value;
    var includeSolutions = document.getElementById("include-solutions").checked;
    buildPrintDocument(includeSolutions, range);
    modal.hidden = true;
    window.print();
  }

  document.querySelector(".unit-navigation").addEventListener("click", handleUnitClick);
  document.querySelector(".global-levels").addEventListener("click", handleGlobalLevel);
  document.getElementById("shuffle-all").addEventListener("click", shuffleVisibleGroups);
  document.getElementById("open-pdf").addEventListener("click", openModal);
  document.getElementById("close-pdf").addEventListener("click", closeModal);
  document.getElementById("cancel-pdf").addEventListener("click", closeModal);
  document.getElementById("print-pdf").addEventListener("click", printSelected);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) closeModal();
    handleKeyboardChoice(event);
  });

  renderUnits();
  buildGroups();
  renderAll();
}());
