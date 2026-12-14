/* 素宝食光 · 陪玩编织 + 儿歌白噪音 + 成长走7 模块（共享宝宝实时月龄） */
(function () {
  // ===== 1. 0-3岁 发育阶段基础代码 =====
  const DEV_STAGES = [
    { min: 6, max: 11, name: "爬行探索期 (6-11月)", gross: "独坐稳、匍匐/手膝爬行、扶站", fine: "拇食指捏取、敲击、摇晃发声", psych: "客体永存(藏猫猫)、强烈因果好奇" },
    { min: 12, max: 17, name: "学步起步期 (12-17月)", gross: "独走、弯腰捡物、推拉玩具走", fine: "往容器里装进倒出、叠2块积木", psych: "探索空间边界、喜欢模仿大人动作" },
    { min: 18, max: 23, name: "跑跳语言爆发期 (18-23月)", gross: "稳走变速跑停、跨小障碍、踢球扔球、练原地起跳", fine: "拧瓶盖、戳孔洞、大把抓笔涂鸦、舀水", psych: "极强模仿家务欲、“我能行”掌控感、爱夸张三拍回应" },
    { min: 24, max: 29, name: "自主扮演期 (24-29月)", gross: "双脚离地跳、走直线平衡、单脚站片刻", fine: "穿大孔珠、折叠纸张、模仿画圆与竖线", psych: "过家家角色扮演、独立自主意识萌芽" },
    { min: 30, max: 36, name: "规则协作期 (30-36月)", gross: "交替上下楼、绕障碍S跑、抛接大软球", fine: "安全剪纸条、分类配对、拼简单拼图", psych: "简单规则游戏、轮流等待、情绪命名" }
  ];

  function getDevStage(m) {
    return DEV_STAGES.find(s => m >= s.min && m <= s.max) || DEV_STAGES[2];
  }

  function getBabyMonths() {
    if (window.SubaoApp && typeof window.SubaoApp.getTotalMonths === "function") {
      return Math.max(6, Math.min(36, window.SubaoApp.getTotalMonths()));
    }
    return 21;
  }

  function toast(msg) {
    if (window.SubaoApp && typeof window.SubaoApp.showToast === "function") {
      window.SubaoApp.showToast(msg);
    }
  }

  // ===== 2. 零成本居家玩法库 =====
  const PLAY_LIB = [
    // 上午大运动 (gross)
    { id: "g1", cat: "gross", minM: 12, maxM: 36, title: "爸爸山洞大营救", item: "爸爸的双腿 + 2个抱枕 + 小玩偶", body: "钻爬·跨障碍", prin: "微阻力 + 三拍闭环", steps: ["爸爸坐地上把双腿拱起当山洞，抱枕放旁边当小山坡。", "把她喜欢的玩偶放山洞对面，请她跨过抱枕钻山洞把小熊救回来。", "每次救回来，爸爸夸张张开手臂抱一下大喊“大英雄成功啦！”。"], script: "“糟糕！小熊掉到山洞那边啦——预备，1、2、3，钻过去救它！哇！宝宝太厉害了！”" },
    { id: "g2", cat: "gross", minM: 12, maxM: 36, title: "七分饱气球别落地", item: "1个气球（或轻软塑料袋充气扎口）", body: "仰头追视·奔跑拍打", prin: "反差原理（高→低）", steps: ["把气球吹到七分饱（不易爆，落得慢），爸爸坐地上向上轻拍。", "引导宝宝仰头追着气球，用小手、脑袋甚至小脚把气球顶起来。", "爸爸故意慢半拍接球制造搞笑反差，耗电又省爸爸腰。"], script: "“飞高高啦——哎呀要掉下来啦！快拍它！噗！又飞上去啦！”" },
    { id: "g3", cat: "gross", minM: 14, maxM: 36, title: "小小快递搬运工", item: "纸箱/洗衣篮 + 2瓶矿泉水或玩偶", body: "推拉负重·本体觉稳定", prin: "微阻力原理", steps: ["在纸箱里放一两瓶矿泉水增加轻微阻力，变成“小推车”。", "爸爸坐在客厅另一头当“收货门卫”，请她推箱子或抱玩偶送货。", "送到后爸爸一本正经签收击掌，再让她空手跑回去运下一件。"], script: "“叮咚！爸爸的快递到了吗？哇，这么重你都推过来了！击掌签收！”" },
    { id: "g4", cat: "gross", minM: 15, maxM: 36, title: "地砖红绿灯木头人", item: "客厅地砖缝 / 一条毛巾", body: "急停控制·双脚起跳", prin: "反差原理（动→静）", steps: ["拉着宝宝或并排沿着地砖直线走，爸爸有节奏拍手喊“走走走”。", "突然把声音拉低定住身体喊“停！变石头！”，等她停稳后哈哈大笑。", "进阶：把毛巾折成细条放地上，拉着她双手数123一起“跨过去/跳过去”。"], script: "“小兔子走走走、跑跑跑——停！（定格2秒）哇，宝宝定住啦！再来！”" },
    { id: "g5", cat: "gross", minM: 12, maxM: 36, title: "袜子团大灌篮", item: "3双卷成团的干净袜子 + 塑料盆/洗衣篮", body: "挥臂投掷·蹲起捡拾", prin: "微阻力原理", steps: ["把塑料盆摆在宝宝面前1步远的地方，先由爸爸示范把袜子团扔进去。", "每次扔进，爸爸夸张敲两下盆底当音效；熟练后把盆往后挪半步加微阻力。", "全扔完后把盆哗啦倒空，让她蹲下捡回来循环玩。"], script: "“瞄准大盆盆——1、2、3，嗖！咚！进啦！好球！”" },
    { id: "g6", cat: "gross", minM: 6, maxM: 15, title: "棉被小山坡大冒险", item: "折厚的大棉被 + 摇铃/小零食盒", body: "手膝爬行·核心力量", prin: "微阻力原理", steps: ["把厚被子卷成软坡铺在爬行垫上，爸爸趴在坡对面笑着召唤。", "把会响的小瓶子放坡顶吸引她手脚并用爬上去。", "爬过坡顶时温柔托住她顺着滑下来，配“嗖——”的音效。"], script: "“爬山坡咯，加油加油——到山顶啦！嗖——滑下来咯！”" },
    { id: "g7", cat: "gross", minM: 15, maxM: 36, title: "拖鞋保龄球大战", item: "2~3只立起来的拖鞋 + 纸团/软球", body: "滚球踢球·目标瞄准", prin: "反差原理（立→倒）", steps: ["把家里的拖鞋或空水瓶立在客厅地板上排成一排。", "爸爸和宝宝蹲在1米外，把揉紧的大纸团或软球滚出去砸倒它们。", "倒下的瞬间夸张大喊“哎呀全倒啦”，再邀请她一起当“扶正小帮手”。"], script: "“排排站好咯！炮弹发射——轰隆！全倒啦！哈哈快扶起来再打一次！”" },
    // 午睡前温和收心 (calm)
    { id: "c1", cat: "calm", minM: 6, maxM: 36, title: "手帕藏猫猫五官歌", item: "一条柔软小毛巾 / 丝巾", body: "触觉安抚·指认五官", prin: "反差原理（藏→现）", steps: ["把薄毛巾轻轻盖在爸爸脸上，放慢声音问“爸爸去哪儿了？”。", "等她伸小手拉下毛巾时，温柔微笑说“在这里呀”，节奏从快慢慢放缓。", "顺手用毛巾轻点她的鼻子、耳朵、小手，帮呼吸平稳下来。"], script: "“咦？宝宝的小鼻子藏哪儿去了？掀开——找到啦，亲亲小鼻子。”" },
    { id: "c2", cat: "calm", minM: 10, maxM: 36, title: "身体烙大饼轻抚触", item: "大人的双手 + 床上/垫子", body: "深层本体触觉放松", prin: "三拍闭环（温柔版）", steps: ["让宝宝平躺在床或爬行垫上，爸爸用温暖手掌从肩膀到小腿轻轻按压。", "像给面团轻轻揉一揉、拍一拍，动作越来越慢、声音越来越轻。", "最后帮她盖上小被角，顺手开启「子宫暖流」白噪音。"], script: "“捏捏小胳膊，揉揉小脚丫，小饼干烤得暖呼呼、软绵绵的咯……”" },
    { id: "c3", cat: "calm", minM: 14, maxM: 36, title: "小玩偶也要睡觉啦", item: "宝宝最喜欢的1个小玩偶 + 小手绢", body: "轻柔精细动作", prin: "先跟后带原理", steps: ["拿出一块小手绢当小被子，邀请宝宝一起把小熊放到枕头边。", "请她轻轻拍拍小熊说“嘘，小熊困啦”，引导她的声音和动作自然降速。", "小熊“睡着”后，自然过渡到“宝宝也跟小熊一起闭眼睛休息会儿”。"], script: "“嘘——小熊玩累啦，宝宝帮它盖好被子，轻轻拍拍，一、二、睡觉咯。”" },
    { id: "c4", cat: "calm", minM: 12, maxM: 36, title: "影子动物慢舞会", item: "手机微弱手电筒 + 白墙", body: "视觉追踪·专注平静", prin: "反差原理（明→暗）", steps: ["拉上半边窗帘让房间柔和变暗，用台灯或手电照向白墙。", "爸爸用手比出小兔子耳朵、飞翔的小鸟，动作缓慢柔和地晃动。", "引导宝宝伸出自己的小手在光影里动一动，安静欣赏几分钟。"], script: "“你看墙上来了只小兔子，耳朵慢慢弯下来，它也准备午休咯。”" },
    // 下午精细与感官 (fine)
    { id: "f1", cat: "fine", minM: 14, maxM: 36, title: "小怪兽吃面条（戳洞洞）", item: "空零食罐/纸盒 + 几根吸管（全程看护）", body: "指尖捏取·手眼对准", prin: "微阻力原理", steps: ["在塑料盖或快递盒上扎几个比吸管略宽的小洞，顺手画两只大眼睛当“小怪兽”。", "告诉她小怪兽饿了，请她一根根把“面条（吸管）”塞进洞里。", "塞满后哗啦倒出来听声音，再重复喂第二顿。"], script: "“啊呜！小怪兽肚子饿啦，快喂它吃一根面条——咕咚！吃进去啦！”" },
    { id: "f2", cat: "fine", minM: 15, maxM: 36, title: "瓶盖大配对与拧拧乐", item: "3个不同大小的空矿泉水瓶/霜盒", body: "手腕旋转·大小认知", prin: "微阻力原理", steps: ["把瓶盖稍微拧松（保留一点点阻力方便她拧开），打乱摆在面前。", "让宝宝练习双手配合把盖子拧开，再试着找对瓶口盖上去。", "可以在其中一个瓶子里提前藏一颗小核桃或小纸球制造惊喜。"], script: "“转转转——波！打开啦！看看里面藏了什么小秘密？”" },
    { id: "f3", cat: "fine", minM: 12, maxM: 36, title: "厨房打捞小厨师", item: "浅水小盆 + 汤匙 + 耐水蔬果/瓶盖 + 大毛巾", body: "舀水控腕·触觉感知", prin: "先跟后带原理", steps: ["地上先铺一大块干浴巾防滑，盆里装浅浅一层温水，放进几个耐水小物件。", "给她一把大汤匙和另一个空碗，邀请她把东西从水盆里“捞”进干碗里。", "爸爸在旁用清晰短句配解说：“捞起来、滴答滴答、放进去”。"], script: "“舀一勺——慢慢端稳哦，倒进干碗里！哗啦，小番茄洗完澡啦！”" },
    { id: "f4", cat: "fine", minM: 12, maxM: 36, title: "锅碗瓢盆节奏乐队", item: "木勺 + 不锈钢盆 + 塑料碗 + 纸盒", body: "听觉分辨·手腕节拍", prin: "反差原理（响→静）", steps: ["把金属盆、塑料碗、纸盒倒扣排成一排，给宝宝一把木勺。", "爸爸先敲一下金属“当”，再敲一下纸盒“咚”，对比不同材质的声音。", "配合儿歌节奏一起敲，突然举手做“嘘”的静音动作玩反差。"], script: "“咚咚咚，当当当！听，小铁盆唱歌啦——嘘！停下来听听！”" },
    { id: "f5", cat: "fine", minM: 14, maxM: 36, title: "小抹布家务大帮手", item: "一块拧半干的小抹布 / 小喷壶", body: "双手平推·生活自理", prin: "先跟后带原理", steps: ["在矮茶几或柜门上滴两滴清水，把小抹布递给宝宝。", "爸爸拿另一块同步擦，认真请她帮忙：“这里湿啦，宝宝帮爸爸擦擦”。", "擦干净后竖起大拇指表扬，把日常家务变成她的得意舞台。"], script: "“左擦擦，右擦擦，哇！桌子亮晶晶的，谢谢我的小帮手！”" },
    { id: "f6", cat: "fine", minM: 8, maxM: 36, title: "废纸撕撕下雪花", item: "几张干净废纸/抽纸 + 塑料盆", body: "双手对撕·手指力道", prin: "反差原理（整→碎）", steps: ["爸爸先把纸撕开一个小口方便她发力，示范“嘶啦”撕成条。", "撕完一堆小纸片后，一起捧起来数123往空中一撒变成“下雪花”。", "收尾游戏：“扫雪车出动”，比赛把纸片捡进塑料盆里。"], script: "“嘶啦——撕碎啦！预备，1、2、3，下大雪咯！哇，飘下来啦！”" },
    // 傍晚爸爸主场 (dad)
    { id: "d1", cat: "dad", minM: 10, maxM: 36, title: "大浴巾摇摇海盗船", item: "一条结实的大浴巾或床单", body: "前庭觉刺激·核心平衡", prin: "三拍闭环原理", steps: ["把大浴巾平铺地上，让宝宝稳稳躺或坐在正中间。", "爸爸拎起浴巾一端在地板上慢慢拖动当“小火车”，绕客厅开一圈。", "单人带娃直接地面平移拖行，最安全又省力！"], script: "“呜——爸爸小火车发车咯！慢慢开，转弯啦，嘀嘀——到客厅站停靠！”" },
    { id: "d2", cat: "dad", minM: 12, maxM: 36, title: "爸爸是大树/滑梯", item: "爸爸的身体（零道具）", body: "攀爬平衡·四肢协调", prin: "微阻力 + 反差原理", steps: ["爸爸平躺地垫上，把屈起的双腿当“小滑梯”，让宝宝扶着爬到爸爸肚子上再顺腿滑下。", "或者爸爸坐着让宝宝踩在爸爸脚背上，拉着她的手一起走“巨人步”。", "配合夸张的“哎呀爸爸要倒啦”喜剧反应，女儿通常笑到停不下来。"], script: "“大巨人走路咯！咚、咚、咚——呀，踩到小树叶滑倒啦！”" },
    { id: "d3", cat: "dad", minM: 14, maxM: 36, title: "小动物模仿秀+追逐", item: "零道具（配合客厅空地）", body: "全身大肌群·想象模仿", prin: "先跟后带 + 三拍", steps: ["爸爸先夸张示范小企鹅摇摆走、小青蛙蹲跳、大象甩长鼻子。", "问她“宝宝想变什么小动物呀？”，只要她动一下，爸爸立刻全情学她。", "轮流当“小猫”慢走、“大灰熊”慢追，跑两步就轻轻抱起来咯吱一下。"], script: "“大象甩鼻子咯——哗！哇，宝宝这只小企鹅摇得比爸爸还像！”" },
    { id: "d4", cat: "dad", minM: 12, maxM: 36, title: "客厅滚球踢球赛", item: "1个轻软皮球（或大纸团）", body: "下肢踢球·手眼接应", prin: "三拍闭环原理", steps: ["爸爸和宝宝面对面分开坐地上，双腿张开围成小门，互相来回滚球。", "熟练后站起来把球放她脚边，鼓励她迈步把球往前踢向爸爸。", "爸爸故意扑空做出夸张动作，让她哈哈大笑、更有成就感。"], script: "“爸爸把球滚过去咯——接住！现在轮到宝宝踢一脚，哇！射门啦！”" },
    { id: "d5", cat: "dad", minM: 14, maxM: 36, title: "纸箱神秘隧道+躲猫猫", item: "大快递箱/餐桌底下空间", body: "钻爬空间感·方位认知", prin: "反差原理（藏→现）", steps: ["把纸箱两端打开做成隧道，或利用安全的餐桌下方铺垫子当“秘密基地”。", "宝宝钻进去时，爸爸轻敲纸箱外面问“咚咚咚，里面住着小兔子吗？”。", "她探出头时爸爸立刻惊喜拍手，再换爸爸把头探进去逗她。"], script: "“咚咚咚，请问小公主在家吗？哇！探出小脑袋啦！”" },
    { id: "d6", cat: "dad", minM: 12, maxM: 36, title: "儿歌律动亲子舞", item: "内置「互动儿歌盒」", body: "节奏协调·听指令指认", prin: "三拍闭环 + 镜像", steps: ["直接点击下方按钮打开《小手拍拍》或《头肩膝拍》，调到 0.8x 或 1.0x 节奏。", "爸爸面对宝宝坐好，照着屏幕上的动作提示夸张做示范。", "哪怕她只跟着拍两下手，也立刻大声肯定，气氛最容易热起来。"], script: "“小手拍拍，小手拍拍——手心藏起来！咦，藏哪儿啦？变出来！”", linkAudio: "song:0" }
  ];

  // ===== 3. 陪玩与成长状态 =====
  const PLAY_STORAGE_KEY = "subao_play_growth_v1";
  const DEFAULT_PLAY_STATE = {
    wakeTime: "07:30",
    napMode: 1,
    slotPicks: {},
    doneSlots: {},
    customSlots: {},
    sevenLit: [false, false, false, false, false, false, false],
    geneCount: 0,
    logs: []
  };

  function loadPlayState() {
    try {
      const raw = localStorage.getItem(PLAY_STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_PLAY_STATE));
      return Object.assign(JSON.parse(JSON.stringify(DEFAULT_PLAY_STATE)), JSON.parse(raw));
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_PLAY_STATE));
    }
  }
  let pState = loadPlayState();
  function savePlayState() {
    try { localStorage.setItem(PLAY_STORAGE_KEY, JSON.stringify(pState)); } catch (e) {}
  }

  // ===== 4. 今日陪玩流水线 =====
  function addMins(hhmm, delta) {
    const [h, m] = hhmm.split(":").map(Number);
    const total = (h * 60 + m + delta + 1440) % 1440;
    return String(Math.floor(total / 60)).padStart(2, "0") + ":" + String(total % 60).padStart(2, "0");
  }

  function getPlayPool(cat) {
    const m = getBabyMonths();
    let list = PLAY_LIB.filter(p => p.cat === cat && m >= p.minM && m <= p.maxM);
    if (!list.length) list = PLAY_LIB.filter(p => p.cat === cat);
    return list;
  }

  function pickPlay(slotKey, cat, forceDifferent) {
    if (pState.customSlots[slotKey] && !forceDifferent) return pState.customSlots[slotKey];
    const pool = getPlayPool(cat);
    const curId = pState.slotPicks[slotKey];
    let chosen = pool.find(p => p.id === curId);
    if (!chosen || forceDifferent) {
      const candidates = pool.length > 1 ? pool.filter(p => p.id !== curId) : pool;
      chosen = candidates[Math.floor(Math.random() * candidates.length)];
      pState.slotPicks[slotKey] = chosen.id;
      delete pState.customSlots[slotKey];
      savePlayState();
    }
    return chosen;
  }

  function buildPlaySchedule() {
    const w = pState.wakeTime;
    if (pState.napMode === 2) {
      return [
        { key: "r1", type: "routine", time: w, phase: "自然醒 · 晨间洗漱与早餐", tip: "拉开窗帘接触自然光，早餐时让宝宝自己拿勺子或抓软食物，顺手练精细动作。" },
        { key: "s1", type: "play", cat: "gross", time: addMins(w, 75), phase: "上午大运动放电" },
        { key: "r2", type: "routine", time: addMins(w, 150), phase: "上午小睡（约 45-60 分钟）", tip: "光线调暗，可一键开启「子宫暖流」助眠。", audioShortcut: { type: "noise", id: "womb", label: "🌙 开子宫暖流" } },
        { key: "s2", type: "play", cat: "fine", time: addMins(w, 250), phase: "午间前后 · 精细感官探索" },
        { key: "r3", type: "routine", time: addMins(w, 330), phase: "午餐 + 温和午休过渡", tip: "饭后不剧烈跑跳，用温和对话过渡到下午小睡。" },
        { key: "s3", type: "play", cat: "calm", time: addMins(w, 380), phase: "下午小睡前 · 收心安抚", audioShortcut: { type: "noise", id: "rain", label: "🌧 窗外绵雨" } },
        { key: "s4", type: "play", cat: "dad", time: addMins(w, 570), phase: "傍晚爸爸主场 · 妈妈喘息 1 小时", highlight: true },
        { key: "r4", type: "routine", time: addMins(w, 750), phase: "洗漱抚触 · 睡前仪式", tip: "调暗灯光，播放《摇篮曲》设 30 分钟定时渐弱关机。", audioShortcut: { type: "song", idx: 4, label: "🎵 放摇篮曲" } }
      ];
    }
    return [
      { key: "r1", type: "routine", time: w, phase: "起床唤醒 · 早餐与自主进食", tip: "不催促，放一段轻柔儿歌醒神；允许她帮忙擦手、递纸巾，满足模仿欲。" },
      { key: "s1", type: "play", cat: "gross", time: addMins(w, 90), phase: "上午精力高峰 · 室内大运动" },
      { key: "r2", type: "routine", time: addMins(w, 240), phase: "午餐 + 餐后慢走消化", tip: "吃饱后避免剧烈晃动，留 15 分钟安静自由翻书或看窗外。" },
      { key: "s2", type: "play", cat: "calm", time: addMins(w, 290), phase: "午睡前 15 分钟 · 温和收心", audioShortcut: { type: "noise", id: "womb", label: "🌙 开子宫暖流" } },
      { key: "r3", type: "routine", time: addMins(w, 320), phase: "午睡充电（约 1.5~2 小时）", tip: "开启白噪音并设置 30 分钟定时渐弱，大人同步闭眼放空回血。", audioShortcut: { type: "noise", id: "rain", label: "🌧 绵雨助眠" } },
      { key: "s3", type: "play", cat: "fine", time: addMins(w, 460), phase: "午醒后 · 精细动作与感官探索" },
      { key: "s4", type: "play", cat: "dad", time: addMins(w, 600), phase: "傍晚爸爸主场 · 妈妈彻底喘息 1 小时", highlight: true },
      { key: "r4", type: "routine", time: addMins(w, 780), phase: "晚间洗漱 · 睡前松弛仪式", tip: "心理一松，身体即软。放一段《摇篮曲》或海浪呼吸，结束温柔的一天。", audioShortcut: { type: "song", idx: 4, label: "🎵 放摇篮曲" } }
    ];
  }

  function renderPlayTimeline() {
    const m = getBabyMonths();
    const st = getDevStage(m);
    const devStrip = document.getElementById("playDevStrip");
    if (devStrip) {
      devStrip.innerHTML = `
        <span class="season-pill">🎯 ${st.name}</span>
        <span class="prep-pill">🏃 ${st.gross.split("、")[0]}</span>
        <span class="nutrient-pill">💛 ${st.psych.split("、")[0]}</span>
      `;
    }
    const wakeSel = document.getElementById("playWakeSelect");
    const napSel = document.getElementById("playNapSelect");
    if (wakeSel) wakeSel.value = pState.wakeTime;
    if (napSel) napSel.value = String(pState.napMode);

    const items = buildPlaySchedule();
    const box = document.getElementById("playTimelineList");
    if (!box) return;
    box.innerHTML = items.map(slot => {
      if (slot.type === "routine") {
        const audioBtn = slot.audioShortcut
          ? `<button type="button" class="play-audio-shortcut swap-chip px-2.5 py-1 text-xs font-medium cursor-pointer" data-stype="${slot.audioShortcut.type}" data-sval="${slot.audioShortcut.id ?? slot.audioShortcut.idx}">${slot.audioShortcut.label}</button>`
          : "";
        return `
          <div class="warm-card p-3.5" style="background-color:#FAF8F3;">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-[#EAF5EE] text-[#2F7D4E]">${slot.time}</span>
                <span class="text-xs font-bold truncate" style="color:#2E322F;">${slot.phase}</span>
              </div>
              ${audioBtn}
            </div>
            <p class="text-xs mt-1.5" style="color:#787D79;">${slot.tip}</p>
          </div>
        `;
      }

      const play = pickPlay(slot.key, slot.cat, false);
      const isDone = !!pState.doneSlots[slot.key];
      const extraAudio = slot.audioShortcut
        ? `<button type="button" class="play-audio-shortcut swap-chip px-2.5 py-1 text-xs font-medium cursor-pointer" data-stype="${slot.audioShortcut.type}" data-sval="${slot.audioShortcut.id ?? slot.audioShortcut.idx}">${slot.audioShortcut.label}</button>`
        : (play.linkAudio ? `<button type="button" class="play-audio-shortcut swap-chip px-2.5 py-1 text-xs font-medium cursor-pointer" data-stype="song" data-sval="0">🎵 放小手拍拍</button>` : "");

      return `
        <div class="warm-card p-4 space-y-2.5" id="play-slot-${slot.key}" style="${slot.highlight ? "border:1.5px solid #F0AE6E; background:linear-gradient(180deg,#FFFBF3 0%,#FFFFFF 42%);" : ""}">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="text-xs font-mono font-bold px-2 py-0.5 rounded-lg" style="background-color:${slot.highlight ? "#FFF1E2" : "#EAF5EE"}; color:${slot.highlight ? "#C46D1B" : "#2F7D4E"};">${slot.time}</span>
              <span class="text-xs font-bold truncate" style="color:#2E322F;">${slot.phase}</span>
            </div>
            <button type="button" class="play-swap-btn swap-chip px-2.5 py-1 text-xs font-medium cursor-pointer shrink-0" data-key="${slot.key}" data-cat="${slot.cat}">🔄 换</button>
          </div>

          <div class="text-sm font-bold" style="color:#262A27;">${play.title}</div>

          <div class="flex flex-wrap gap-1.5">
            <span class="prep-pill">🧺 ${play.item}</span>
            <span class="nutrient-pill">💪 ${play.body}</span>
            <span class="season-pill">⚡ ${play.prin}</span>
          </div>

          <ol class="list-decimal pl-5 space-y-1 text-xs" style="color:#4A504C;">
            ${play.steps.map(s => `<li>${s}</li>`).join("")}
          </ol>

          <div class="p-2.5 rounded-xl text-xs" style="background-color:#F4F8F5; border-left:3px solid #3B8E5B; color:#2F5D42;">
            <div class="font-bold mb-0.5">🗣️ 三拍互动话术（照着念）</div>
            <div>${play.script}</div>
          </div>

          <div class="flex items-center justify-between gap-2 pt-2 border-t border-[#F2EFE6]">
            <div>${extraAudio}</div>
            <button type="button" class="play-done-btn text-xs font-semibold px-3 py-1 rounded-full cursor-pointer transition" data-done="${slot.key}" style="background-color:${isDone ? "#3B8E5B" : "#F5F2E9"}; color:${isDone ? "#FFFFFF" : "#4A504C"};">
              ${isDone ? "✓ 已陪玩" : "○ 标记已玩"}
            </button>
          </div>
        </div>
      `;
    }).join("");

    box.querySelectorAll(".play-swap-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        pickPlay(btn.dataset.key, btn.dataset.cat, true);
        renderPlayTimeline();
        toast("已按底层代码换了一套新玩法");
      });
    });

    box.querySelectorAll(".play-done-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.done;
        pState.doneSlots[k] = !pState.doneSlots[k];
        savePlayState();
        renderPlayTimeline();
        if (pState.doneSlots[k]) toast("太棒了，又攒了一颗亲子微养分！");
      });
    });

    box.querySelectorAll(".play-audio-shortcut").forEach(btn => {
      btn.addEventListener("click", () => {
        const tp = btn.dataset.stype;
        const val = btn.dataset.sval;
        if (window.SubaoApp) window.SubaoApp.switchMainSection("audio");
        if (tp === "noise") {
          setAudioSubTab("noise");
          toggleNoise(val, true);
        } else {
          setAudioSubTab("songs");
          selectSong(Number(val));
          playSong();
        }
      });
    });
  }

  // ===== 5. 3 秒随手编织台 =====
  const QUICK_ITEMS = ["空矿泉水瓶", "一只拖鞋", "快递纸箱", "大抱枕", "小毛巾", "塑料盆", "木勺子", "干净袜子"];
  const PROPS = [
    { id: "container", label: "容器（能装能倒）" },
    { id: "tunnel", label: "通道/缝隙（能塞能钻）" },
    { id: "obstacle", label: "障碍/高度（能跨能推倒）" },
    { id: "movable", label: "可动物（能滚能甩能飘）" },
    { id: "sound", label: "发声/质感（能敲能摇）" }
  ];
  const PRINS = [
    { id: "contrast", label: "反差原理（藏→现 / 动→静 / 立→倒）" },
    { id: "friction", label: "微阻力原理（加一点刚好够得着的小难）" },
    { id: "beat3", label: "三拍闭环（1-2-3蓄力 → 哇！释放）" },
    { id: "follow", label: "先跟后带（顺着她正在干的事加1变量）" }
  ];
  let selProps = ["container", "movable"];
  let selPrin = "contrast";
  let lastWoven = null;

  function renderWeaverChips() {
    const qBox = document.getElementById("weaverQuickItems");
    if (qBox) {
      qBox.innerHTML = QUICK_ITEMS.map(it =>
        `<button type="button" class="weaver-qitem px-2.5 py-1 rounded-full text-xs bg-[#F5F2E9] text-[#5C615D] border border-[#E6E1D5] cursor-pointer" data-qitem="${it}">${it}</button>`
      ).join("");
      qBox.querySelectorAll(".weaver-qitem").forEach(b => {
        b.addEventListener("click", () => {
          document.getElementById("weaverItemInput").value = b.dataset.qitem;
        });
      });
    }
    const pBox = document.getElementById("weaverPropChips");
    if (pBox) {
      pBox.innerHTML = PROPS.map(p => {
        const sel = selProps.includes(p.id);
        return `<button type="button" class="weaver-prop px-3 py-1.5 rounded-xl text-xs cursor-pointer transition" data-prop="${p.id}" style="background-color:${sel ? "#3B8E5B" : "#F5F2E9"}; color:${sel ? "#FFFFFF" : "#5C615D"}; font-weight:${sel ? "600" : "400"};">${p.label}</button>`;
      }).join("");
      pBox.querySelectorAll(".weaver-prop").forEach(b => {
        b.addEventListener("click", () => {
          const id = b.dataset.prop;
          if (selProps.includes(id)) {
            if (selProps.length > 1) selProps = selProps.filter(x => x !== id);
          } else selProps.push(id);
          renderWeaverChips();
        });
      });
    }
    const prBox = document.getElementById("weaverPrinChips");
    if (prBox) {
      prBox.innerHTML = PRINS.map(p => {
        const sel = selPrin === p.id;
        return `<button type="button" class="weaver-prin px-3 py-1.5 rounded-xl text-xs cursor-pointer transition" data-prin="${p.id}" style="background-color:${sel ? "#8974C9" : "#F5F2E9"}; color:${sel ? "#FFFFFF" : "#5C615D"}; font-weight:${sel ? "600" : "400"};">${p.label}</button>`;
      }).join("");
      prBox.querySelectorAll(".weaver-prin").forEach(b => {
        b.addEventListener("click", () => {
          selPrin = b.dataset.prin;
          renderWeaverChips();
        });
      });
    }
  }

  function weaveCustomPlay() {
    const rawItem = (document.getElementById("weaverItemInput").value || "手边物件").trim();
    const m = getBabyMonths();
    const p1 = selProps[0] || "movable";
    const prinObj = PRINS.find(x => x.id === selPrin);
    const actionMap = {
      container: { title: `「${rawItem}」寻宝装装倒倒`, body: "手眼对准 · 装入倾倒", step1: `把「${rawItem}」当成小宝库，找2~3个手边安全大物件（如小玩偶、叠好的纸团）摆在旁边。`, step2: selPrin === "contrast" ? `把小东西藏进「${rawItem}」里露出一丁点边角，问宝宝“去哪啦？”，找到后哗啦倒出来听声响。` : `先由爸爸慢动作示范放进去，再把「${rawItem}」挪远半步或稍微倾斜增加一点微阻力，邀她投进去。` },
      tunnel: { title: `「${rawItem}」神秘通道大穿越`, body: "空间方位 · 精准穿过", step1: `利用「${rawItem}」的洞口或缝隙（如大纸箱当隧道，或瓶口塞吸管/布条），清出安全活动区。`, step2: `爸爸在通道另一头探头招呼或递小道具，引导宝宝钻过去、递过来或把布条慢慢抽出来。` },
      obstacle: { title: `「${rawItem}」跨跃与推倒大作战`, body: "大运动平衡 · 跨跳控制", step1: `把「${rawItem}」稳稳摆在客厅地板中央，当成“小山坡”或“保龄球靶子”。`, step2: selPrin === "contrast" ? `把「${rawItem}」立起来，轮流用软球或纸团把它砸倒，倒下瞬间夸张欢呼再一起扶正。` : `拉着宝宝小手沿着「${rawItem}」绕S弯走，或者数“1、2、3”跨过去，熟练后加高一点点。` },
      movable: { title: `「${rawItem}」滚滚飘飘追逐赛`, body: "视觉追踪 · 奔跑急停", step1: `爸爸和宝宝分开坐或站在客厅两头，把「${rawItem}」当成会跑会滚的小精灵。`, step2: `轻轻滚过去、抛起来或用绳子拉着慢慢挪动，突然停住喊“冻住！”，玩动静大反差。` },
      sound: { title: `「${rawItem}」小小节奏发声官`, body: "听觉分辨 · 节奏模仿", step1: `轻敲、摇晃或摩擦「${rawItem}」，先让宝宝听清它独特的“声音密码”。`, step2: `爸爸敲两下停一拍，等宝宝跟着敲，玩“大声敲→轻轻敲→突然嘘静音”的音量反差。` }
    };
    const base = actionMap[p1];
    const step3Map = {
      contrast: "制造完反差高潮后，爸爸立刻夸张睁大眼睛拍手回应，等她笑完再问“再来一次吗？”。",
      friction: "在她稍微费点劲刚做到的那一秒，立刻击掌拥抱强化“我自己做到了”的掌控感。",
      beat3: "全程固定套用三拍节奏：拉长音蓄力（1、2、3…）→ 突然释放（哇/嗖！）→ 拥抱落地确认。",
      follow: "如果她中途发明了别的奇怪玩法，别纠正她！立刻笑着模仿她的新动作，顺水玩下去。"
    };
    const scriptMap = {
      contrast: `“快看「${rawItem}」还在吗？1、2、3——哇！变出来/倒下去啦！哈哈再来！”`,
      friction: `“这次稍微远一丁点哦，宝宝试试看——哇塞！你自己就搞定啦，太厉害了！”`,
      beat3: `“预备备——一、二、三……嗖！成功啦！跟爸爸击个掌！”`,
      follow: `“哇，原来「${rawItem}」还能这么玩呀！爸爸也学宝宝试一下，嘿！”`
    };
    lastWoven = {
      id: "custom_" + Date.now(), cat: "dad", title: base.title, item: rawItem,
      body: base.body, prin: prinObj.label.split("（")[0],
      steps: [base.step1, base.step2, step3Map[selPrin]], script: scriptMap[selPrin]
    };

    const resBox = document.getElementById("weaverResultBox");
    resBox.innerHTML = `
      <div class="warm-card p-4 space-y-2.5 fade-up" style="border:1.5px solid #F0AE6E; background:linear-gradient(180deg,#FFFBF3 0%,#FFFFFF 42%);">
        <div class="flex items-center justify-between text-xs">
          <span class="prep-pill font-bold">✨ 刚刚随手编成</span>
          <span style="color:#8A8F8B;">适配 ${m} 个月</span>
        </div>
        <div class="text-sm font-bold" style="color:#262A27;">${lastWoven.title}</div>
        <div class="flex flex-wrap gap-1.5">
          <span class="prep-pill">🧺 ${lastWoven.item}</span>
          <span class="nutrient-pill">💪 ${lastWoven.body}</span>
          <span class="season-pill">⚡ ${lastWoven.prin}</span>
        </div>
        <ol class="list-decimal pl-5 space-y-1 text-xs" style="color:#4A504C;">
          ${lastWoven.steps.map(s => `<li>${s}</li>`).join("")}
        </ol>
        <div class="p-2.5 rounded-xl text-xs" style="background-color:#F4F8F5; border-left:3px solid #3B8E5B; color:#2F5D42;">
          <div class="font-bold mb-0.5">🗣️ 三拍互动话术</div>
          <div>${lastWoven.script}</div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          <button type="button" id="putIntoDadBtn" class="py-2 px-3 rounded-xl text-xs font-semibold bg-[#3B8E5B] text-white cursor-pointer">放入今日「爸爸主场」</button>
          <button type="button" id="putIntoMorningBtn" class="py-2 px-3 rounded-xl text-xs font-semibold bg-[#EAF5EE] text-[#2F7D4E] cursor-pointer">放入今日「上午时段」</button>
        </div>
      </div>
    `;
    document.getElementById("putIntoDadBtn").addEventListener("click", () => {
      pState.customSlots["s4"] = lastWoven;
      savePlayState();
      renderPlayTimeline();
      toast("已放入今日「傍晚爸爸主场」！");
    });
    document.getElementById("putIntoMorningBtn").addEventListener("click", () => {
      pState.customSlots["s1"] = lastWoven;
      savePlayState();
      renderPlayTimeline();
      toast("已放入今日「上午时段」！");
    });
  }

  // ===== 6. 纯本地 Web Audio API 引擎（iOS 静音键兼容 + 6种白噪音 + 8首儿歌） =====
  let audioCtx = null;
  let iosSilentAudio = null;

  function unlockIOSPlaybackChannel() {
    // 1) iOS 17+ 官方音频会话 API：强制走媒体播放通道（绕过机身静音键）
    try {
      if (navigator.audioSession && navigator.audioSession.type !== "playback") {
        navigator.audioSession.type = "playback";
      }
    } catch (e) {}

    // 2) iOS 14-16 经典兼容：播放极短无声 WAV，把系统音频通道切到媒体播放模式
    try {
      if (!iosSilentAudio) {
        iosSilentAudio = document.createElement("audio");
        iosSilentAudio.setAttribute("playsinline", "");
        iosSilentAudio.setAttribute("webkit-playsinline", "");
        iosSilentAudio.loop = true;
        iosSilentAudio.volume = 0.01;
        // 极小 44 字节有效静音 WAV
        iosSilentAudio.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
      }
      if (iosSilentAudio.paused) {
        const p = iosSilentAudio.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
    } catch (e) {}
  }

  function ensureAudioCtx() {
    unlockIOSPlaybackChannel();
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended" || audioCtx.state === "interrupted") {
      try { audioCtx.resume(); } catch (e) {}
    }
    try {
      const b = audioCtx.createBuffer(1, 1, 22050);
      const src = audioCtx.createBufferSource();
      src.buffer = b;
      src.connect(audioCtx.destination);
      src.start(0);
    } catch (e) {}
    return audioCtx;
  }

  const NOISES = [
    { id: "womb", icon: "🫀", name: "子宫暖流", desc: "温暖低频+轻柔安抚", vol: 0.55 },
    { id: "rain", icon: "🌧️", name: "窗外绵雨", desc: "细腻沙沙雨声", vol: 0.45 },
    { id: "wind", icon: "🍃", name: "微风轻拂", desc: "柔和空气流动", vol: 0.45 },
    { id: "wave", icon: "🌊", name: "海浪呼吸", desc: "慢节奏潮起潮落", vol: 0.50 },
    { id: "stream", icon: "💧", name: "溪水潺潺", desc: "清亮轻柔水流", vol: 0.40 },
    { id: "star", icon: "✨", name: "星空摇篮", desc: "极轻温暖和弦垫音", vol: 0.35 }
  ];
  const activeNoises = {};
  let noiseTimerId = null;
  let noiseEndAt = 0;

  function makeNoiseBuffer(ctx, type) {
    const sr = ctx.sampleRate;
    const len = sr * 3;
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0, lastOut=0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      if (type === "brown") {
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.2;
      } else {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.09;
        b6 = white * 0.115926;
      }
    }
    return buf;
  }

  function startNoiseTrack(id) {
    const ctx = ensureAudioCtx();
    const cfg = NOISES.find(n => n.id === id);
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.01, cfg.vol * 0.65), ctx.currentTime + 0.6);
    masterGain.connect(ctx.destination);
    const nodes = [];
    if (id === "star") {
      [261.63, 329.63, 392.00, 493.88].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq / 2;
        g.gain.value = 0.08 / (idx * 0.3 + 1);
        osc.connect(g);
        g.connect(masterGain);
        osc.start();
        nodes.push(osc);
      });
    } else {
      const src = ctx.createBufferSource();
      src.buffer = makeNoiseBuffer(ctx, (id === "womb" || id === "wave") ? "brown" : "pink");
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      if (id === "womb") { filter.type = "lowpass"; filter.frequency.value = 260; }
      else if (id === "rain") { filter.type = "bandpass"; filter.frequency.value = 1100; filter.Q.value = 0.6; }
      else if (id === "wind") { filter.type = "lowpass"; filter.frequency.value = 520; }
      else if (id === "wave") {
        filter.type = "lowpass"; filter.frequency.value = 420;
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 0.14; lfoGain.gain.value = 240;
        lfo.connect(lfoGain); lfoGain.connect(filter.frequency);
        lfo.start(); nodes.push(lfo);
      } else if (id === "stream") { filter.type = "bandpass"; filter.frequency.value = 1600; filter.Q.value = 1.1; }
      src.connect(filter); filter.connect(masterGain); src.start();
      nodes.push(src);
    }
    activeNoises[id] = { masterGain, nodes };
  }

  function stopNoiseTrack(id) {
    const tr = activeNoises[id];
    if (!tr) return;
    try {
      if (audioCtx) tr.masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.12);
      setTimeout(() => {
        tr.nodes.forEach(n => { try { n.stop(); } catch (e) {} });
        try { tr.masterGain.disconnect(); } catch (e) {}
      }, 350);
    } catch (e) {}
    delete activeNoises[id];
  }

  function stopAllNoises() {
    Object.keys(activeNoises).forEach(stopNoiseTrack);
    clearNoiseTimer();
    renderNoiseGrid();
    updateMiniPlayer();
  }

  function toggleNoise(id, forceOn) {
    if (activeNoises[id] && !forceOn) stopNoiseTrack(id);
    else if (!activeNoises[id]) startNoiseTrack(id);
    renderNoiseGrid();
    updateMiniPlayer();
  }

  function renderNoiseGrid() {
    const grid = document.getElementById("noiseGrid");
    if (!grid) return;
    grid.innerHTML = NOISES.map(n => {
      const on = !!activeNoises[n.id];
      return `
        <div class="noise-card p-3 rounded-2xl cursor-pointer transition" data-nid="${n.id}" style="background-color:${on ? "#EAF5EE" : "#FAF8F3"}; border:1.5px solid ${on ? "#3B8E5B" : "#EAE5D9"};">
          <div class="text-xl mb-1">${n.icon}</div>
          <div class="text-xs font-bold" style="color:#2E322F;">${n.name} ${on ? "· 播放中" : ""}</div>
          <div class="text-xs mt-0.5" style="color:#8A8F8B;">${n.desc}</div>
          <input type="range" class="noise-vol w-full mt-2 accent-[#3B8E5B]" min="0.1" max="1" step="0.05" value="${n.vol}" data-nvol="${n.id}" />
        </div>
      `;
    }).join("");
    grid.querySelectorAll(".noise-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.classList.contains("noise-vol")) return;
        toggleNoise(card.dataset.nid, false);
      });
    });
    grid.querySelectorAll(".noise-vol").forEach(slider => {
      slider.addEventListener("input", (e) => {
        const id = e.target.dataset.nvol;
        const val = Number(e.target.value);
        const cfg = NOISES.find(x => x.id === id);
        if (cfg) cfg.vol = val;
        if (activeNoises[id] && audioCtx) {
          activeNoises[id].masterGain.gain.setTargetAtTime(val * 0.65, audioCtx.currentTime, 0.08);
        }
      });
    });
  }

  function clearNoiseTimer() {
    clearInterval(noiseTimerId);
    noiseTimerId = null;
    noiseEndAt = 0;
    const el = document.getElementById("timerRemain");
    if (el) el.textContent = "";
    document.querySelectorAll(".noise-timer-btn").forEach(b => {
      b.style.backgroundColor = "#FFFFFF";
      b.style.color = "#5C615D";
    });
  }

  // --- 8 首经典儿歌 ---
  const NOTE_FREQ = { "R": 0, "G3": 196.00, "A3": 220.00, "B3": 246.94, "C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23, "G4": 392.00, "A4": 440.00, "B4": 493.88, "C5": 523.25, "D5": 587.33, "E5": 659.25 };
  const SONGS = [
    { title: "小手拍拍", sub: "肢体指认 · 1岁半~3岁最爱", bpm: 108, lines: [
      { text: "小手拍拍，小手拍拍", action: "👏 面对宝宝坐好，微笑带着她一起拍拍小手", notes: [["G4",0.5],["E4",0.5],["G4",0.5],["E4",0.5],["G4",0.5],["E4",0.5],["G4",1]] },
      { text: "手指伸出来，手指伸出来", action: "☝️ 伸出食指摇一摇，邀请她伸出小指头碰碰你的手指", notes: [["A4",0.5],["G4",0.5],["E4",0.5],["D4",0.5],["C4",0.5],["D4",0.5],["E4",1]] },
      { text: "眼睛在哪里？眼睛在这里！", action: "👀 先做找东西的表情，然后轻轻指指自己的眼睛和她的眼睛", notes: [["G4",0.5],["G4",0.5],["E4",0.5],["G4",0.5],["A4",0.5],["G4",0.5],["E4",1]] },
      { text: "用手指出来，拍拍手呀真棒！", action: "🎉 夸张鼓掌赞美她，顺手抱一下再来一遍（可换鼻子/耳朵）", notes: [["D4",0.5],["E4",0.5],["D4",0.5],["C4",0.5],["D4",0.5],["E4",0.5],["C4",1]] }
    ]},
    { title: "小星星", sub: "温柔摇摆 · 指尖闪烁", bpm: 100, lines: [
      { text: "一闪一闪亮晶晶", action: "✨ 双手举高张开五指，一开一合做小星星闪烁动作", notes: [["C4",1],["C4",1],["G4",1],["G4",1],["A4",1],["A4",1],["G4",2]] },
      { text: "满天都是小星星", action: "🌌 手臂在头顶画个大圆圈，带宝宝一起左右轻轻摇摆", notes: [["F4",1],["F4",1],["E4",1],["E4",1],["D4",1],["D4",1],["C4",2]] },
      { text: "挂在天上放光明", action: "👆 一起指向天花板，用温柔明亮的语气唱歌", notes: [["G4",1],["G4",1],["F4",1],["F4",1],["E4",1],["E4",1],["D4",2]] },
      { text: "好像许多小眼睛", action: "😉 眨眨眼睛逗宝宝笑，最后轻轻抱一抱", notes: [["G4",1],["G4",1],["F4",1],["F4",1],["E4",1],["E4",1],["D4",2]] }
    ]},
    { title: "两只老虎", sub: "滑稽反差 · 跑跳最欢快", bpm: 116, lines: [
      { text: "两只老虎，两只老虎", action: "🐯 双手举在脸颊旁做老虎爪子，左右摇晃", notes: [["C4",1],["D4",1],["E4",1],["C4",1],["C4",1],["D4",1],["E4",1],["C4",1]] },
      { text: "跑得快，跑得快", action: "🏃 原地快速小碎步踏步，逗她跟着跑起来", notes: [["E4",1],["F4",1],["G4",2],["E4",1],["F4",1],["G4",2]] },
      { text: "一只没有耳朵，一只没有尾巴", action: "🙈 夸张捂住耳朵，再摸摸屁股后面装作找尾巴", notes: [["G4",0.5],["A4",0.5],["G4",0.5],["F4",0.5],["E4",1],["C4",1],["G4",0.5],["A4",0.5],["G4",0.5],["F4",0.5],["E4",1],["C4",1]] },
      { text: "真奇怪，真奇怪！", action: "🤪 双手摊开耸耸肩做鬼脸，宝宝大概率笑出声", notes: [["C4",1],["G3",1],["C4",2],["C4",1],["G3",1],["C4",2]] }
    ]},
    { title: "头肩膝拍", sub: "大运动+全身部位认识", bpm: 102, lines: [
      { text: "摸摸头，拍拍肩", action: "🙆 双手依次摸摸头顶、拍拍肩膀，动作大一点方便她学", notes: [["C4",1],["E4",1],["G4",1],["G4",1],["A4",1],["G4",1],["E4",2]] },
      { text: "蹲下来，摸膝盖", action: "🦵 带着宝宝屈膝蹲下拍拍膝盖，锻炼下肢控制力", notes: [["F4",1],["F4",1],["E4",1],["E4",1],["D4",1],["D4",1],["C4",2]] },
      { text: "小肚子，转个圈", action: "🌀 轻轻拍拍小肚子，拉着她的小手原地转半个圈", notes: [["G4",1],["G4",1],["E4",1],["C4",1],["D4",1],["E4",1],["G4",2]] },
      { text: "小脚丫，蹦一蹦！", action: "🦘 扶着她腋下或拉着双手一起向上轻轻蹦一下", notes: [["A4",1],["G4",1],["F4",1],["E4",1],["D4",1],["E4",1],["C4",2]] }
    ]},
    { title: "摇篮曲", sub: "睡前降噪 · 轻拍哄睡", bpm: 74, lines: [
      { text: "月儿明，风儿静", action: "🌙 声音放极轻，怀抱宝宝或轻拍后背，节奏随旋律放慢", notes: [["E4",0.5],["E4",0.5],["G4",1.5],["E4",0.5],["E4",1],["G4",2]] },
      { text: "树叶儿遮窗棂啊", action: "🍃 轻抚宝宝眉心或额头，帮面部肌肉松弛下来", notes: [["E4",0.5],["G4",0.5],["C5",1],["B4",1],["A4",1.5],["A4",0.5],["G4",2]] },
      { text: "宝宝安心睡梦香", action: "😴 保持平稳深呼吸，用自己松弛的体感感染宝宝", notes: [["D4",0.5],["E4",0.5],["F4",1],["D4",1],["D4",0.5],["E4",0.5],["F4",2]] },
      { text: "安稳睡到天亮咯", action: "✨ 旋律渐缓，可叠加「子宫暖流」白噪音进入深睡", notes: [["D4",0.5],["F4",0.5],["B4",0.5],["A4",0.5],["G4",1],["B4",1],["C5",2]] }
    ]},
    { title: "找朋友", sub: "社交礼仪 · 握手抱抱", bpm: 112, lines: [
      { text: "找呀找呀找朋友", action: "🔍 手搭凉棚做四处张望寻找的样子，绕着宝宝走一圈", notes: [["G4",0.5],["A4",0.5],["G4",0.5],["E4",0.5],["G4",0.5],["A4",0.5],["G4",1]] },
      { text: "找到一个好朋友", action: "🤩 突然停在宝宝面前惊喜地指着她微笑", notes: [["G4",0.5],["A4",0.5],["G4",0.5],["E4",0.5],["D4",0.5],["E4",0.5],["C4",1]] },
      { text: "敬个礼呀，握握手", action: "🤝 示范鞠个小躬，再伸手和她的小手轻轻摇一摇", notes: [["E4",0.5],["E4",0.5],["G4",1],["E4",0.5],["E4",0.5],["G4",1]] },
      { text: "你是我的好朋友！", action: "🤗 张开双臂给宝宝一个大大的温暖拥抱", notes: [["A4",0.5],["G4",0.5],["E4",0.5],["D4",0.5],["C4",0.5],["D4",0.5],["C4",1]] }
    ]},
    { title: "拔萝卜", sub: "拉扯力道 · 本体觉游戏", bpm: 110, lines: [
      { text: "拔萝卜，拔萝卜", action: "🥕 爸爸坐地上当大萝卜，让宝宝拉着你的手往后拔", notes: [["E4",0.5],["G4",0.5],["E4",1],["E4",0.5],["G4",0.5],["E4",1]] },
      { text: "嘿哟嘿哟拔萝卜", action: "💪 稍微给一点点安全阻力，喊着号子前后晃动", notes: [["G4",0.5],["A4",0.5],["G4",0.5],["E4",0.5],["D4",0.5],["E4",0.5],["C4",1]] },
      { text: "嘿哟嘿哟拔不动", action: "😅 故意歪着脑袋装作纹丝不动，激发她再使点劲", notes: [["G4",0.5],["A4",0.5],["G4",0.5],["E4",0.5],["D4",0.5],["D4",0.5],["G4",1]] },
      { text: "哇——拔出来啦！", action: "🎉 突然顺着她的力道轻轻一倒，夸张大喊拔出来咯", notes: [["C5",1],["A4",0.5],["G4",0.5],["E4",0.5],["D4",0.5],["C4",2]] }
    ]},
    { title: "数鸭子", sub: "手指数数 · 语言节奏", bpm: 112, lines: [
      { text: "门前大桥下，游过一群鸭", action: "🦆 双手在身前做小鸭子游泳划水的动作", notes: [["G4",0.5],["E4",0.5],["G4",0.5],["A4",0.5],["G4",1],["E4",0.5],["D4",0.5],["C4",1]] },
      { text: "快来快来数一数，二四六七八", action: "🖐️ 伸出手指一根根慢慢点给宝宝看，鼓励她跟读数字", notes: [["C4",0.5],["D4",0.5],["E4",0.5],["G4",0.5],["E4",1],["D4",0.5],["E4",0.5],["G4",1]] },
      { text: "嘎嘎嘎嘎，真呀真多呀", action: "🐤 双手一开一合模仿鸭子扁嘴巴“嘎嘎叫”", notes: [["A4",0.5],["G4",0.5],["E4",0.5],["G4",0.5],["A4",0.5],["G4",0.5],["E4",1]] },
      { text: "数不清到底多少鸭", action: "😄 挠挠头笑着摇摇头，和宝宝一起拍手收尾", notes: [["D4",0.5],["E4",0.5],["D4",0.5],["C4",0.5],["D4",0.5],["E4",0.5],["C4",1]] }
    ]}
  ];

  let curSongIdx = 0, songSpeed = 1, songTone = "musicbox", songPlaying = false, songTimers = [];

  function playNote(freq, durSec, tone) {
    if (!freq || !audioCtx) return;
    if (audioCtx.state !== "running") {
      try { audioCtx.resume(); } catch (e) {}
    }
    const now = audioCtx.currentTime + 0.01;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    if (tone === "musicbox") {
      osc.type = "sine";
      // 加一点高八度泛音，手机小扬声器听起来更清脆响亮
      const osc2 = audioCtx.createOscillator();
      const g2 = audioCtx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(freq * 2, now);
      g2.gain.setValueAtTime(0.001, now);
      g2.gain.linearRampToValueAtTime(0.18, now + 0.012);
      g2.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.22, durSec * 0.9));
      osc2.connect(g2); g2.connect(audioCtx.destination);
      osc2.start(now); osc2.stop(now + durSec + 0.08);

      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.52, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.28, durSec * 1.15));
    } else if (tone === "marimba") {
      osc.type = "triangle";
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.58, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, now + Math.min(0.48, durSec * 0.95));
    } else {
      osc.type = "triangle";
      const filt = audioCtx.createBiquadFilter();
      filt.type = "lowpass"; filt.frequency.value = 1800;
      osc.connect(filt); filt.connect(g); g.connect(audioCtx.destination);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.55, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + durSec * 1.1);
      osc.frequency.setValueAtTime(freq, now);
      osc.start(now); osc.stop(now + durSec * 1.15);
      return;
    }
    osc.frequency.setValueAtTime(freq, now);
    osc.connect(g); g.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + durSec * 1.2 + 0.06);
  }

  function renderSongList() {
    const box = document.getElementById("songListBox");
    if (!box) return;
    box.innerHTML = SONGS.map((s, idx) => {
      const act = idx === curSongIdx;
      return `
        <div class="song-pick-row flex items-center justify-between p-3 rounded-xl cursor-pointer transition" data-sidx="${idx}" style="background-color:${act ? "#F1ECFF" : "#FAF8F3"}; border:1.5px solid ${act ? "#9C8CE8" : "#EAE5D9"};">
          <div>
            <div class="text-xs font-bold" style="color:#2E322F;">${idx + 1}. ${s.title}</div>
            <div class="text-xs" style="color:#8A8F8B;">${s.sub}</div>
          </div>
          <span class="text-xs font-bold" style="color:#6348B5;">${act && songPlaying ? "播放中 ♫" : "点播 ▶"}</span>
        </div>
      `;
    }).join("");
    box.querySelectorAll(".song-pick-row").forEach(el => {
      el.addEventListener("click", () => {
        selectSong(Number(el.dataset.sidx));
        playSong();
      });
    });
  }

  function selectSong(idx) {
    stopSong();
    curSongIdx = idx;
    const s = SONGS[curSongIdx];
    const tEl = document.getElementById("curSongTitle");
    if (!tEl) return;
    tEl.textContent = s.title;
    document.getElementById("curSongSub").textContent = s.sub;
    document.getElementById("curActionHint").textContent = s.lines[0].action;
    document.getElementById("lyricsBox").innerHTML = s.lines.map((l, i) =>
      `<div class="lyric-line text-xs px-2.5 py-1.5 rounded-lg transition" id="lyric-${i}" style="color:${i === 0 ? "#2F7D4E" : "#8A8F8B"}; background-color:${i === 0 ? "#EAF5EE" : "transparent"}; font-weight:${i === 0 ? "700" : "400"};">${l.text}</div>`
    ).join("");
    renderSongList();
  }

  function stopSong() {
    songPlaying = false;
    songTimers.forEach(clearTimeout);
    songTimers = [];
    const btn = document.getElementById("songPlayBtn");
    if (btn) btn.textContent = "▶ 播放";
    renderSongList();
    updateMiniPlayer();
  }

  function scheduleSongSequence() {
    if (!songPlaying) return;
    const s = SONGS[curSongIdx];
    const beatMs = (60000 / s.bpm) / songSpeed;
    let offset = 0;
    s.lines.forEach((line, lIdx) => {
      const tLine = setTimeout(() => {
        if (!songPlaying) return;
        document.getElementById("curActionHint").textContent = line.action;
        document.querySelectorAll(".lyric-line").forEach((el, i) => {
          el.style.color = i === lIdx ? "#2F7D4E" : "#8A8F8B";
          el.style.backgroundColor = i === lIdx ? "#EAF5EE" : "transparent";
          el.style.fontWeight = i === lIdx ? "700" : "400";
        });
      }, offset);
      songTimers.push(tLine);
      line.notes.forEach(([note, beats]) => {
        const durMs = beats * beatMs;
        const tNote = setTimeout(() => {
          if (!songPlaying) return;
          playNote(NOTE_FREQ[note] || 0, durMs / 1000, songTone);
        }, offset);
        songTimers.push(tNote);
        offset += durMs;
      });
      offset += beatMs * 0.45;
    });
    const tEnd = setTimeout(() => { if (songPlaying) scheduleSongSequence(); }, offset + 600);
    songTimers.push(tEnd);
  }

  function playSong() {
    const ctx = ensureAudioCtx();
    stopSong();
    songPlaying = true;
    const btn = document.getElementById("songPlayBtn");
    if (btn) btn.textContent = "■ 停止";
    renderSongList();
    updateMiniPlayer();
    if (ctx && ctx.state !== "running" && typeof ctx.resume === "function") {
      ctx.resume().then(() => scheduleSongSequence()).catch(() => scheduleSongSequence());
    } else {
      scheduleSongSequence();
    }
  }

  function setAudioSubTab(tab) {
    const sBtn = document.getElementById("audioSubSongs");
    const nBtn = document.getElementById("audioSubNoise");
    const sPanel = document.getElementById("panel-songs");
    const nPanel = document.getElementById("panel-noise");
    if (!sBtn || !nBtn) return;
    sBtn.dataset.active = tab === "songs" ? "true" : "false";
    nBtn.dataset.active = tab === "noise" ? "true" : "false";
    if (tab === "songs") { sPanel.classList.remove("hidden"); nPanel.classList.add("hidden"); }
    else { sPanel.classList.add("hidden"); nPanel.classList.remove("hidden"); }
  }

  function updateMiniPlayer() {
    const noiseKeys = Object.keys(activeNoises);
    const bar = document.getElementById("miniPlayerBar");
    if (!bar) return;
    if (!songPlaying && !noiseKeys.length) {
      bar.classList.add("hidden");
      return;
    }
    const parts = [];
    if (songPlaying) parts.push(`🎵 ${SONGS[curSongIdx].title}`);
    if (noiseKeys.length) {
      const names = noiseKeys.map(k => NOISES.find(n => n.id === k)?.name).filter(Boolean);
      parts.push(`🌙 ${names.join("+")}`);
    }
    document.getElementById("miniTitle").textContent = parts.join(" | ");
    bar.classList.remove("hidden");
  }

  // ===== 7. 成长走7合1 + 我的博物馆 + 0-3岁发育地图 =====
  const SEVEN_COLORS = [
    { name: "赤", hex: "#F07C72" }, { name: "橙", hex: "#F49D52" }, { name: "黄", hex: "#ECC442" },
    { name: "绿", hex: "#4BB375" }, { name: "青", hex: "#4BB5A8" }, { name: "蓝", hex: "#5AA8DF" }, { name: "紫", hex: "#937EE6" }
  ];

  function renderGrowthSection() {
    const row = document.getElementById("sevenRow");
    if (!row) return;
    row.innerHTML = SEVEN_COLORS.map((c, idx) => {
      const lit = !!pState.sevenLit[idx];
      return `
        <button type="button" class="seven-dot flex flex-col items-center justify-center py-2.5 rounded-2xl text-xs font-bold text-white cursor-pointer transition" data-cidx="${idx}" style="background-color:${c.hex}; opacity:${lit ? "1" : "0.35"}; transform:${lit ? "translateY(-2px)" : "none"};">
          <span>${c.name}</span>
          <span style="font-size:10px; opacity:0.9;">D${idx + 1}</span>
        </button>
      `;
    }).join("");
    row.querySelectorAll(".seven-dot").forEach(dot => {
      dot.addEventListener("click", () => {
        const i = Number(dot.dataset.cidx);
        pState.sevenLit[i] = !pState.sevenLit[i];
        if (pState.sevenLit.every(Boolean)) toast("✨ 七彩合一成白光！完成一次「走7」循环！");
        savePlayState();
        renderGrowthSection();
      });
    });

    const litCount = pState.sevenLit.filter(Boolean).length;
    const peak = document.getElementById("whitePeakBox");
    if (litCount === 7) {
      peak.style.background = "linear-gradient(135deg,#FFFDF7,#FFF5DC)";
      peak.style.borderColor = "#E6B85C";
      peak.style.color = "#8A5E14";
      peak.textContent = "✨ 七彩已合一 · 基因白峰亮起！点击下方开启新一轮沉淀基因";
    } else {
      peak.style.background = "#FAF8F3";
      peak.style.borderColor = "#E6E1D5";
      peak.style.color = "#5C615D";
      peak.textContent = `已点亮 ${litCount} / 7 颗能量颗粒 · 点击上方色块打卡今日陪玩`;
    }
    document.getElementById("geneCount").textContent = pState.geneCount;

    const logList = document.getElementById("museumLogList");
    if (!pState.logs.length) {
      logList.innerHTML = `<div class="text-xs text-center py-3" style="color:#8A8F8B;">暂无记录，陪完宝宝顺手记下一句最放松的微触动吧</div>`;
    } else {
      logList.innerHTML = pState.logs.slice(0, 12).map(l => `
        <div class="p-3 soft-tile text-xs space-y-0.5">
          <div style="color:#8A8F8B;">${l.date}</div>
          <div style="color:#2E322F;"><strong>事：</strong>${l.ev}</div>
          <div style="color:#2F7D4E;"><strong>感：</strong>${l.feel}</div>
        </div>
      `).join("");
    }

    const m = getBabyMonths();
    const mapBox = document.getElementById("devMapList");
    if (mapBox) {
      mapBox.innerHTML = DEV_STAGES.map(s => {
        const cur = m >= s.min && m <= s.max;
        return `
          <div class="p-3 rounded-xl text-xs space-y-0.5" style="background-color:${cur ? "#EAF5EE" : "#FAF8F3"}; border:1px solid ${cur ? "#3B8E5B" : "#EAE5D9"};">
            <div class="font-bold" style="color:${cur ? "#2F7D4E" : "#2E322F"};">${cur ? "📍 当前阶段 · " : ""}${s.name}</div>
            <div style="color:#5C615D;">大运动：${s.gross}</div>
            <div style="color:#5C615D;">精细动作：${s.fine}</div>
            <div style="color:#6348B5;">心理开关：${s.psych}</div>
          </div>
        `;
      }).join("");
    }
  }

  // ===== 8. 初始化事件绑定 =====
  function initPlayAudioModule() {
    const wakeSel = document.getElementById("playWakeSelect");
    const napSel = document.getElementById("playNapSelect");
    if (wakeSel) {
      wakeSel.addEventListener("change", (e) => {
        pState.wakeTime = e.target.value;
        savePlayState();
        renderPlayTimeline();
        toast(`已按 ${pState.wakeTime} 起床重算全天节奏`);
      });
    }
    if (napSel) {
      napSel.addEventListener("change", (e) => {
        pState.napMode = Number(e.target.value);
        savePlayState();
        renderPlayTimeline();
        toast(`已切换为 ${pState.napMode} 觉模式`);
      });
    }

    const regenBtn = document.getElementById("regenPlayAllBtn");
    if (regenBtn) {
      regenBtn.addEventListener("click", () => {
        ["s1", "s2", "s3", "s4"].forEach(k => delete pState.customSlots[k]);
        buildPlaySchedule().filter(i => i.type === "play").forEach(s => pickPlay(s.key, s.cat, true));
        pState.doneSlots = {};
        savePlayState();
        renderPlayTimeline();
        toast("已重新编织今日全套玩法！");
      });
    }

    const jumpDadBtn = document.getElementById("jumpDadBtn");
    if (jumpDadBtn) {
      jumpDadBtn.addEventListener("click", () => {
        const el = document.getElementById("play-slot-s4");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    const weaveBtn = document.getElementById("weaveNowBtn");
    if (weaveBtn) weaveBtn.addEventListener("click", weaveCustomPlay);

    const sTab = document.getElementById("audioSubSongs");
    const nTab = document.getElementById("audioSubNoise");
    if (sTab) sTab.addEventListener("click", () => setAudioSubTab("songs"));
    if (nTab) nTab.addEventListener("click", () => setAudioSubTab("noise"));

    const songPlayBtn = document.getElementById("songPlayBtn");
    if (songPlayBtn) songPlayBtn.addEventListener("click", () => { if (songPlaying) stopSong(); else playSong(); });

    document.querySelectorAll(".speed-btn").forEach(b => {
      b.addEventListener("click", () => {
        songSpeed = Number(b.dataset.speed);
        document.querySelectorAll(".speed-btn").forEach(x => { x.style.backgroundColor = "#FFFFFF"; x.style.color = "#5C615D"; });
        b.style.backgroundColor = "#8974C9"; b.style.color = "#FFFFFF";
        if (songPlaying) playSong();
      });
    });

    document.querySelectorAll(".tone-btn").forEach(b => {
      b.addEventListener("click", () => {
        songTone = b.dataset.tone;
        document.querySelectorAll(".tone-btn").forEach(x => { x.style.backgroundColor = "#FFFFFF"; x.style.color = "#5C615D"; });
        b.style.backgroundColor = "#8974C9"; b.style.color = "#FFFFFF";
        if (songPlaying) playSong();
      });
    });

    const stopAllBtn = document.getElementById("stopAllNoiseBtn");
    if (stopAllBtn) stopAllBtn.addEventListener("click", stopAllNoises);

    document.querySelectorAll(".noise-timer-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        clearNoiseTimer();
        const mins = Number(btn.dataset.min);
        btn.style.backgroundColor = "#8974C9"; btn.style.color = "#FFFFFF";
        if (mins === 0) return;
        noiseEndAt = Date.now() + mins * 60000;
        noiseTimerId = setInterval(() => {
          const left = Math.max(0, Math.ceil((noiseEndAt - Date.now()) / 1000));
          const mm = Math.floor(left / 60), ss = left % 60;
          const el = document.getElementById("timerRemain");
          if (el) el.textContent = `(${mm}:${String(ss).padStart(2, "0")})`;
          if (left <= 0) { stopAllNoises(); toast("助眠白噪音已定时轻柔停止"); }
        }, 1000);
        toast(`已设置 ${mins} 分钟后自动渐弱停止`);
      });
    });

    const miniGo = document.getElementById("miniGoAudioBtn");
    const miniStop = document.getElementById("miniStopAudioBtn");
    if (miniGo) miniGo.addEventListener("click", () => { if (window.SubaoApp) window.SubaoApp.switchMainSection("audio"); });
    if (miniStop) miniStop.addEventListener("click", () => { stopSong(); stopAllNoises(); });

    const resetSeven = document.getElementById("resetSevenBtn");
    if (resetSeven) {
      resetSeven.addEventListener("click", () => {
        if (pState.sevenLit.every(Boolean)) {
          pState.geneCount += 1;
          toast(`恭喜！已沉淀第 ${pState.geneCount} 次基因循环`);
        }
        pState.sevenLit = [false, false, false, false, false, false, false];
        savePlayState();
        renderGrowthSection();
      });
    }

    const saveLogBtn = document.getElementById("saveMuseumLogBtn");
    if (saveLogBtn) {
      saveLogBtn.addEventListener("click", () => {
        const ev = document.getElementById("museumEventInput").value.trim();
        const feel = document.getElementById("museumFeelInput").value.trim();
        if (!ev && !feel) { toast("先写下一件小事或一句感受吧"); return; }
        const now = new Date();
        const ds = `${now.getMonth() + 1}月${now.getDate()}日 ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        pState.logs.unshift({ date: ds, ev: ev || "今日日常陪玩", feel: feel || "心里慢慢松弛了下来" });
        document.getElementById("museumEventInput").value = "";
        document.getElementById("museumFeelInput").value = "";
        savePlayState();
        renderGrowthSection();
        toast("已沉淀进「我的博物馆」");
      });
    }

    renderPlayTimeline();
    renderWeaverChips();
    renderNoiseGrid();
    selectSong(0);
    renderGrowthSection();
  }

  window.SubaoPlayAudio = {
    init: initPlayAudioModule,
    refreshByAge: function () {
      renderPlayTimeline();
      renderGrowthSection();
    }
  };
})();
