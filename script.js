// 全域變數
let curFilter = { e: null, w: null };
let curGuideCat = 'weekly';
let curGuideSub = 'all';

// --- [內建] 聖遺物 ID 對照表 ---
const LOCAL_SET_MAP = {
    "15041": "穹境示現之夜",
    "15035": "諧律異想斷章",
    "15034": "迴聲之林夜話",
    "15025": "深林的記憶",
    "15014": "悠古的磐岩",     
    "15026": "飾金之夢",       
    "15024": "樂園遺落之花",   

    "15038": "黑曜秘典", "15040": "黑曜秘典",
    "15037": "燼城勇者繪卷", "15039": "燼城勇者繪卷",
    "15033": "諧律異想斷章", 
    "15029": "昔時之歌", "15030": "迴聲之林夜話",
    "15031": "逐影獵人", "15032": "黃金劇團",

    "15028": "飾金之夢", "15027": "深林的記憶",
    "15023": "沙上樓閣史話", 
    "15021": "辰砂往生錄", "15022": "來歆餘響",

    "15020": "絕緣之旗印", "15019": "追憶之注連",
    "15017": "華館夢醒形骸記", "15018": "海染硨磲",

    "15009": "翠綠之影", "15001": "角鬥士的終幕禮", "15008": "熾烈的炎之魔女", "15010": "如雷的盛怒", 
    "15004": "昔日宗室之儀", "15002": "流浪大地的樂團", "15003": "染血的騎士道", "15005": "被憐愛的少女", 
    "15006": "悠古的磐岩", "15007": "逆飛的流星", "15011": "平雷之器", "15012": "渡火者的醒悟", 
    "15013": "冰風迷途的勇士", 
    "15015": "千岩牢固", "15016": "蒼白之火",
    
    "10001": "教官", "10002": "流放者", "10003": "學士", "10004": "戰狂"
};

// --- [內建] 套裝說明庫 ---
const LOCAL_SET_DESC = {
    "穹境示現之夜": { 2: "元素精通提高80點。", 4: "觸發月曜反應時，裝備者持續4秒獲得「月輝明光」，提升暴擊率及月曜反應傷害。" },
    "諧律異想斷章": { 2: "攻擊力提高18%。", 4: "生命之契變動時，傷害提升18%，持續6秒，至多3層。" },
    "黑曜秘典": { 2: "夜魂加持狀態下傷害提15%。", 4: "消耗夜魂值後暴擊率提40%。" },
    "燼城勇者繪卷": { 2: "觸發夜魂迸發回能6點。", 4: "觸發反應全隊相關元素傷提12~40%。" },
    "未竟的遐思": { 2: "攻擊力提18%。", 4: "脫戰3秒後傷害提50%，戰鬥中依燃燒狀態遞減。" },
    "昔時之歌": { 2: "治療加成提15%。", 4: "記錄治療量，6秒後依治療量8%提升場上傷害。" },
    "迴聲之林夜話": { 2: "攻擊力提18%。", 4: "戰技後岩傷提20%，結晶盾下效果提升150%。" },
    "逐影獵人": { 2: "普攻重擊傷害提15%。", 4: "血量變動暴擊率提12%~36%。" },
    "黃金劇團": { 2: "戰技傷害提20%。", 4: "戰技傷害提25%，後台時再提25%。" },
    "水仙之夢": { 2: "水傷加成15%。", 4: "攻擊疊層提升攻擊力與水傷。" },
    "花海甘露之光": { 2: "生命值提20%。", 4: "戰技爆發傷提10%，受傷後效果提升80%。" },
    "深林的記憶": { 2: "獲得15%草元素傷害加成。", 4: "戰技爆發命中降草抗30%。" },
    "飾金之夢": { 2: "精通提80。", 4: "觸發反應依隊伍屬性提攻擊或精通。" },
    "沙上樓閣史話": { 2: "風傷加成15%。", 4: "重擊後普攻速度提10%，傷害提40%。" },
    "樂園遺落之花": { 2: "精通提80。", 4: "種子反應傷害提40%~80%。" },
    "辰砂往生錄": { 2: "攻擊力提18%。", 4: "開大後扣血提升攻擊力。" },
    "來歆餘響": { 2: "攻擊力提18%。", 4: "普攻機率提升傷害。" },
    "絕緣之旗印": { 2: "充能效率提20%。", 4: "依充能提升大招傷害，至多75%。" },
    "追憶之注連": { 2: "攻擊力提18%。", 4: "戰技扣能提升普攻重擊傷害50%。" },
    "華館夢醒形骸記": { 2: "防禦力提30%。", 4: "後台或岩傷疊層提防禦與岩傷。" },
    "海染硨磲": { 2: "治療加成提15%。", 4: "記錄治療量後爆炸造成傷害。" },
    "蒼白之火": { 2: "物傷加成25%。", 4: "戰技命中提攻擊，疊滿翻倍2件套。" },
    "千岩牢固": { 2: "生命值提20%。", 4: "戰技命中全隊提攻20%護盾30%。" },
    "翠綠之影": { 2: "風傷加成15%。", 4: "擴散傷提60%，降對應抗性40%。" },
    "如雷的盛怒": { 2: "雷傷加成15%。", 4: "雷反應傷提40%，減戰技CD。" },
    "熾烈的炎之魔女": { 2: "火傷加成15%。", 4: "火反應傷提40%，戰技疊加係數。" },
    "冰風迷途的勇士": { 2: "冰傷加成15%。", 4: "攻擊冰附著暴擊提20%，凍結再提20%。" },
    "沈淪之心": { 2: "水傷加成15%。", 4: "戰技後普攻重擊傷提30%。" },
    "悠古的磐岩": { 2: "獲得15%岩元素傷害加成。", 4: "獲得結晶反應形成的晶片時，隊伍中所有角色獲得35%對應元素傷害加成，持續10秒。" },
    "逆飛的流星": { 2: "護盾強效提35%。", 4: "有盾時普攻重擊傷提40%。" },
    "被憐愛的少女": { 2: "治療效果提15%。", 4: "開招後全隊受治療提20%。" },
    "角鬥士的終幕禮": { 2: "攻擊力提18%。", 4: "近戰角色普攻傷提35%。" },
    "流浪大地的樂團": { 2: "精通提80。", 4: "法器弓箭重擊傷提35%。" },
    "昔日宗室之儀": { 2: "大招傷害提20%。", 4: "開大後全隊攻擊提20%。" },
    "染血的騎士道": { 2: "物傷加成25%。", 4: "擊殺後重擊傷提50%不耗體。" },
    "教官": { 2: "精通提80。", 4: "觸發反應全隊精通提120。" },
    "戰狂": { 2: "暴擊率提12%。", 4: "血量低於70%暴擊再提24%。" }
};

function navToPage(pageId, btn) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + pageId).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    if(btn) btn.classList.add('active');
    if(pageId === 'guide') initGuideNav();
    if(pageId === 'lib') renderLib();
}

async function fetchUID() {
    const uid = document.getElementById('uid-input').value;
    const grid = document.getElementById('team-grid');
    const status = document.getElementById('status');
    const errBox = document.getElementById('error-box');
    
    if(!uid) { alert("請輸入 UID"); return; }
    grid.innerHTML = ''; status.innerText = "連線中..."; errBox.style.display = 'none';

    try {
        const res = await fetch(`https://corsproxy.io/?${encodeURIComponent(`https://enka.network/api/uid/${uid}?t=${Date.now()}`)}`);
        if(!res.ok) throw new Error("查詢失敗 (HTTP " + res.status + ")");
        const data = await res.json();
        if(!data.avatarInfoList) throw new Error("該 UID 未公開角色展櫃");
        
        status.innerText = "查詢成功！";
        
        data.avatarInfoList.forEach(av => {
            const db = CHAR_DB.find(c => c.id == av.avatarId);
            const name = db ? db.n : `未知(${av.avatarId})`;
            let img = "";
            if (db) {
                if (db.i.includes("images/") || db.i.startsWith("http")) img = db.i;
                else img = `https://enka.network/ui/UI_AvatarIcon_${db.i}.png`;
            }
            const div = document.createElement('div');
            div.className = 'card';
            div.innerHTML = `
                <img src="${img}" class="card-img" onerror="this.src='https://enka.network/ui/UI_AvatarIcon_Side_Paimon.png'">
                <div class="card-name">${name}</div>
                <div style="font-size:0.85rem;color:#888;margin-top:2px;">Lv.${av.propMap['4001'].val}</div>
            `;
            div.onclick = () => openModal(name, img, av, true); 
            grid.appendChild(div);
        });
    } catch(e) {
        status.innerText = ""; errBox.style.display = 'block'; errBox.innerText = "錯誤: " + e.message;
    }
}

function renderLib() {
    const txt = document.getElementById('search-lib').value;
    const grid = document.getElementById('lib-grid');
    grid.innerHTML = '';
    CHAR_DB.filter(c => {
        let ok = c.n.includes(txt);
        if(curFilter.e && c.e !== curFilter.e) ok = false;
        if(curFilter.w && c.w !== curFilter.w) ok = false;
        return ok;
    }).forEach(c => {
        let imgUrl = (c.i.includes("images/") || c.i.startsWith("http")) ? c.i : `https://enka.network/ui/UI_AvatarIcon_${c.i}.png`;
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `<img src="${imgUrl}" class="card-img" loading="lazy" onerror="this.src='https://enka.network/ui/UI_AvatarIcon_Side_Paimon.png'"><div class="card-name">${c.n}</div>`;
        div.onclick = () => openModal(c.n, imgUrl, null, false);
        grid.appendChild(div);
    });
}
function toggleF(btn, type, val) {
    const group = btn.parentElement;
    if(btn.classList.contains('active')) { btn.classList.remove('active'); curFilter[type] = null; } 
    else { group.querySelectorAll('.f-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); curFilter[type] = val; }
    renderLib();
}

const GUIDE_BASE_URL = "https://enka.network/ui/";
function initGuideNav() { const nav = document.getElementById('guide-nav'); if(nav.innerHTML.trim() !== '') return; GUIDE_CATS.forEach((c, i) => { nav.innerHTML += `<div class="f-btn ${i===0?'active':''}" onclick="switchGuideCat('${c.id}', this)">${c.name}</div>`; }); const subNav = document.getElementById('guide-sub-nav'); LOCAL_SUBS.forEach(s => { subNav.innerHTML += `<div class="f-btn" onclick="switchGuideSub('${s.id}', this)">${s.name}</div>`; }); renderGuide(); }
function switchGuideCat(cat, btn) { document.querySelectorAll('#guide-nav .f-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); curGuideCat = cat; curGuideSub = 'all'; const subNav = document.getElementById('guide-sub-nav'); if(cat === 'local') { subNav.style.display = 'flex'; document.querySelectorAll('#guide-sub-nav .f-btn').forEach(b => b.classList.remove('active')); } else { subNav.style.display = 'none'; } renderGuide(); }
function switchGuideSub(sub, btn) { document.querySelectorAll('#guide-sub-nav .f-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); curGuideSub = sub; renderGuide(); }

function renderGuide() {
    const grid = document.getElementById('guide-grid');
    grid.innerHTML = '';
    let list = GUIDE_DB.filter(g => g.cat === curGuideCat);
    if(curGuideCat === 'local' && curGuideSub !== 'all') {
        list = list.filter(g => g.sub === curGuideSub);
    }
    list.forEach(g => {
        const div = document.createElement('div');
        div.className = 'guide-card';
        div.innerHTML = `<div class="guide-txt" style="font-size:1.1rem; font-weight:bold; padding: 15px 0;">${g.t}</div>`;
        div.onclick = () => openModal(g.t, "", null, false, g.q);
        grid.appendChild(div);
    });
}

function openModal(name, img, data, isReal, guideQuery) {
    const modal = document.getElementById('modal');
    document.getElementById('m-name').innerText = name;
    
    const mImg = document.getElementById('m-img');
    if (img && img !== "") {
        mImg.src = img;
        mImg.style.display = 'block';
    } else {
        mImg.style.display = 'none';
    }
    
    const oldStats = document.getElementById('m-stats-box'); if(oldStats) oldStats.remove();
    const oldSet = document.getElementById('m-set-box'); if(oldSet) oldSet.remove();
    
    const q = guideQuery || `原神 ${name} 攻略`;
    const qEncoded = encodeURIComponent(q);
    document.getElementById('m-links').innerHTML = `
        <a class="link-btn" href="https://www.youtube.com/results?search_query=${qEncoded}" target="_blank">📺 YouTube 攻略</a>
        <a class="link-btn" href="https://search.bilibili.com/all?keyword=${qEncoded}" target="_blank">📺 Bilibili 攻略</a>
        <a class="link-btn" href="https://www.google.com/search?q=${qEncoded}" target="_blank">🔍 Google 搜尋</a>`;

    if (isReal && data) {
        document.getElementById('m-equip').style.display = 'block';
        document.getElementById('m-score-box').style.display = 'block';
        document.getElementById('m-info').innerText = "Lv." + data.propMap['4001'].val;
        
        const statsHtml = renderStats(data.fightPropMap);
        const statsDiv = document.createElement('div');
        statsDiv.id = 'm-stats-box';
        statsDiv.innerHTML = statsHtml;
        document.getElementById('m-info').insertAdjacentElement('afterend', statsDiv);

        renderEquip(name, data);
    } else {
        document.getElementById('m-equip').style.display = 'none';
        document.getElementById('m-score-box').style.display = 'none';
        document.getElementById('m-info').innerText = guideQuery ? "攻略資料" : "角色圖鑑";
    }
    modal.style.display = 'flex';
}

function renderStats(fp) {
    if(!fp) return "";
    const map = [{ k: 2000, n: "生命值", isP: false }, { k: 2001, n: "攻擊力", isP: false }, { k: 2002, n: "防禦力", isP: false }, { k: 28, n: "元素精通", isP: false }, { k: 20, n: "暴擊率", isP: true }, { k: 22, n: "暴擊傷害", isP: true }, { k: 23, n: "元素充能", isP: true }];
    const eleMap = { 30:"物理", 40:"火", 41:"雷", 42:"水", 43:"草", 44:"風", 45:"岩", 46:"冰" };
    let maxEle = { k:0, v:0, n:"" };
    for(let k in eleMap) { if(fp[k] > maxEle.v) maxEle = { k:k, v:fp[k], n:eleMap[k] }; }
    if(maxEle.v > 0) map.push({ k: maxEle.k, n: maxEle.n + "傷加成", isP: true });

    let html = '<div class="stats-box">';
    map.forEach(s => {
        let val = fp[s.k] || 0;
        let showVal = s.isP ? (val * 100).toFixed(1) + "%" : Math.round(val).toLocaleString();
        html += `<div class="stat-row"><span class="stat-label">${s.n}</span><span class="stat-val">${showVal}</span></div>`;
    });
    html += '</div>';
    return html;
}

// --- 渲染裝備 (傳遞主詞條 + 係數0.25) ---
function renderEquip(name, data) {
    const div = document.getElementById('m-equip-list');
    div.innerHTML = '';
    
    // 1. 統計套裝
    const setCount = {};
    if(data.equipList) {
        data.equipList.forEach(eq => {
            if(eq.flat.itemType === "ITEM_RELIQUARY") {
                let sName = null;
                const match = eq.flat.icon.match(/(1\d{4})/); 
                if (match) {
                    const setId = match[1];
                    sName = LOCAL_SET_MAP[setId] || `未知套裝 (${setId})`;
                }
                if(sName) setCount[sName] = (setCount[sName] || 0) + 1;
            }
        });
    }

    // 2. 顯示套裝
    let setHtml = "";
    for(let sName in setCount) {
        let count = setCount[sName];
        let descHtml = "";
        let setInfo = LOCAL_SET_DESC[sName];

        if(count >= 2) {
            let desc = (setInfo && setInfo[2]) ? setInfo[2] : "效果已啟動";
            descHtml += `<div class="set-desc"><span class="set-active">✓ (2)</span> ${desc}</div>`;
        }
        if(count >= 4) {
            let desc = (setInfo && setInfo[4]) ? setInfo[4] : "效果已啟動";
            descHtml += `<div class="set-desc"><span class="set-active">✓ (4)</span> ${desc}</div>`;
        }

        if(descHtml !== "") {
            setHtml += `<div class="set-bonus-box"><div class="set-title">✨ ${sName}</div>${descHtml}</div>`;
        }
    }
    if(setHtml) {
        const setDiv = document.createElement('div');
        setDiv.id = 'm-set-box';
        setDiv.innerHTML = setHtml;
        div.appendChild(setDiv);
    }

    // 3. 渲染列表
    let totalScore = 0;
    
    if (data.equipList) {
        data.equipList.forEach(eq => {
            const flat = eq.flat;
            const icon = `https://enka.network/ui/${flat.icon}.png`;
            let desc = "", subHtml = "";
            let mainStatHtml = "";
            
            if (flat.itemType === "ITEM_WEAPON") {
                desc = `武器 Lv.${eq.weapon.level}`;
                const aff = eq.weapon.affixMap ? Object.values(eq.weapon.affixMap)[0] + 1 : 1;
                subHtml = `<span class="stat-tag stat-hot">精煉 ${aff} 階</span>`;
            } else {
                let currentItemSubstats = []; 
                let currentMainStat = null; // 準備傳送主詞條

                const weights = (typeof CHAR_WEIGHTS !== 'undefined') ? 
                                (CHAR_WEIGHTS[name] || CHAR_WEIGHTS["default"]) : {};

                // --- 1. 處理主詞條 ---
                if (flat.reliquaryMainstat) {
                    const m = flat.reliquaryMainstat;
                    let mName = "主詞條";
                    let mVal = m.statValue;
                    let mIsP = false;

                    // 映射主詞條名稱
                    if (m.mainPropId === "FIGHT_PROP_HP") mName = "生命值";
                    else if (m.mainPropId === "FIGHT_PROP_ATTACK") mName = "攻擊力";
                    else if (m.mainPropId === "FIGHT_PROP_DEFENSE") mName = "防禦力";
                    else if (m.mainPropId === "FIGHT_PROP_ELEMENT_MASTERY") mName = "元素精通";
                    else {
                        mIsP = true;
                        if (m.mainPropId.includes("HP")) mName = "生命值";
                        else if (m.mainPropId.includes("ATTACK")) mName = "攻擊力";
                        else if (m.mainPropId.includes("DEFENSE")) mName = "防禦力";
                        else if (m.mainPropId.includes("CHARGE")) mName = "元素充能"; // 改為標準名稱
                        else if (m.mainPropId.includes("CRITICAL_HURT")) mName = "暴擊傷害";
                        else if (m.mainPropId.includes("CRITICAL")) mName = "暴擊率";
                        else if (m.mainPropId.includes("HEAL")) mName = "治療加成";
                        else if (m.mainPropId.includes("FIRE")) mName = "火傷加成";
                        else if (m.mainPropId.includes("WATER")) mName = "水傷加成";
                        else if (m.mainPropId.includes("GRASS")) mName = "草傷加成";
                        else if (m.mainPropId.includes("ELEC")) mName = "雷傷加成";
                        else if (m.mainPropId.includes("ICE")) mName = "冰傷加成";
                        else if (m.mainPropId.includes("WIND")) mName = "風傷加成";
                        else if (m.mainPropId.includes("ROCK")) mName = "岩傷加成";
                        else if (m.mainPropId.includes("PHYSICAL")) mName = "物傷加成";
                    }

                    // 建立物件傳給 calc_score
                    currentMainStat = { name: mName, val: mVal, isP: mIsP };

                    let mShow = mIsP ? mVal + "%" : Math.round(mVal).toLocaleString();
                    mainStatHtml = `<div class="main-stat-row"><span>${mName}</span><span>${mShow}</span></div>`;
                }

                // --- 2. 處理副詞條 ---
                if (flat.reliquarySubstats) {
                    flat.reliquarySubstats.forEach(sub => {
                        let sName = "屬性";
                        if (sub.appendPropId.includes("CRITICAL_HURT")) sName = "暴擊傷害";
                        else if (sub.appendPropId.includes("CRITICAL")) sName = "暴擊率";
                        else if (sub.appendPropId.includes("ATTACK")) sName = "攻擊力";
                        else if (sub.appendPropId.includes("HP")) sName = "生命值";
                        else if (sub.appendPropId.includes("CHARGE")) sName = "元素充能";
                        else if (sub.appendPropId.includes("MASTERY")) sName = "元素精通";
                        else if (sub.appendPropId.includes("DEFENSE")) sName = "防禦力";
                        
                        let val = sub.statValue;
                        const isP = sub.appendPropId.includes("PERCENT") || sName.includes("暴") || sName.includes("充能");
                        
                        currentItemSubstats.push({ name: sName, val: val, isP: isP });

                        const showVal = isP ? val.toFixed(1) + "%" : Math.round(val);
                        
                        // 紅字邏輯
                        let w = weights[sName] || 0;
                        let isHot = false;
                        if (w > 0) {
                            if (["攻擊力", "生命值", "防禦力"].includes(sName)) {
                                if (isP) isHot = true;
                            } else {
                                isHot = true;
                            }
                        }

                        subHtml += `<span class="stat-tag ${isHot?'stat-hot':''}">${sName}+${showVal}</span>`;
                    });
                }

                // --- 3. 計算分數 (傳入主詞條) ---
                if (typeof calcArtifactScore === 'function') {
                    // ** 關鍵：傳入 currentMainStat **
                    let itemScore = calcArtifactScore(name, currentItemSubstats, currentMainStat);
                    totalScore += itemScore;
                    
                    // 單件分數顯示 (縮小 0.25)
                    let displayScore = itemScore * 0.25;
                    desc = `<span style="color:${displayScore > 12 ? '#e67e22':'#666'}">${displayScore.toFixed(1)}分</span>`;
                } else {
                    desc = "評分..."; 
                }
            }
            
            div.innerHTML += `
                <div class="equip-item">
                    <img src="${icon}" class="equip-icon">
                    <div style="flex:1;">
                        <div style="font-weight:bold;font-size:0.95rem;margin-bottom:4px;display:flex;justify-content:space-between;">
                            <span>${desc}</span>
                        </div>
                        ${mainStatHtml}
                        <div>${subHtml}</div>
                    </div>
                </div>`;
        });
    }
    
    // 顯示總分 (乘以 0.25 係數，因為主詞條分數高)
    let finalScore = totalScore * 0.25;
    document.getElementById('m-score').innerText = finalScore.toFixed(1);
    
    if (typeof getGrade === 'function') {
        document.getElementById('m-grade').innerText = `評級：${getGrade(finalScore)}`;
    }
}
function closeModal() { document.getElementById('modal').style.display='none'; }
renderLib();