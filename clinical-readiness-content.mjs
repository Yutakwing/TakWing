export const clinicalReadinessContent = {
  en: {
    title: "Clinical Readiness Lab",
    subtitle: "Explore AI, VR and simulation",
    description: "A top-down learning game about critical thinking, purposeful immersive learning and safe clinical action.",
    eyebrow: "Interactive academic mini-game",
    intro: "Visit three learning stations, test your judgement and collect the tokens needed to unlock the field-readiness gate.",
    status: { ai: "AI", vr: "VR", simulation: "SIM", incomplete: "Incomplete", complete: "Complete" },
    startEyebrow: "Welcome, explorer",
    startTitle: "Collect three readiness tokens",
    startText: "Move around the laboratory, approach a specialist and interact to begin each challenge.",
    controls: [["WASD / Arrows", "Move"], ["E", "Interact"], ["Esc", "Close"]],
    accessTitle: "Direct station access",
    access: [["ai", "Visit AI"], ["vr", "Visit VR"], ["simulation", "Visit Simulation"], ["gate", "Check the gate"]],
    enter: "Enter the laboratory",
    begin: "Begin the station challenge",
    leave: "Leave the station",
    continueExploring: "Continue exploring",
    continue: "Continue",
    tryAgain: "Try again",
    exploreAgain: "Explore again",
    interact: "Interact",
    completeEyebrow: "Gate unlocked",
    completeTitle: "Learning Station Review",
    profile: [["Critical thinking", "Complete"], ["Experiential learning", "Complete"], ["Practice readiness", "Complete"]],
    completionQuote: "Knowledge helps you pass assessments. Critical thinking, experience and safe practice help you enter the field.",
    correct: "Correct.",
    incorrect: "Not quite.",
    earned: "You earned the",
    alreadyCollected: "You already collected the",
    gateLocked: "The gate is locked. Complete the AI, VR and Simulation stations first.",
    gateOpen: "Gate open",
    locked: "LOCKED",
    unlocked: "UNLOCKED",
    tokensCollected: "Tokens collected",
    promptLocked: "Press E to inspect the locked gate",
    promptInteract: "Press E to interact with",
    canvasLabel: "A top-down clinical learning laboratory with AI, virtual reality and simulation stations.",
    stationChallenge: "station challenge",
    zones: { ai: "AI CLINICAL REASONING", vr: "VR LEARNING LAB", simulation: "SIMULATION CENTRE", gate: "FIELD-READINESS GATE" },
    furniture: ["AI TERMINAL", "EVIDENCE SERVER", "ACCESS CONSOLE", "VR WORKBENCH", "HEADSET BAY", "SIMULATION BED", "PATIENT MONITOR"],
    info: [
      ["AI", "AI Clinical Reasoning", "Challenge a confident but unsafe recommendation."],
      ["VR", "VR Learning", "Choose purposeful immersive learning."],
      ["SIM", "Simulation Centre", "Respond safely to an urgent scenario."],
    ],
    whyTitle: "What does the lab explore?",
    whyText: "Clinical readiness is more than recalling information. The stations ask you to challenge confident claims, align technology with learning outcomes and act safely when a scenario changes.",
    noticeTitle: "Learning activity",
    noticeText: "This mini-game supports reflection and discussion. It is not a validated assessment, does not measure clinical competence and should not be used for grading or research. Anonymous page views, starts, and completions are counted; no answers or personal details are uploaded.",
    back: "Back to Skills Lab",
    stations: {
      ai: { name: "ARIA", role: "AI Clinical Reasoning Specialist", icon: "AI", intro: "I can generate an answer in seconds, but confidence is not evidence. Will you test my recommendation?", question: "An AI recommends immediate strengthening for a patient with night pain and unexplained weight loss. What is safest?", answers: ["Accept it because the AI is confident", "Check the red flags and refer for medical assessment", "Continue but reduce the exercise intensity"], correct: 1, explanation: "Night pain and unexplained weight loss may indicate serious pathology. The recommendation should be challenged and the patient referred.", reward: "Critical Thinking token" },
      vr: { name: "VIRA", role: "Virtual Reality Learning Designer", icon: "VR", intro: "Immersion alone does not guarantee learning. VR needs a clear outcome, purposeful interaction and feedback.", question: "Which activity makes the strongest educational use of VR?", answers: ["Watching a normal lecture in a virtual theatre", "Exploring anatomy through guided tasks linked to learning outcomes", "Wearing a headset without a defined task"], correct: 1, explanation: "VR is strongest when interaction is aligned with learning outcomes and feedback.", reward: "Experiential Learning token" },
      simulation: { name: "SIMON", role: "Simulation Centre Educator", icon: "SIM", intro: "Simulation creates a safe place to practise decisions before entering the clinical field. Ready for a rapid scenario?", question: "A simulated patient suddenly develops chest pain and shortness of breath. What is your first priority?", answers: ["Stop treatment and initiate urgent assessment or emergency action", "Let the patient rest and continue later", "Document it and discuss it after the session"], correct: 0, explanation: "Acute chest pain and shortness of breath require immediate escalation.", reward: "Practice Readiness token" },
      gate: { name: "Field-Readiness Gate", role: "Final checkpoint", icon: "GO" },
    },
  },
  "zh-hant": {
    title: "臨床準備實驗室", subtitle: "探索人工智能、虛擬實境與模擬教學", description: "一個關於批判思考、具教育目的的沉浸式學習及安全臨床行動的俯視角小遊戲。", eyebrow: "互動學術小遊戲", intro: "走訪三個學習站、測試判斷力，並收集解鎖臨床準備閘門所需的代幣。",
    status: { ai: "AI", vr: "VR", simulation: "模擬", incomplete: "未完成", complete: "已完成" },
    startEyebrow: "歡迎探索者", startTitle: "收集三個準備代幣", startText: "在實驗室內移動，接近專員並互動，以開始每項挑戰。", controls: [["WASD / 方向鍵", "移動"], ["E", "互動"], ["Esc", "關閉"]], enter: "進入實驗室", begin: "開始學習站挑戰", leave: "離開學習站", continueExploring: "繼續探索", continue: "繼續", tryAgain: "再試一次", exploreAgain: "再次探索", interact: "互動",
    accessTitle: "直接前往學習站", access: [["ai", "前往人工智能"], ["vr", "前往虛擬實境"], ["simulation", "前往模擬中心"], ["gate", "檢查閘門"]],
    completeEyebrow: "閘門已解鎖", completeTitle: "學習站回顧", profile: [["批判思考", "已完成"], ["體驗式學習", "已完成"], ["實踐準備", "已完成"]], completionQuote: "知識有助你通過評核；批判思考、經驗與安全實踐則有助你進入專業現場。", correct: "答對了。", incorrect: "未完全正確。", earned: "你獲得了", alreadyCollected: "你已收集", gateLocked: "閘門仍然鎖上。請先完成人工智能、虛擬實境及模擬學習站。", gateOpen: "閘門已開啟", locked: "已鎖上", unlocked: "已解鎖", tokensCollected: "已收集代幣", promptLocked: "按 E 檢視鎖上的閘門", promptInteract: "按 E 與以下專員互動：", canvasLabel: "一個俯視角臨床學習實驗室，設有人工智能、虛擬實境及模擬學習站。", stationChallenge: "學習站挑戰",
    zones: { ai: "人工智能臨床推理", vr: "虛擬實境學習實驗室", simulation: "模擬中心", gate: "臨床準備閘門" }, furniture: ["人工智能終端", "證據伺服器", "存取控制台", "虛擬實境工作台", "頭戴裝置區", "模擬病床", "病人監察器"],
    info: [["AI", "人工智能臨床推理", "挑戰充滿信心但不安全的建議。"], ["VR", "虛擬實境學習", "選擇有明確教育目的的沉浸式學習。"], ["模擬", "模擬中心", "安全回應緊急情境。"]],
    whyTitle: "實驗室探討甚麼？", whyText: "臨床準備不只關乎記憶知識。三個學習站要求你挑戰充滿信心的說法、使科技配合學習成果，並在情境改變時採取安全行動。", noticeTitle: "學習活動", noticeText: "這個小遊戲只供反思與討論，並非經驗證的評估工具，不能量度臨床能力，也不應用於評分或研究。網站會統計匿名頁面瀏覽、開始及完成次數，不會上載答案或個人資料。", back: "返回技能實驗室",
    stations: {
      ai: { name: "ARIA", role: "人工智能臨床推理專員", icon: "AI", intro: "我可以在數秒內生成答案，但信心並不等於證據。你願意測試我的建議嗎？", question: "人工智能建議一名有夜間痛及原因不明體重下降的病人立即進行強化訓練。最安全的處理是甚麼？", answers: ["因人工智能充滿信心而接受建議", "檢查紅旗並轉介接受醫療評估", "降低運動強度後繼續"], correct: 1, explanation: "夜間痛及原因不明的體重下降可能提示嚴重病理。應挑戰該建議並轉介病人。", reward: "批判思考代幣" },
      vr: { name: "VIRA", role: "虛擬實境學習設計師", icon: "VR", intro: "沉浸感本身不能保證學習。虛擬實境需要清晰成果、具目的的互動及回饋。", question: "哪項活動最能發揮虛擬實境的教育價值？", answers: ["在虛擬劇院觀看一般課堂", "透過配合學習成果的引導任務探索解剖", "在沒有明確任務下佩戴頭戴裝置"], correct: 1, explanation: "當互動配合學習成果及回饋時，虛擬實境最能發揮價值。", reward: "體驗式學習代幣" },
      simulation: { name: "SIMON", role: "模擬中心教育工作者", icon: "模擬", intro: "模擬提供安全環境，讓學習者在進入臨床現場前練習決策。準備好接受快速情境挑戰嗎？", question: "模擬病人突然出現胸痛及呼吸困難。你的首要處理是甚麼？", answers: ["停止治療並啟動緊急評估或應變措施", "讓病人休息，稍後繼續", "先作紀錄並在課堂結束後討論"], correct: 0, explanation: "急性胸痛及呼吸困難需要即時升級處理。", reward: "實踐準備代幣" },
      gate: { name: "臨床準備閘門", role: "最終檢查點", icon: "GO" },
    },
  },
  "zh-hans": {
    title: "临床准备实验室", subtitle: "探索人工智能、虚拟现实与模拟教学", description: "一个关于批判思考、具教育目的的沉浸式学习及安全临床行动的俯视角小游戏。", eyebrow: "互动学术小游戏", intro: "走访三个学习站、测试判断力，并收集解锁临床准备闸门所需的代币。",
    status: { ai: "AI", vr: "VR", simulation: "模拟", incomplete: "未完成", complete: "已完成" },
    startEyebrow: "欢迎探索者", startTitle: "收集三个准备代币", startText: "在实验室内移动，接近专员并互动，以开始每项挑战。", controls: [["WASD / 方向键", "移动"], ["E", "互动"], ["Esc", "关闭"]], enter: "进入实验室", begin: "开始学习站挑战", leave: "离开学习站", continueExploring: "继续探索", continue: "继续", tryAgain: "再试一次", exploreAgain: "再次探索", interact: "互动",
    accessTitle: "直接前往学习站", access: [["ai", "前往人工智能"], ["vr", "前往虚拟现实"], ["simulation", "前往模拟中心"], ["gate", "检查闸门"]],
    completeEyebrow: "闸门已解锁", completeTitle: "学习站回顾", profile: [["批判思考", "已完成"], ["体验式学习", "已完成"], ["实践准备", "已完成"]], completionQuote: "知识有助你通过评核；批判思考、经验与安全实践则有助你进入专业现场。", correct: "答对了。", incorrect: "未完全正确。", earned: "你获得了", alreadyCollected: "你已收集", gateLocked: "闸门仍然锁上。请先完成人工智能、虚拟现实及模拟学习站。", gateOpen: "闸门已开启", locked: "已锁上", unlocked: "已解锁", tokensCollected: "已收集代币", promptLocked: "按 E 查看锁上的闸门", promptInteract: "按 E 与以下专员互动：", canvasLabel: "一个俯视角临床学习实验室，设有人工智能、虚拟现实及模拟学习站。", stationChallenge: "学习站挑战",
    zones: { ai: "人工智能临床推理", vr: "虚拟现实学习实验室", simulation: "模拟中心", gate: "临床准备闸门" }, furniture: ["人工智能终端", "证据服务器", "访问控制台", "虚拟现实工作台", "头戴设备区", "模拟病床", "患者监护仪"],
    info: [["AI", "人工智能临床推理", "挑战充满信心但不安全的建议。"], ["VR", "虚拟现实学习", "选择有明确教育目的的沉浸式学习。"], ["模拟", "模拟中心", "安全回应紧急情境。"]],
    whyTitle: "实验室探讨什么？", whyText: "临床准备不只关乎记忆知识。三个学习站要求你挑战充满信心的说法、使科技配合学习成果，并在情境改变时采取安全行动。", noticeTitle: "学习活动", noticeText: "这个小游戏只供反思与讨论，并非经过验证的评估工具，不能测量临床能力，也不应用于评分或研究。网站会统计匿名页面浏览、开始及完成次数，不会上传答案或个人资料。", back: "返回技能实验室",
    stations: {
      ai: { name: "ARIA", role: "人工智能临床推理专员", icon: "AI", intro: "我可以在数秒内生成答案，但信心并不等于证据。你愿意测试我的建议吗？", question: "人工智能建议一名有夜间痛及原因不明体重下降的患者立即进行强化训练。最安全的处理是什么？", answers: ["因人工智能充满信心而接受建议", "检查红旗并转诊接受医疗评估", "降低运动强度后继续"], correct: 1, explanation: "夜间痛及原因不明的体重下降可能提示严重病理。应挑战该建议并转诊患者。", reward: "批判思考代币" },
      vr: { name: "VIRA", role: "虚拟现实学习设计师", icon: "VR", intro: "沉浸感本身不能保证学习。虚拟现实需要清晰成果、具目的的互动及反馈。", question: "哪项活动最能发挥虚拟现实的教育价值？", answers: ["在虚拟剧院观看一般课堂", "通过配合学习成果的引导任务探索解剖", "在没有明确任务下佩戴头戴设备"], correct: 1, explanation: "当互动配合学习成果及反馈时，虚拟现实最能发挥价值。", reward: "体验式学习代币" },
      simulation: { name: "SIMON", role: "模拟中心教育工作者", icon: "模拟", intro: "模拟提供安全环境，让学习者在进入临床现场前练习决策。准备好接受快速情境挑战吗？", question: "模拟患者突然出现胸痛及呼吸困难。你的首要处理是什么？", answers: ["停止治疗并启动紧急评估或应对措施", "让患者休息，稍后继续", "先作记录并在课堂结束后讨论"], correct: 0, explanation: "急性胸痛及呼吸困难需要立即升级处理。", reward: "实践准备代币" },
      gate: { name: "临床准备闸门", role: "最终检查点", icon: "GO" },
    },
  },
};

// Completing these questions demonstrates activity completion, not competence.
for(const locale of ['en','zh-hant','zh-hans']){
 const c=clinicalReadinessContent[locale];
 const label=locale==='en'?'Question reviewed':locale==='zh-hant'?'已回顧題目':'已回顾题目';
 c.profile=c.profile.map(([title])=>[title,label]);
}

const revisedStations={
 en:[
 ['An AI handover draft omits a precaution present in the verified record. What should happen before sharing?', ['Polish its language and share it','Compare it with the verified record and correct the omission','Share it with a note that AI wrote it'],1,'Disclosure does not correct an omission. Check the draft against the verified record and review safety-relevant content before use.'],
 ['Students find cell structures quickly in VR but cannot explain their functions. What is the useful next step?', ['Buy more headsets','Repeat the speed game only','Add explanation tasks and feedback linked to the learning outcome'],2,'Fast identification and understanding are different. Ask students to explain function and relationships, then give feedback.'],
 ['A caregiver watches a transfer demonstration and says they understand. What should the student check next?', ['Ask them to explain and demonstrate back with appropriate supervision','Assume watching establishes independent ability','Repeat the same explanation faster'],0,'A supported return demonstration and teach-back make understanding visible. Watching a demonstration alone does not establish safe independent performance.']
 ],
 'zh-hant':[
 ['人工智能交接草稿遺漏了已核實紀錄中的注意事項，分享前應怎樣做？',['潤飾文字後分享','對照已核實紀錄並修正遺漏','註明由人工智能撰寫後分享'],1,'披露工具使用不會修正遺漏。使用前應對照已核實紀錄，審視與安全有關的內容。'],
 ['學生在 VR 中很快找到細胞結構，卻不能解釋功能，下一步應怎樣做？',['購買更多頭戴裝置','只重複速度遊戲','加入配合學習成果的解釋任務及回饋'],2,'快速辨認與理解是兩回事。應請學生解釋功能及關係，再提供回饋。'],
 ['照顧者觀看轉移示範後表示明白，學生下一步應檢查甚麼？',['請對方在適當指導下覆述及回示','假定看過便能獨立完成','以更快速度重複解釋'],0,'有支持的回示及覆述，能讓理解可被看見。只觀看示範，不能證明能安全獨立操作。']
 ],
 'zh-hans':[
 ['人工智能交接草稿遗漏了已核实记录中的注意事项，分享前应怎样做？',['润饰文字后分享','对照已核实记录并修正遗漏','注明由人工智能撰写后分享'],1,'披露工具使用不会修正遗漏。使用前应对照已核实记录，审视与安全有关的内容。'],
 ['学生在 VR 中很快找到细胞结构，却不能解释功能，下一步应怎样做？',['购买更多头戴设备','只重复速度游戏','加入配合学习目标的解释任务及反馈'],2,'快速辨认与理解是两回事。应请学生解释功能及关系，再提供反馈。'],
 ['照护者观看转移演示后表示明白，学生下一步应检查什么？',['请对方在适当指导下复述及回示','假定看过便能独立完成','以更快速度重复解释'],0,'有支持的回示及复述，能让理解可被看见。只观看演示，不能证明能安全独立操作。']
 ]
};
for(const [locale,items] of Object.entries(revisedStations)){
 items.forEach(([question,answers,correct,explanation],index)=>Object.assign(clinicalReadinessContent[locale].stations[['ai','vr','simulation'][index]],{question,answers,correct,explanation}));
}
