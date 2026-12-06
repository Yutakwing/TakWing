// Formative reasoning prompts: no scores are presented as clinical competence.
const uwa='https://at.uwa.edu/gon/';
const pulmonary='https://stanfordmedicine25.stanford.edu/the25/pulmonary.html';
export const learningCases=[
 ['elbow-goniometry/index.html',uwa+'elru.htm',[
  ['The learner lifts the upper arm to obtain a larger elbow reading. What should happen?', ['Accept the larger number','Restore and stabilise the test position before measuring','Move the axis to the wrist'],1,'Shoulder movement can change the setup. Keep the humerus stable, locate the elbow axis and align both arms with their reference segments.'],
  ['學習者抬起上臂以取得較大的肘關節讀數，應怎樣做？',['接受較大的數值','恢復並穩定測試姿勢後再量度','把中心軸移到手腕'],1,'肩部移動會改變測試設定。應穩定肱骨、找出肘關節中心軸，並把兩臂對準各自的參考部位。'],
  ['学习者抬起上臂以取得较大的肘关节读数，应怎样做？',['接受较大的数值','恢复并稳定测试姿势后再测量','把中心轴移到手腕'],1,'肩部移动会改变测试设置。应稳定肱骨、找出肘关节中心轴，并把两臂对准各自的参考部位。']]],
 ['shoulder-goniometry/index.html',uwa+'gh.htm',[
  ['The arm moves farther overhead when the learner arches the trunk. What should be checked?', ['Trunk compensation and the defined shoulder measurement protocol','Only the final number','Whether the animation reaches its target'],0,'Trunk movement can add apparent range. Define the test position and movement being measured; a standing illustration is not interchangeable with a standardised supine or prone examination.'],
  ['學習者把軀幹後仰，手臂便能舉得更高，應檢查甚麼？',['軀幹代償及所採用的肩部量度程序','只看最後數值','動畫是否到達目標'],0,'軀幹活動會增加表面上可見的幅度。應先定義測試姿勢及量度的動作；站姿示意不能直接代替標準化仰臥或俯臥檢查。'],
  ['学习者把躯干后仰，手臂便能举得更高，应检查什么？',['躯干代偿及所采用的肩部测量程序','只看最后数值','动画是否到达目标'],0,'躯干活动会增加表面上可见的幅度。应先定义测试姿势及测量的动作；站姿示意不能直接代替标准化仰卧或俯卧检查。']]],
 ['shoulder-rotation-goniometry/index.html',uwa+'gh.htm',[
  ['In shoulder rotation, “perpendicular to the floor” describes what?', ['Another wrist landmark','A reference direction for the stationary arm','The amount of internal rotation'],1,'A vertical reference is a direction, not a bony landmark. Keep the defined shoulder and elbow positions stable and align the moving arm with the ulna.'],
  ['量度肩部旋轉時，「垂直地面」代表甚麼？',['另一個手腕骨性標記','固定臂的參考方向','內旋的角度'],1,'垂直參考是一個方向，並非骨性標記。應穩定指定的肩、肘姿勢，並把移動臂對準尺骨。'],
  ['测量肩部旋转时，“垂直地面”代表什么？',['另一个手腕骨性标记','固定臂的参考方向','内旋的角度'],1,'垂直参考是一个方向，并非骨性标记。应稳定指定的肩、肘姿势，并把移动臂对准尺骨。']]],
 ['hip-goniometry/index.html',uwa+'hip.htm',[
  ['The pelvis begins to tilt during hip flexion. How should the learner respond?', ['Include the extra movement as hip range','Push farther to match the animation','Recognise the compensation and maintain the defined test position'],2,'Pelvic motion changes the reference for hip measurement. Stabilisation and a consistent protocol matter more than reproducing an illustrative target angle.'],
  ['髖屈曲時骨盆開始傾斜，應怎樣做？',['把額外活動算作髖關節幅度','推得更遠以配合動畫','辨認代償並維持指定測試姿勢'],2,'骨盆移動會改變髖關節量度的參考。穩定及一致的程序，比重現示意目標角度更重要。'],
  ['髋屈曲时骨盆开始倾斜，应怎样做？',['把额外活动算作髋关节幅度','推得更远以配合动画','辨认代偿并维持指定测试姿势'],2,'骨盆移动会改变髋关节测量的参考。稳定及一致的程序，比重现示意目标角度更重要。']]],
 ['knee-goniometry/index.html',uwa+'knee.htm',[
  ['Can a prone knee-flexion result automatically be compared with a supine result?', ['Yes, the position never matters','Only after checking that the measurement conditions are comparable','Yes, if both exceed the game score'],1,'Document the position, stabilisation and method. Position can change the conditions of measurement; the illustration and its endpoint are not a universal normal range.'],
  ['俯臥的膝屈曲結果，可以直接跟仰臥結果比較嗎？',['可以，姿勢不影響量度','先確認量度條件是否可比較','只要兩次遊戲得分夠高便可以'],1,'應記錄姿勢、穩定方法及程序。姿勢會改變量度條件；示意圖及其終點不是所有人的正常幅度。'],
  ['俯卧的膝屈曲结果，可以直接跟仰卧结果比较吗？',['可以，姿势不影响测量','先确认测量条件是否可比较','只要两次游戏得分够高便可以'],1,'应记录姿势、稳定方法及程序。姿势会改变测量条件；示意图及其终点不是所有人的正常幅度。']]],
 ['ankle-goniometry/index.html',uwa+'talocrural.htm',[
  ['Before comparing two ankle dorsiflexion readings, what should be checked?', ['Only which value is larger','The knee position, foot alignment and measurement method','Whether both players used a mouse'],1,'Use consistent knee and foot positions and the selected protocol. The moving arm follows the fifth metatarsal reference; the game’s diagram tolerance is not a clinical measurement standard.'],
  ['比較兩次踝背屈讀數前，應檢查甚麼？',['只看哪個數值較大','膝部姿勢、足部排列及量度方法','兩位玩家是否都使用滑鼠'],1,'應使用一致的膝、足姿勢及指定程序。移動臂依第五蹠骨參考方向對準；遊戲的圖像容差並非臨床量度標準。'],
  ['比较两次踝背屈读数前，应检查什么？',['只看哪个数值较大','膝部姿势、足部排列及测量方法','两位玩家是否都使用鼠标'],1,'应使用一致的膝、足姿势及指定程序。移动臂依第五跖骨参考方向对准；游戏的图像容差并非临床测量标准。']]],
 ['cardiorespiratory/anterior-auscultation/index.html',pulmonary,[
  ['After listening at an upper anterior site, which comparison is most useful?', ['A corresponding region on the opposite side','An unrelated lower site','The sternum only'],0,'A systematic comparison at corresponding levels helps recognise differences. The lateral markers are projected onto this simplified front view; locate real intercostal and lateral sites on a person with supervision.'],
  ['聽完一側前胸上區後，哪個比較較有用？',['對側的相應區域','不相關的下區','只聽胸骨'],0,'在相應水平有系統地比較，有助辨認差異。側方標記投影在這幅簡化前視圖上；真實肋間及側胸位置應在指導下辨認。'],
  ['听完一侧前胸上区后，哪个比较较有用？',['对侧的相应区域','不相关的下区','只听胸骨'],0,'在相应水平有系统地比较，有助辨认差异。侧方标记投影在这幅简化前视图上；真实肋间及侧胸位置应在指导下辨认。']]],
 ['cardiorespiratory/posterior-auscultation/index.html',pulmonary,[
  ['Why should the learner avoid placing the chestpiece directly over the scapula?', ['The diagram awards fewer points','Bone can interfere with assessing the underlying lung field','Only the left lung needs examination'],1,'Choose suitable intercostal regions and compare equivalent levels. This task practises site selection; it does not assess listening for a complete breath or interpreting a patient’s sounds.'],
  ['為何應避免把聽診器直接放在肩胛骨上？',['圖中給分較低','骨骼會妨礙評估下方肺野','只需要檢查左肺'],1,'應選擇合適的肋間區域，並比較相應水平。本活動練習選點，不能評估是否聽完一次完整呼吸或正確解讀病人呼吸音。'],
  ['为何应避免把听诊器直接放在肩胛骨上？',['图中给分较低','骨骼会妨碍评估下方肺野','只需要检查左肺'],1,'应选择合适的肋间区域，并比较相应水平。本活动练习选点，不能评估是否听完一次完整呼吸或正确解读患者呼吸音。']]],
 ['cardiorespiratory/chest-percussion/index.html',pulmonary,[
  ['A learner correctly selects all percussion sites. What remains to be assessed?', ['Nothing; clinical technique is established','Only how fast they clicked','Percussion technique, sound interpretation and clinical context'],2,'Selecting a site is one part of examination. Unexpected dullness or hyperresonance must be interpreted with anatomy and other findings; a clicked diagram cannot establish a diagnosis.'],
  ['學習者正確選出所有叩診位置，仍需評估甚麼？',['不需要，已證明臨床技巧','只看點擊速度','叩診技巧、聲音解讀及臨床情境'],2,'選點只是檢查的一部分。不尋常的濁音或過清音，應結合解剖及其他發現解讀；點擊示意圖不能確立診斷。'],
  ['学习者正确选出所有叩诊位置，仍需评估什么？',['不需要，已证明临床技巧','只看点击速度','叩诊技巧、声音解读及临床情境'],2,'选点只是检查的一部分。不寻常的浊音或过清音，应结合解剖及其他发现解读；点击示意图不能确立诊断。']]],
 ['cardiorespiratory/chest-expansion/index.html',pulmonary,[
  ['A repeat measurement uses a different chest level. Can the change be assumed to be improvement?', ['Yes, if the difference is positive','No; first check level, position, breathing effort and method','Yes, if the subtraction is correct'],1,'Subtract expiration from inspiration, then consider whether repeated measurements used comparable conditions. The simulated values are arithmetic examples, not diagnostic thresholds.'],
  ['重測時改用了另一胸部水平，可以把數值變化當作進步嗎？',['可以，只要差值為正','不可以；先檢查水平、姿勢、呼吸用力及方法','可以，只要減數算對'],1,'以吸氣值減去呼氣值後，仍須確認重測條件是否可比較。模擬數值只供運算練習，並非診斷界線。'],
  ['重测时改用了另一胸部水平，可以把数值变化当作进步吗？',['可以，只要差值为正','不可以；先检查水平、姿势、呼吸用力及方法','可以，只要减数算对'],1,'以吸气值减去呼气值后，仍须确认重测条件是否可比较。模拟数值只供运算练习，并非诊断界线。']]],
 ['cardiorespiratory/breath-sounds/index.html','https://www.merckmanuals.com/professional/pulmonary-disorders/approach-to-the-pulmonary-patient/evaluation-of-the-patient-with-pulmonary-issues',[
  ['Is the label “bronchial breathing” sufficient to decide whether a patient’s finding is abnormal?', ['Yes, the label alone establishes disease','No; location and the rest of the assessment matter','Yes, if a synthetic sound is recognised'],1,'Bronchial-quality sounds can be expected over central airways but can have a different meaning over peripheral lung fields. These synthesised examples illustrate patterns; they are not patient recordings or a validated listening test.'],
  ['只憑「支氣管呼吸音」這個名稱，能判斷病人的發現是否異常嗎？',['能，名稱已確立疾病','不能；位置及其餘評估也重要','能，只要認出合成聲音'],1,'中央氣道可出現支氣管性質的呼吸音，在周邊肺野則可能有不同意義。合成例子只示意聲音特徵，並非病人錄音或經驗證的聽診測試。'],
  ['只凭“支气管呼吸音”这个名称，能判断患者的发现是否异常吗？',['能，名称已确立疾病','不能；位置及其余评估也重要','能，只要认出合成声音'],1,'中央气道可出现支气管性质的呼吸音，在周边肺野则可能有不同意义。合成例子只示意声音特征，并非患者录音或经验证的听诊测试。']]],
 ['typing-test/index.html',null,[
  ['A learner types faster but omits letters. What is the useful next practice goal?', ['Maximise speed alone','Practise accurate text before increasing speed','Assume the score proves accurate clinical documentation'],1,'Review both speed and errors. This is an English word drill with a specific scoring method, not a test of clinical documentation or Chinese typing. Practise meaningful sentences separately.'],
  ['學習者打字更快，卻漏掉字母，下一個練習目標應是甚麼？',['只追求速度','先練習準確輸入，再增加速度','把分數當成臨床紀錄準確的證據'],1,'應同時檢視速度及錯誤。本活動是採用指定計分方法的英文單字練習，不是臨床紀錄或中文輸入測試；完整句子應另外練習。'],
  ['学习者打字更快，却漏掉字母，下一个练习目标应是什么？',['只追求速度','先练习准确输入，再增加速度','把分数当成临床记录准确的证据'],1,'应同时查看速度及错误。本活动是采用指定计分方法的英文单词练习，不是临床记录或中文输入测试；完整句子应另外练习。']]],
 ['ai-literacy-check.html',null,[
  ['An AI gives a real DOI, but the paper does not support its claim. What should you do?', ['Trust the claim because the DOI exists','Ask the same AI to sound more certain','Read the relevant evidence and correct or reject the claim'],2,'Checking that a reference exists is only the first step. Check whether the source actually supports the specific claim, in its context.'],
  ['人工智能提供了真實 DOI，但論文不支持其說法，應怎樣做？',['因 DOI 存在而相信說法','請同一工具以更肯定的語氣回答','閱讀相關證據，修正或拒絕該說法'],2,'確認文獻存在只是第一步。還要核對來源在其情境中，是否真的支持那項具體說法。'],
  ['人工智能提供了真实 DOI，但论文不支持其说法，应怎样做？',['因 DOI 存在而相信说法','请同一工具以更肯定的语气回答','阅读相关证据，修正或拒绝该说法'],2,'确认文献存在只是第一步。还要核对来源在其情境中，是否真的支持那项具体说法。']]],
 ['reasoning-runner.html',null,[
  ['Does surviving longer in the arcade establish stronger clinical reasoning?', ['No; review the question decisions and explanations separately','Yes, because points increase with time','Yes, if every token was collected'],0,'Motor performance and question reasoning are different. Use untimed question practice to explain the safest decisions without obstacles or speed pressure.'],
  ['在跑酷中生存更久，能證明臨床推理更好嗎？',['不能；應另外檢視題目決策及解釋','能，因分數隨時間增加','能，只要收集所有代幣'],0,'動作遊戲表現跟題目推理是兩回事。可使用不計時題目練習，避開障礙及速度壓力，解釋較安全的決定。'],
  ['在跑酷中生存更久，能证明临床推理更好吗？',['不能；应另外查看题目决策及解释','能，因分数随时间增加','能，只要收集所有代币'],0,'动作游戏表现跟题目推理是两回事。可使用不计时题目练习，避开障碍及速度压力，解释较安全的决定。']]],
 ['clinical-readiness-lab.html',null,[
  ['After selecting a safe response, what is the stronger next learning task?', ['Explain the decision and apply it in a supervised scenario','Treat the token as proof of clinical readiness','Memorise the position of the correct button'],0,'A selected answer is a starting point. Explain what you noticed, why alternatives were less suitable and what you would do in practice; then seek feedback.'],
  ['選出較安全的回應後，哪個後續任務更有學習價值？',['解釋決定，並在有指導的情境中應用','把代幣當成臨床準備充足的證據','記住正確按鈕的位置'],0,'選出答案只是起點。應解釋留意到甚麼、其他選項為何較不合適，以及實際會怎樣做，再尋求回饋。'],
  ['选出较安全的回应后，哪个后续任务更有学习价值？',['解释决定，并在有指导的情境中应用','把代币当成临床准备充足的证据','记住正确按钮的位置'],0,'选出答案只是起点。应解释留意到什么、其他选项为何较不合适，以及实际会怎样做，再寻求反馈。']]],
];
const ui={
 en:['Explain your decision','Check explanation','Choose an answer first.','Review your reasoning: ','That is the best answer. ','Try applying this: explain your choice to a peer, then repeat the activity without the hint.','Teaching reference','This is formative practice. Game points and diagram tolerances do not establish clinical competence.'],
 'zh-hant':['解釋你的決定','檢視解釋','請先選擇答案。','重新想想理由：','這是較合適的答案。','試着應用：向同學解釋選擇，再不靠提示重做活動。','教學參考','本活動只供形成性練習。遊戲分數及圖像容差不能證明臨床能力。'],
 'zh-hans':['解释你的决定','查看解释','请先选择答案。','重新想想理由：','这是较合适的答案。','试着应用：向同学解释选择，再不靠提示重做活动。','教学参考','本活动只供形成性练习。游戏分数及图像容差不能证明临床能力。']
};
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function learningMarkup(entry,locale='en'){
 const index=['en','zh-hant','zh-hans'].indexOf(locale),q=entry[2][index],t=ui[locale];
 const payload=JSON.stringify({correct:q[2],why:q[3],ui:t,translations:entry[2],uiLocales:ui}).replaceAll('<','\\u003c');
 return `<details class="learning-check" lang="${locale==='en'?'en':locale==='zh-hant'?'zh-Hant':'zh-Hans'}"><summary>${t[0]}</summary><form data-learning-check><fieldset><legend>${escape(q[0])}</legend>${q[1].map((answer,i)=>`<label><input type="radio" name="transfer" value="${i}"><span>${escape(answer)}</span></label>`).join('')}</fieldset><button type="submit" hidden>${t[1]}</button><p data-learning-feedback role="status" aria-live="polite"></p></form><p>${t[5]}</p><p class="learning-limit">${t[7]}</p>${entry[1]?`<a href="${escape(entry[1])}" target="_blank" rel="noopener noreferrer">${t[6]}</a>`:''}<script type="application/json" data-learning-data>${payload}</script><noscript><p>${escape(q[3])}</p></noscript></details>`;
}
