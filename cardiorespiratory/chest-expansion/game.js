// Lecturer-editable level in the shared 720 x 580 SVG coordinate system.
const CHEST_EXPANSION_CONFIG = {
  gameId: "cardio-chest-expansion",
  measurementY: 350,
  yTolerance: 34,
  centreTolerance: 35,
};

function measurements() {
  const expirationCm = Number((84 + Math.random() * 10).toFixed(1));
  const inspirationCm = Number((expirationCm + 3 + Math.random() * 4).toFixed(1));
  return { expirationCm, inspirationCm };
}

(() => {
  const C = CardioGame;
  const svg = C.qs("[data-board]");
  const tape = C.qs("[data-tape]");
  const tapeHalfLength = 105;
  const ruler=document.createElementNS('http://www.w3.org/2000/svg','g');ruler.setAttribute('pointer-events','none');ruler.setAttribute('aria-hidden','true');
  ruler.innerHTML=Array.from({length:21},(_,i)=>'<line x1="'+(-100+i*10)+'" x2="'+(-100+i*10)+'" y1="-5" y2="'+(i%5===0?8:3)+'" stroke="#183b31" stroke-width="1.5"/>').join('');
  tape.after(ruler);


  C.initialiseTheme();
  C.qs("[data-torso]").innerHTML = C.anteriorTorso() + '<g aria-hidden="true"><line x1="235" y1="350" x2="485" y2="350" stroke="#718b80" stroke-width="3" stroke-dasharray="8 6"/><text x="490" y="345" fill="currentColor" font-size="13">Illustrative level</text></g>';
  const scopeNote=document.createElement('p');scopeNote.className='preparation-note';
  scopeNote.textContent='Use the marked reference level for this diagram. Clinical measurements require a defined anatomical level and a consistent local protocol. The supplied values practise recording and subtraction, not reading a calibrated tape scale. Tape ticks are an unscaled visual guide.';svg.before(scopeNote);
  if (C.DEBUG_LANDMARKS) document.body.classList.add("debug-landmarks");

  const state = {
    stage: 0,
    score: 0,
    attempts: 0,
    startedAt: null,
    timer: null,
    tape: { x: 360, y: 270 },
    dragging: false,
    ...measurements(),
  };
  const tasks = [
    "Position the tape at the marked diagram reference level.",
    "Centre the rigid tape symmetrically across the chest.",
    "Record the supplied simulated end-expiration value.",
    "Record the supplied simulated maximal-inspiration value.",
    "Calculate chest expansion (inspiration - expiration).",
  ];

  function render() {
    ruler.setAttribute("transform",`translate(${state.tape.x} ${state.tape.y})`);
    tape.setAttribute("x1", state.tape.x - tapeHalfLength);
    tape.setAttribute("y1", state.tape.y);
    tape.setAttribute("x2", state.tape.x + tapeHalfLength);
    tape.setAttribute("y2", state.tape.y);
    tape.setAttribute(
      "aria-label",
      `Rigid measuring tape centred at ${Math.round(state.tape.x)}, ${Math.round(state.tape.y)}. Drag it or use the arrow keys to move the whole tape.`,
    );
    C.setText("[data-instruction]", tasks[state.stage] || "Complete");
    C.updateStatus(state, tasks.length);
    C.qs("[data-measurements]").hidden = state.stage < 2;
  }

  function moveTape(x, y) {
    state.tape.x = Math.max(210 + tapeHalfLength, Math.min(510 - tapeHalfLength, x));
    state.tape.y = Math.max(120, Math.min(500, y));
    render();
  }

  tape.addEventListener("pointerdown", event => {
    event.preventDefault();
    state.dragging = true;
    tape.setPointerCapture(event.pointerId);
    C.startClock(state, tasks.length);
  });
  tape.addEventListener("pointermove", event => {
    if (!state.dragging) return;
    const point = C.svgPoint(svg, event);
    moveTape(point.x, point.y);
  });
  const stopDragging = () => { state.dragging = false; };
  tape.addEventListener("pointerup", stopDragging);
  tape.addEventListener("pointercancel", stopDragging);
  tape.addEventListener("keydown", event => {
    const distance = event.shiftKey ? 10 : 4;
    const movement = {
      ArrowLeft: [-distance, 0],
      ArrowRight: [distance, 0],
      ArrowUp: [0, -distance],
      ArrowDown: [0, distance],
    }[event.key];
    if (!movement) return;
    event.preventDefault();
    C.startClock(state, tasks.length);
    moveTape(state.tape.x + movement[0], state.tape.y + movement[1]);
  });
  svg.addEventListener("click", event => {
    if (event.target.closest("[data-tape]")) return;
    const point = C.svgPoint(svg, event);
    C.startClock(state, tasks.length);
    moveTape(point.x, point.y);
  });
  C.qsa("[data-nudge]").forEach(button => button.addEventListener("click", () => {
    const [dx, dy] = button.dataset.nudge.split(",").map(Number);
    C.startClock(state, tasks.length);
    moveTape(state.tape.x + dx, state.tape.y + dy);
  }));

  function numberAt(selector) {
    const value=C.qs(selector).value.trim();
    return value !== "" && Number.isFinite(Number(value)) ? Number(value) : NaN;
  }
  function placementValid() {
    return Math.abs(state.tape.y-CHEST_EXPANSION_CONFIG.measurementY)<=CHEST_EXPANSION_CONFIG.yTolerance
      && Math.abs(state.tape.x-360)<=CHEST_EXPANSION_CONFIG.centreTolerance;
  }
  function correct() {
    if(state.stage===0)return Math.abs(state.tape.y-CHEST_EXPANSION_CONFIG.measurementY)<=CHEST_EXPANSION_CONFIG.yTolerance;
    if(!placementValid())return false;
    if(state.stage===1)return true;
    if(Math.abs(numberAt("[data-exp]")-state.expirationCm)>0.1 || !Number.isFinite(numberAt("[data-exp]")))return false;
    if(state.stage===2)return true;
    if(Math.abs(numberAt("[data-insp]")-state.inspirationCm)>0.1 || !Number.isFinite(numberAt("[data-insp]")))return false;
    if(state.stage===3)return true;
    return Math.abs(numberAt("[data-calc]")-(state.inspirationCm-state.expirationCm))<=0.11;
  }
  let stageChecks=0,firstCheckMatches=0,hintCount=0;

  C.qs("[data-check]").addEventListener("click", () => {
    if (state.stage >= tasks.length) return;
    const tutorStage = state.stage;
    const tutorMagnitude = tutorStage === 0 ? Math.abs(state.tape.y - CHEST_EXPANSION_CONFIG.measurementY)
      : tutorStage === 1 ? Math.abs(state.tape.x - 360)
      : tutorStage === 2 ? Math.abs(Number(C.qs("[data-exp]").value) - state.expirationCm)
      : tutorStage === 3 ? Math.abs(Number(C.qs("[data-insp]").value) - state.inspirationCm)
      : Math.abs(Number(C.qs("[data-calc]").value) - (state.inspirationCm - state.expirationCm));
    C.startClock(state, tasks.length);
    state.attempts += 1;
    stageChecks += 1;
    if (correct()) {
      if(stageChecks===1)firstCheckMatches+=1;
      stageChecks=0;
      state.stage += 1;
      state.score = Math.round(100*firstCheckMatches/tasks.length);
      C.playCorrectChime();
      C.setText(
        "[data-feedback]",
        state.stage === 2
          ? `Tape positioned. Simulated end-expiration reading: ${state.expirationCm.toFixed(1)} cm.`
          : state.stage === 3
            ? `Recorded. Simulated maximal-inspiration reading: ${state.inspirationCm.toFixed(1)} cm.`
            : "Correct. Continue to the next stage.",
      );
      if (state.stage === tasks.length) {
        C.stopClock(state);
        C.qs("[data-completion]").hidden = false;
        C.setText("[data-stars]", C.stars(state.score));
        C.setText(
          "[data-completion-message]",
          `First-check matches: ${firstCheckMatches}/${tasks.length} (${state.score}%) - Checks: ${state.attempts} - Hints: ${hintCount} - Expansion: ${(state.inspirationCm - state.expirationCm).toFixed(1)} cm`,
        );
        C.submit(CHEST_EXPANSION_CONFIG, state, state.score);
      }
    } else {
      C.playIncorrectTone();
      C.setText(
        "[data-feedback]",
        state.stage < 2
          ? "Not quite. Move the whole tape and check its level and symmetry."
          : !placementValid() ? "Restore the tape level and centring before recording measurements." : "Check both recorded measurements and subtract expiration from inspiration. Blank values are not measurements.",
      );
    }
    const result = state.stage > tutorStage ? "correct" : "incorrect";
    const adapter = window.SkillsTutorAdapters?.[CHEST_EXPANSION_CONFIG.gameId];
    if (adapter) window.PhysioSkillsProgress?.recordFeedback(CHEST_EXPANSION_CONFIG.gameId, adapter({
      stage:["tape-level","tape-centre","expiration-reading","inspiration-reading","expansion-calculation"][tutorStage], result,
      error_type:result === "correct" ? "none" : tutorStage === 0 ? state.tape.y < CHEST_EXPANSION_CONFIG.measurementY ? "tape-too-high" : "tape-too-low"
        : ["", "asymmetrical-placement", "incorrect-expiration-reading", "incorrect-inspiration-reading", "incorrect-calculation"][tutorStage],
      error_magnitude:tutorMagnitude, error_unit:tutorStage < 2 ? "diagram-units" : "centimetres",
      total_attempts:state.attempts, current_score:state.score, completion_state:state.stage === tasks.length,
    }));
    render();
  });

  C.qs("[data-hint]").addEventListener("click", () => {
    if(state.stage>=tasks.length)return;
    hintCount+=1;
    const hint = state.stage === 0
      ? `Move the tape to the illustrated lower-chest reference level; keep it horizontal. The diagram position is not a clinical measurement.`
      : state.stage === 1
        ? "Keep the tape centred across the chest; its two ends move together."
        : state.stage === 4
          ? "Subtract expiration from inspiration."
          : "Enter the simulated value shown after the preceding stage.";
    C.setText("[data-feedback]", hint);
  });

  function reset() {
    C.stopClock(state);
    stageChecks=0;firstCheckMatches=0;hintCount=0;
    Object.assign(state, {
      stage: 0,
      score: 0,
      attempts: 0,
      startedAt: null,
      timer: null,
      tape: { x: 360, y: 270 },
      dragging: false,
      ...measurements(),
    });
    C.qsa("[data-exp], [data-insp], [data-calc]").forEach(input => { input.value = ""; });
    C.qs("[data-completion]").hidden = true;
    C.setText("[data-feedback]", "Begin by positioning the rigid tape.");
    window.PhysioSkillsProgress?.resetCompletion();
    render();
  }

  C.qsa("[data-restart]").forEach(button => button.addEventListener("click", reset));
  reset();
})();
