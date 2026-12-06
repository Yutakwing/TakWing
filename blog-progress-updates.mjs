// Dated follow-ups preserve the original reflections and publication dates.
export const progressUpdateDate = '2026-12-06';
const links = {
  vr: './inside-a-cell-teaching-human-physiology-with-vr.html',
  actor: './beyond-iq-actor-training-emotional-intelligence-clinical-readiness.html',
  journey: './my-journey-with-ai.html',
  assessment: './movement-science-assessment-redesign-for-generative-ai.html',
  taipei: './from-ai-principles-to-everyday-physiotherapy-reflections-from-taipei.html',
  icf: './beyond-impairments-human-element-rehabilitation-age-of-ai.html',
  skills: '../skills-lab.html',
  ospe: '../research.html#ai-ospe-tracking',
  badminton: '../research.html#badminton-body-tracking',
  background: '../about.html#professional-background',
};
const a = (key, text) => `<a href="${links[key]}">${text}</a>`;
// Each entry contains English, Traditional Chinese and Simplified Chinese paragraphs.
const updates = {
  137: [
    [`Since writing this reflection in 2020, I have completed my PhD in Physiotherapy at the University of the Western Cape in 2026. The questions about supervision, evidence and learning through challenge remain relevant after the degree. My ${a('background', 'professional background')} now records that milestone.`],
    [`自 2020 年寫下這篇反思後，我已於 2026 年完成南非西開普大學的物理治療哲學博士學位。取得學位後，關於指導、證據及在挑戰中學習的問題，仍然重要。我的${a('background', '專業背景頁面')}已記錄這個里程碑。`],
    [`自 2020 年写下这篇反思后，我已于 2026 年完成南非西开普大学的物理治疗哲学博士学位。取得学位后，关于指导、证据及在挑战中学习的问题，仍然重要。我的${a('background', '专业背景页面')}已记录这个里程碑。`],
  ],
  175: [
    [`My later work moved from exploring VR demonstrations to organising a classroom activity in which students explored the inside of a cell. Small groups shared the experience through an iPad, with a designated safety observer and peers helping the headset user identify structures. I describe the activity in ${a('vr', 'Inside a Cell')}.`, 'This is a follow-up in my teaching practice, rather than a comparative evaluation of 3D Organon or proof that VR improves learning. The question raised here—what does the experience help students understand?—still matters.'],
    [`後來，我把探索 VR 示範的經驗，帶到讓學生走進細胞內部的課堂活動。學生以小組參與，透過 iPad 鏡像畫面分享體驗，指定一人觀察安全，其他同學協助頭戴裝置使用者辨認結構。我在${a('vr', '〈走進細胞〉')}記錄了這次活動。`, '這是教學實踐的後續發展，並非 3D Organon 的比較研究，也不能證明 VR 能改善學習。本文提出的問題——這段體驗究竟幫助學生理解了甚麼？——仍然值得追問。'],
    [`后来，我把探索 VR 演示的经验，带到让学生走进细胞内部的课堂活动。学生以小组参与，通过 iPad 镜像画面分享体验，指定一人观察安全，其他同学协助头戴设备使用者辨认结构。我在${a('vr', '《走进细胞》')}记录了这次活动。`, '这是教学实践的后续发展，并非 3D Organon 的比较研究，也不能证明 VR 能改善学习。本文提出的问题——这段体验究竟帮助学生理解了什么？——仍然值得追问。'],
  ],
  256: [
    [`My use of AI has since expanded into developing teaching applications through vibe coding and maintaining this website. In ${a('journey', 'My Journey with AI')}, I describe the shorter path from a teaching idea to a prototype, alongside the time still needed to check and revise it. The dummy-data administrative trial described above should still be read as an exploratory plan.`],
    [`我對人工智能的應用，後來延伸至透過 vibe coding 開發教學應用程式，以及維護這個網站。在${a('journey', '〈我與人工智能的旅程〉')}，我分享了教學構想如何更快變成原型，以及檢查和修改仍需投入的時間。本文提到以模擬資料進行的行政試驗，仍應視為探索計劃。`],
    [`我对人工智能的应用，后来延伸至通过 vibe coding 开发教学应用程序，以及维护这个网站。在${a('journey', '《我与人工智能的旅程》')}，我分享了教学构想如何更快变成原型，以及检查和修改仍需投入的时间。本文提到以模拟数据进行的行政试验，仍应视为探索计划。`],
  ],
  303: [
    [`I have since written a more personal account of this tension in ${a('journey', 'My Journey with AI')}. AI-assisted app development and website maintenance have saved me time, but they have also made it easier to start another project. Choosing what to pursue, and reviewing what I build, remain part of the work. These are personal observations; I have not measured a reduction in institutional workload.`],
    [`後來，我在${a('journey', '〈我與人工智能的旅程〉')}，更貼身地寫下這種拉扯。人工智能輔助開發應用程式及維護網站，確實替我節省了時間，卻也讓我更容易再開始一個項目。選擇甚麼值得做，以及審視自己做出的東西，仍然是工作的一部分。這些是個人觀察；我並沒有量度機構整體工作量是否減少。`],
    [`后来，我在${a('journey', '《我与人工智能的旅程》')}，更贴身地写下这种拉扯。人工智能辅助开发应用程序及维护网站，确实替我节省了时间，却也让我更容易再开始一个项目。选择什么值得做，以及审视自己做出的东西，仍然是工作的一部分。这些是个人观察；我并没有测量机构整体工作量是否减少。`],
  ],
  309: [
    [`I later documented a different Movement Science assessment design: collaborative analysis with AI permitted, followed by a structured randomised group viva intended to make students’ own reasoning visible. The ${a('assessment', 'later assessment account')} explains the design and individual accountability. Read it alongside this abandoned draft; it does not mean that the original assignment described here was used.`],
    [`後來，我記錄了另一個動作科學評估設計：容許使用人工智能的小組協作分析，配合結構化隨機小組口試，目的是讓學生本人的推理可被看見。${a('assessment', '後來的評估文章')}說明了設計及個人責任。兩篇應一併閱讀；這不代表本文中放棄的原有作業已經使用。`],
    [`后来，我记录了另一个动作科学评估设计：允许使用人工智能的小组协作分析，配合结构化随机小组口试，目的是让学生本人的推理可被看见。${a('assessment', '后来的评估文章')}说明了设计及个人责任。两篇应一并阅读；这不代表本文中放弃的原有作业已经使用。`],
  ],
  317: [
    [`A later practical connection is my ${a('assessment', 'Movement Science assessment design')}, which combines AI-permitted group analysis with a structured randomised group viva. It makes the distinction between producing an answer and explaining the reasoning more concrete. This is an example of assessment design, rather than a test establishing that the theoretical framework discussed above is effective.`],
    [`後來一個實際的連結，是我的${a('assessment', '動作科學評估設計')}：容許使用人工智能的小組分析，配合結構化隨機小組口試。這令「產生答案」與「解釋推理」的分別更具體。它是一個評估設計例子，並非證實本文理論框架有效的研究。`],
    [`后来一个实际的联系，是我的${a('assessment', '动作科学评估设计')}：允许使用人工智能的小组分析，配合结构化随机小组口试。这令“产生答案”与“解释推理”的分别更具体。它是一个评估设计例子，并非证实本文理论框架有效的研究。`],
  ],
  323: [
    [`I have since documented how I organised a ${a('vr', 'VR cell-exploration activity in human physiology')}. Students worked in small groups: one used the headset, one monitored safety, and peers followed the mirrored iPad view and offered guidance. A timed structure-finding game gave the group a shared task.`, 'The activity provides a concrete example of involving students around the headset. Finding a structure quickly still does not establish that a student can explain its function, and I have not reported a formal evaluation of learning gains.'],
    [`後來，我記錄了如何安排${a('vr', '人體生理學的 VR 細胞探索活動')}。學生以小組參與：一人使用頭戴裝置，一人觀察安全，其他同學透過 iPad 鏡像畫面提供引導。限時尋找結構的小遊戲，讓整組有共同任務。`, '這為如何讓頭戴裝置以外的同學參與，提供了一個具體例子。不過，迅速找到結構，仍不代表學生能解釋其功能；我也沒有報告正式的學習成效評估。'],
    [`后来，我记录了如何安排${a('vr', '人体生理学的 VR 细胞探索活动')}。学生以小组参与：一人使用头戴设备，一人观察安全，其他同学通过 iPad 镜像画面提供引导。限时寻找结构的小游戏，让整组有共同任务。`, '这为如何让头戴设备以外的同学参与，提供了一个具体例子。不过，迅速找到结构，仍不代表学生能解释其功能；我也没有报告正式的学习成效评估。'],
  ],
  328: [
    [`Two later reflections continue this attempt to bring an event home: ${a('taipei', 'the World Physiotherapy AI summit in Taipei')} and ${a('icf', 'the Beyond Impairments ICF symposium on 5 December')}. I attended the latter as an invited guest representing Saint Francis University.`, 'The ICF discussion brought personal factors, meaningful participation and the purpose of rehabilitation back into focus. It gives me questions to bring to teaching and simulation design; the reflection does not claim that a new curriculum intervention has already been evaluated.'],
    [`後來兩篇反思延續了把活動所得帶回日常工作的嘗試：${a('taipei', '台北的世界物理治療人工智能高峰會')}，以及${a('icf', '12 月 5 日的 Beyond Impairments ICF 研討會')}。後者是我以聖方濟各大學代表的身分，作為受邀嘉賓出席。`, 'ICF 的討論，把個人因素、有意義的參與及復康的目的重新帶到眼前。這些問題值得帶入教學及模擬設計；該反思並沒有宣稱新的課程介入已經完成成效評估。'],
    [`后来两篇反思延续了把活动所得带回日常工作的尝试：${a('taipei', '台北的世界物理治疗人工智能峰会')}，以及${a('icf', '12 月 5 日的 Beyond Impairments ICF 研讨会')}。后者是我以圣方济各大学代表的身份，作为受邀嘉宾出席。`, 'ICF 的讨论，把个人因素、有意义的参与及康复的目的重新带到眼前。这些问题值得带入教学及模拟设计；该反思并没有宣称新的课程干预已经完成效果评估。'],
  ],
  331: [
    ['The November caregiver simulations gave this idea a practical expression. Watching a demonstration and being able to carry out the task are different. The feedback brought attention to short, clear instructions, time for the caregiver to attempt the task, and checking what they could explain or demonstrate back.', `For me, this makes the expert blind spot easier to recognise: the steps that feel obvious to the teacher may be exactly where a learner needs support. The ${a('actor', 'actor-training reflection, with its later simulation follow-up')} develops this connection between communication and practice readiness.`],
    ['11 月的照顧者模擬教學，讓這個想法變得具體。看過示範，跟能夠自己完成任務，是兩回事。回饋讓我們注意到簡短清楚的指示、照顧者親自嘗試的時間，以及請對方覆述或示範所理解的內容。', `對我而言，這讓專家的盲點更容易被看見：教師覺得理所當然的步驟，可能正是學習者需要支持之處。${a('actor', '演員培訓的反思及其模擬教學後續更新')}，進一步連結了溝通與臨床準備。`],
    ['11 月的照护者模拟教学，让这个想法变得具体。看过演示，跟能够自己完成任务，是两回事。反馈让我们注意到简短清楚的指令、照护者亲自尝试的时间，以及请对方复述或演示所理解的内容。', `对我而言，这让专家的盲点更容易被看见：教师觉得理所当然的步骤，可能正是学习者需要支持之处。${a('actor', '演员培训的反思及其模拟教学后续更新')}，进一步联系了沟通与临床准备。`],
  ],
  337: [
    ['The November caregiver simulations provided another opportunity to connect debriefing with the next attempt. The discussion focused on allowing the caregiver to practise, giving manageable instructions, checking understanding and balancing support with independence and safety.', `These themes add a later teaching example to the process described here. They do not establish that the AI-assisted written resource improved performance. My ${a('actor', 'actor-training reflection')} now includes a follow-up on this stage of the simulation programme.`],
    ['11 月的照顧者模擬教學，提供了另一次把解說反思連接到下一次嘗試的機會。討論聚焦於讓照顧者練習、給予可掌握的指示、確認理解，以及在支持、獨立性與安全之間取得平衡。', `這些主題為本文的過程補上較後的教學例子，卻不能證明人工智能輔助整理的書面資源改善了表現。我的${a('actor', '演員培訓反思')}現已加入這個模擬教學階段的後續記錄。`],
    ['11 月的照护者模拟教学，提供了另一次把复盘反思联系到下一次尝试的机会。讨论聚焦于让照护者练习、给予可掌握的指令、确认理解，以及在支持、独立性与安全之间取得平衡。', `这些主题为本文的过程补上较后的教学例子，却不能证明人工智能辅助整理的书面资源改善了表现。我的${a('actor', '演员培训反思')}现已加入这个模拟教学阶段的后续记录。`],
  ],
  338: [
    [`I can now share more about the direction of this work. The research pages describe prototypes for ${a('ospe', 'observing sit-to-stand facilitation in student training')} and ${a('badminton', 'reviewing basic badminton movement')}. They give these early tracking experiments a more specific educational and movement-review context.`, `Both remain prototypes in development. Measurement accuracy, agreement with assessors and educational effectiveness still need evaluation. My later reflection, ${a('journey', 'My Journey with AI')}, describes how vibe coding has helped me explore ideas of this kind.`],
    [`現在，我可以多分享一點這項工作的方向。研究頁面已介紹用於${a('ospe', '觀察學生坐到站協助技巧')}及${a('badminton', '審視羽毛球基本動作')}的原型。這些項目，讓早期追蹤實驗有了更具體的教學及動作審視情境。`, `兩者仍是發展中的原型。量度準確度、與評估者的一致程度及教學成效，仍須評估。後來的${a('journey', '〈我與人工智能的旅程〉')}，記錄了 vibe coding 如何幫助我探索這類構想。`],
    [`现在，我可以多分享一点这项工作的方向。研究页面已介绍用于${a('ospe', '观察学生坐到站协助技巧')}及${a('badminton', '审视羽毛球基本动作')}的原型。这些项目，让早期追踪实验有了更具体的教学及动作审视情境。`, `两者仍是开发中的原型。测量准确度、与评估者的一致程度及教学效果，仍须评估。后来的${a('journey', '《我与人工智能的旅程》')}，记录了 vibe coding 如何帮助我探索这类构想。`],
  ],
  340: [
    ['The programme has since moved into caregiver-focused simulations in November. Students worked through assessment, caregiver teaching, transfers and walking practice, with feedback from actors and facilitators. This gives the preparation described above a concrete follow-up.', 'One point stayed with me: demonstrating a task is only part of teaching it. A caregiver needs clear, manageable instructions and an opportunity to try, while the student balances safety with growing independence. Teach-back and return demonstration help reveal what the person has understood.', 'This is a teaching reflection from the later sessions, rather than evidence of measured changes in competence or patient outcomes. The wider longitudinal programme remains a developing educational activity.'],
    ['這個教學計劃後來於 11 月進入以照顧者為重點的模擬活動。學生練習評估、照顧者教學、轉移及步行訓練，並獲得演員及引導者的回饋。這為本文所述的準備，補上了具體的後續發展。', '有一點令我印象深刻：示範任務只是教學的一部分。照顧者需要清楚、可掌握的指示及親自嘗試的機會，而學生要在安全與逐步獨立之間取得平衡。請對方覆述及回示，有助看見對方理解了甚麼。', '這是後續課堂的教學反思，並非能力或病人成效已獲量度改善的證據。整個縱向模擬教學計劃仍在發展。'],
    ['这个教学计划后来于 11 月进入以照护者为重点的模拟活动。学生练习评估、照护者教学、转移及步行训练，并获得演员及引导者的反馈。这为本文所述的准备，补上了具体的后续发展。', '有一点令我印象深刻：演示任务只是教学的一部分。照护者需要清楚、可掌握的指令及亲自尝试的机会，而学生要在安全与逐步独立之间取得平衡。请对方复述及回示，有助看见对方理解了什么。', '这是后续课堂的教学反思，并非能力或患者效果已获测量改善的证据。整个纵向模拟教学计划仍在发展。'],
  ],
  343: [
    [`There are now concrete examples to put beside the questions in this reflection. The ${a('skills', 'Student Skills Lab')} includes goniometry and cardiorespiratory practice activities. My ${a('ospe', 'movement-tracking work for student training')} and ${a('badminton', 'badminton movement-review project')} remain prototypes, with testing still needed.`, 'In November, I also contributed clinical feedback to a suctioning-training game in development. My role was to review the workflow, communication, safety considerations and feedback with the development team. It was a reminder that an activity can work on screen and still need careful clinical revision.', 'These projects make the journey more tangible. Developing an activity, making it available and establishing that it helps students learn are different stages. I want to keep that distinction visible as the work moves forward.'],
    [`現在已有具體例子，可以放在本文的問題旁邊。${a('skills', '學生技能實驗室')}設有關節角度量度及心肺技能練習。我的${a('ospe', '學生訓練動作追蹤項目')}及${a('badminton', '羽毛球動作審視項目')}則仍屬原型，尚需測試。`, '11 月，我也為一個發展中的抽吸訓練遊戲提供臨床回饋。我的角色，是與開發團隊審視流程、溝通、安全考慮及回饋設計。這提醒我：活動能在螢幕上運作，仍可能需要仔細的臨床修訂。', '這些項目讓旅程更具體。開發活動、讓人使用，以及確立它有助學生學習，是不同階段。我希望在工作繼續發展時，仍把這些分別說清楚。'],
    [`现在已有具体例子，可以放在本文的问题旁边。${a('skills', '学生技能实验室')}设有关节角度测量及心肺技能练习。我的${a('ospe', '学生训练动作追踪项目')}及${a('badminton', '羽毛球动作审视项目')}则仍属原型，尚需测试。`, '11 月，我也为一个开发中的吸痰训练游戏提供临床反馈。我的角色，是与开发团队审视流程、沟通、安全考虑及反馈设计。这提醒我：活动能在屏幕上运行，仍可能需要仔细的临床修订。', '这些项目让旅程更具体。开发活动、让人使用，以及确立它有助学生学习，是不同阶段。我希望在工作继续发展时，仍把这些分别说清楚。'],
  ],
};
export const progressUpdateIds = Object.keys(updates).map(Number);
export const progressUpdates = Object.fromEntries(['en', 'zh-hant', 'zh-hans'].map((locale, index) =>
  [locale, Object.fromEntries(Object.entries(updates).map(([id, translations]) => [id, translations[index]]))]
));
const headings = {en:'Update — 6 December 2026', 'zh-hant':'後續更新 — 2026 年 12 月 6 日', 'zh-hans':'后续更新 — 2026 年 12 月 6 日'};
export function progressUpdateHtml(locale, postId) {
  const paragraphs = progressUpdates[locale]?.[postId];
  if (!paragraphs) return '';
  return `\n<section class="blog-progress-update" aria-labelledby="blog-progress-update"><h2 id="blog-progress-update">${headings[locale]}</h2>\n${paragraphs.map(p => `<p>${p}</p>`).join('\n')}\n</section>`;
}
