/* Shared keyboard controls use the same state, timer and render path as dragging. */
(() => {
  const copy = {
    en: ["Keyboard: Tab to a handle. Use arrow keys to move the centre or rotate an arm; hold Shift for larger steps. Handles unlock as you complete each stage.", "Goniometer centre", "Stationary arm", "Moving arm", "degrees", "Position"],
    "zh-hant": ["鍵盤操作：按 Tab 選擇控制點，以方向鍵移動中心或轉動量角器臂；按住 Shift 可加大步幅。完成各階段後，會解鎖相應控制點。", "量角器中心", "固定臂", "移動臂", "度", "位置"],
    "zh-hans": ["键盘操作：按 Tab 选择控制点，用方向键移动中心或转动量角器臂；按住 Shift 可增大步幅。完成各阶段后，会解锁相应控制点。", "量角器中心", "固定臂", "移动臂", "度", "位置"]
  };
  window.GoniometryKeyboard = {
    install({svg, getState, render, startTimer, locale}) {
      const labels = copy[locale] || copy.en;
      const help = document.createElement("p");
      help.id = "goniometry-keyboard-help"; help.className = "goniometry-keyboard-help"; help.textContent = labels[0];
      (document.getElementById("game-intro") || svg).after(help);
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
      const sync = () => {
        const state = getState();
        for (const {mode, handle} of handles) {
          const enabled = mode === "axis" ? state.stage === 1 : state.stage >= (mode === "stationary" ? 2 : 3);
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
      sync();
    }
  };
})();
