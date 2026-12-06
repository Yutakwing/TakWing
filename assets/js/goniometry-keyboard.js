/* Shared keyboard controls use the same state, timer and render path as dragging. */
(() => {
  const copy = {
    en: ["Keyboard: Tab to a handle. Use arrow keys to move the centre or rotate an arm; hold Shift for larger steps. Handles unlock as you complete each stage.", "Goniometer centre", "Stationary arm", "Moving arm", "degrees", "Position"],
    "zh-hant": ["鍵盤操作：按 Tab 選擇控制點，以方向鍵移動中心或轉動量角器臂；按住 Shift 可加大步幅。完成各階段後，會解鎖相應控制點。", "量角器中心", "固定臂", "移動臂", "度", "位置"],
    "zh-hans": ["键盘操作：按 Tab 选择控制点，用方向键移动中心或转动量角器臂；按住 Shift 可增大步幅。完成各阶段后，会解锁相应控制点。", "量角器中心", "固定臂", "移动臂", "度", "位置"]
  };
  window.GoniometryKeyboard = {
    install({svg, getState, getTarget, render, startTimer, locale}) {
      const labels = copy[locale] || copy.en;
      const help = document.createElement("p");
      help.id = "goniometry-keyboard-help"; help.className = "goniometry-keyboard-help"; help.textContent = labels[0];
      help.classList.add("skills-sr-only");(document.getElementById("game-intro") || svg).after(help);
      const ns='http://www.w3.org/2000/svg',ghost=document.createElementNS(ns,'g');
      ghost.setAttribute('pointer-events','none');ghost.setAttribute('aria-hidden','true');svg.append(ghost);
      const hideGhost=()=>ghost.replaceChildren();svg.addEventListener('pointerdown',hideGhost);svg.addEventListener('keydown',hideGhost);
      document.getElementById('restart-button')?.addEventListener('click',hideGhost);
      document.getElementById('hint-button')?.addEventListener('click',()=>{
        if(!getTarget||document.getElementById('hint-button').disabled)return;
        const target=getTarget(),stage=getState().stage;hideGhost();
        const circle=document.createElementNS(ns,'circle');circle.setAttribute('cx',target.axis.x);circle.setAttribute('cy',target.axis.y);circle.setAttribute('r','23');
        circle.setAttribute('fill','none');circle.setAttribute('stroke','#b36c0f');circle.setAttribute('stroke-width','4');circle.setAttribute('stroke-dasharray','6 5');ghost.append(circle);
        for(const key of stage>=3?['stationaryAngle','movingAngle']:stage===2?['stationaryAngle']:[]){
          const a=target[key]*Math.PI/180,line=document.createElementNS(ns,'line');
          for(const [k,v] of Object.entries({x1:target.axis.x,y1:target.axis.y,x2:target.axis.x+Math.cos(a)*180,y2:target.axis.y+Math.sin(a)*180,stroke:'#b36c0f','stroke-width':4,'stroke-dasharray':'8 7'}))line.setAttribute(k,v);ghost.append(line);
        }
      });
      const handles = ["axis", "stationary", "moving"].map((mode, index) => {
        const handle = document.getElementById(mode + "-handle");
        handle.setAttribute("tabindex", "0");
        handle.setAttribute("role", mode === "axis" ? "group" : "slider");
        handle.setAttribute("aria-label", labels[index + 1]);
        handle.setAttribute("aria-describedby", help.id);
        if (mode !== "axis") {
          handle.setAttribute("aria-valuemin", "0"); handle.setAttribute("aria-valuemax", "359");
          handle.setAttribute("aria-orientation", "horizontal");
        }
        handle.addEventListener("keydown", event => {
          if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
          event.preventDefault();
          const state = getState();
          if(document.getElementById("check-button")?.disabled)return;
          if (mode === "axis" ? state.stage !== 1 : state.stage < (mode === "stationary" ? 2 : 3)) return;
          startTimer();
          const step = event.shiftKey ? 5 : 1;
          if (mode === "axis") {
            const box = svg.viewBox.baseVal;
            state.x = Math.max(box.x, Math.min(box.x + box.width, state.x + (event.key === "ArrowRight" ? step : event.key === "ArrowLeft" ? -step : 0)));
            state.y = Math.max(box.y, Math.min(box.y + box.height, state.y + (event.key === "ArrowDown" ? step : event.key === "ArrowUp" ? -step : 0)));
          } else {
            const key = mode + "Angle";
            state[key] = ((state[key] + (["ArrowRight", "ArrowUp"].includes(event.key) ? step : -step)) % 360 + 360) % 360;
          }
          render();
        });
        return {mode, handle};
      });
      const controlCopy={
        en:['Fine adjustments','Practise without labelled landmarks','The task checks starting alignment. Movement demos are illustrations, not measurements of a patient or universal normal ranges.','Practice points: up to 120 for placement, minus 5 for each extra check after the first three. Hints are available; this is not an examination.'],
        'zh-hant':['微調控制','不顯示解剖標記的練習','本活動檢查起始對位。動作示範只屬示意，並非病人量度或所有人的正常幅度。','練習分數：對位最高 120 分，超過三次後每次檢查扣 5 分。可使用提示；這並非考試。'],
        'zh-hans':['微调控制','不显示解剖标记的练习','本活动检查起始对位。动作演示只属示意，并非患者测量或所有人的正常幅度。','练习分数：对位最高 120 分，超过三次后每次检查扣 5 分。可使用提示；这并非考试。']
      }[locale]||[];
      const pad=document.createElement('fieldset');pad.className='goniometry-adjust';
      const legend=document.createElement('legend');legend.textContent=controlCopy[0]||'Fine adjustments';pad.append(legend);
      const modes=document.createElement('div');modes.className='adjust-modes';pad.append(modes);
      let activeMode='axis';
      const modeButtons=handles.map(({mode},index)=>{
        const button=document.createElement('button');button.type='button';button.textContent=labels[index+1];
        button.addEventListener('click',()=>{activeMode=mode;refreshPad();});modes.append(button);return {mode,button};
      });
      const landmarkKey=document.createElement('p');landmarkKey.className='skills-landmark-key';pad.append(landmarkKey);
      const readout=document.createElement('output');readout.className='skills-adjust-readout';pad.append(readout);
      const directions=document.createElement('div');directions.className='adjust-directions';pad.append(directions);
      for(const [key,label] of [['ArrowLeft','←'],['ArrowRight','→'],['ArrowUp','↑'],['ArrowDown','↓']]){
        const button=document.createElement('button');button.type='button';button.textContent=label;
        button.addEventListener('click',()=>{hideGhost();handles.find(item=>item.mode===activeMode).handle.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}));});
        directions.append(button);
      }
      const toggle=document.createElement('label'),checkbox=document.createElement('input');checkbox.type='checkbox';
      checkbox.id='unmarked-practice';toggle.append(checkbox,document.createTextNode(' '+controlCopy[1]));pad.append(toggle);
      checkbox.addEventListener('change',()=>document.body.classList.toggle('unmarked-practice',checkbox.checked));
      for(const text of controlCopy.slice(2)){const p=document.createElement('p');p.textContent=text;pad.append(p);}
      svg.after(pad);
      const notes=document.createElement('details'),summary=document.createElement('summary');summary.textContent=labels[0].split(':')[0];
      for(const p of [...pad.querySelectorAll('p:not(.skills-landmark-key)')])notes.append(p);
      notes.prepend(summary);pad.append(notes);
      function refreshPad(){
        const state=getState();
        for(const {mode,button} of modeButtons){
          const enabled=mode==='axis'?state.stage===1:state.stage>=(mode==='stationary'?2:3);
          button.disabled=!enabled||document.getElementById('check-button')?.disabled;
          button.setAttribute('aria-pressed',String(mode===activeMode));
        }
        if(modeButtons.find(item=>item.mode===activeMode)?.button.disabled){const next=modeButtons.find(item=>!item.button.disabled);if(next)activeMode=next.mode;}
        for(const {mode,button} of modeButtons)button.setAttribute('aria-pressed',String(mode===activeMode));
        for(const button of directions.querySelectorAll('button'))button.disabled=modeButtons.every(item=>item.button.disabled);
      }
      const sync = () => {
        refreshPad();
        const state = getState();
        landmarkKey.textContent=[...svg.querySelectorAll('.anatomy-label')].filter(el=>!el.closest('[hidden]')).map(el=>el.textContent).join(' · ');
        readout.textContent=labels[1]+': '+Math.round(state.x)+', '+Math.round(state.y)+' · '+labels[2]+': '+Math.round(((state.stationaryAngle%360)+360)%360)+'° · '+labels[3]+': '+Math.round(((state.movingAngle%360)+360)%360)+'°';
        for (const {mode, handle} of handles) {
          const enabled = !document.getElementById("check-button")?.disabled && (mode === "axis" ? state.stage === 1 : state.stage >= (mode === "stationary" ? 2 : 3));
          handle.setAttribute("tabindex", enabled ? "0" : "-1");
          handle.setAttribute("aria-disabled", String(!enabled));
          if (mode !== "axis") {
            const degrees = Math.round(((state[mode + "Angle"] % 360) + 360) % 360);
            handle.setAttribute("aria-valuenow", String(degrees));
            handle.setAttribute("aria-valuetext", degrees + " " + labels[4]);
          } else handle.setAttribute("aria-label", labels[1] + ". " + labels[5] + " " + Math.round(state.x) + ", " + Math.round(state.y));
        }
      };
      new MutationObserver(sync).observe(document.getElementById("goniometer"), {attributes: true, attributeFilter: ["transform"]});
      let previousStage=getState().stage;
      document.getElementById('check-button')?.addEventListener('click',()=>{
        if(!location.pathname.includes('/elbow-goniometry/'))window.SkillsAudio?.cue(getState().stage>previousStage||document.getElementById('check-button').disabled?'success':'retry');
        previousStage=getState().stage;
      });
      document.getElementById('restart-button')?.addEventListener('click',()=>previousStage=getState().stage);
      document.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>{previousStage=getState().stage;hideGhost();}));
      sync();
    }
  };
})();
