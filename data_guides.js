// --- 攻略分類 ---
const GUIDE_CATS = [
    { id: "weekly", name: "🔥 週本 BOSS" },
    { id: "world", name: "🌍 世界 BOSS" },
    { id: "abyss", name: "🌀 深境螺旋" },
    { id: "local", name: "🌱 特產採集", hasSub: true },
    { id: "resource", name: "⛏️ 一般資源" }
];

const LOCAL_SUBS = [
    { id: "natlan", name: "納塔" },
    { id: "fontaine", name: "楓丹" },
    { id: "sumeru", name: "須彌" },
    { id: "inazuma", name: "稻妻" },
    { id: "liyue", name: "璃月" },
    { id: "mondstadt", name: "蒙德" }
];

// --- 資料庫 (純文字版) ---
const GUIDE_DB = [
    // ====== 1. 週本 BOSS ======
    { t: "僕人", q: "原神 僕人 週本 攻略", cat: "weekly" },
    { t: "吞星之鯨", q: "原神 吞星之鯨 打法", cat: "weekly" },
    { t: "阿佩普 (草龍)", q: "原神 草龍 週本 攻略", cat: "weekly" },
    { t: "正機之神 (散兵)", q: "原神 散兵 週本 打法", cat: "weekly" },
    { t: "雷電將軍", q: "原神 雷電將軍 週本", cat: "weekly" },
    { t: "女士", q: "原神 女士 週本 打法", cat: "weekly" },
    { t: "若陀龍王", q: "原神 若陀龍王 攻略", cat: "weekly" },
    { t: "公子", q: "原神 黃金屋 公子 打法", cat: "weekly" },
    { t: "北風狼", q: "原神 北風狼 打法", cat: "weekly" },
    { t: "風魔龍", q: "原神 風魔龍 攻略", cat: "weekly" },

    // ====== 2. 世界 BOSS ======
    { t: "金焰絨翼龍", q: "原神 金焰絨翼龍 打法", cat: "world" },
    { t: "貪食匿葉龍", q: "原神 貪食匿葉龍 打法", cat: "world" },
    { t: "水形幻人", q: "原神 水形幻人 位置 打法", cat: "world" },
    { t: "鐵甲熔火帝皇", q: "原神 鐵甲熔火帝皇 破盾", cat: "world" },
    { t: "隱山猊獸", q: "原神 隱山猊獸 打法", cat: "world" },
    { t: "冰風組曲", q: "原神 冰風組曲 攻略", cat: "world" },
    { t: "千年珍珠駿麟", q: "原神 千年珍珠駿麟 打法", cat: "world" },
    { t: "深罪浸禮者", q: "原神 深罪浸禮者 破盾", cat: "world" },
    { t: "翠翎恐蕈", q: "原神 翠翎恐蕈 打法", cat: "world" },
    { t: "雷音權現", q: "原神 雷音權現 打法", cat: "world" },

    // ====== 3. 特產採集 ======
    // 納塔
    { t: "浪沫羽鰓", q: "原神 浪沫羽鰓 採集", cat: "local", sub: "natlan" },
    { t: "苦種 (Cacahuatl)", q: "原神 苦種 採集", cat: "local", sub: "natlan" },
    { t: "燼芯花", q: "原神 燼芯花 採集", cat: "local", sub: "natlan" },
    { t: "雲岩裂葉", q: "原神 雲岩裂葉 採集", cat: "local", sub: "natlan" },
    { t: "肉龍掌", q: "原神 肉龍掌 採集", cat: "local", sub: "natlan" },

    // 楓丹
    { t: "湖光鈴蘭", q: "原神 湖光鈴蘭 採集", cat: "local", sub: "fontaine" },
    { t: "初露之源", q: "原神 初露之源 採集", cat: "local", sub: "fontaine" },
    { t: "柔燈鈴", q: "原神 柔燈鈴 採集", cat: "local", sub: "fontaine" },
    { t: "虹彩薔薇", q: "原神 虹彩薔薇 採集", cat: "local", sub: "fontaine" },
    { t: "海露花", q: "原神 海露花 採集", cat: "local", sub: "fontaine" },
    { t: "蒼晶螺", q: "原神 蒼晶螺 採集", cat: "local", sub: "fontaine" },
    { t: "幽光星星", q: "原神 幽光星星 採集", cat: "local", sub: "fontaine" },
    { t: "子探測單元", q: "原神 子探測單元 採集", cat: "local", sub: "fontaine" },

    // 須彌
    { t: "樹王聖體菇", q: "原神 樹王聖體菇 採集", cat: "local", sub: "sumeru" },
    { t: "帕蒂沙蘭", q: "原神 帕蒂沙蘭 採集", cat: "local", sub: "sumeru" },
    { t: "劫波蓮", q: "原神 劫波蓮 採集", cat: "local", sub: "sumeru" },
    { t: "月蓮", q: "原神 月蓮 採集", cat: "local", sub: "sumeru" },
    { t: "聖金蟲", q: "原神 聖金蟲 採集", cat: "local", sub: "sumeru" },
    { t: "沙脂蛹", q: "原神 沙脂蛹 採集", cat: "local", sub: "sumeru" },
    { t: "悼靈花", q: "原神 悼靈花 採集", cat: "local", sub: "sumeru" },
    { t: "赤念果", q: "原神 赤念果 採集", cat: "local", sub: "sumeru" },

    // 稻妻
    { t: "鳴草", q: "原神 鳴草 採集", cat: "local", sub: "inazuma" },
    { t: "緋櫻繡球", q: "原神 緋櫻繡球 採集", cat: "local", sub: "inazuma" },
    { t: "鬼兜蟲", q: "原神 鬼兜蟲 採集", cat: "local", sub: "inazuma" },
    { t: "天雲草實", q: "原神 天雲草實 採集", cat: "local", sub: "inazuma" },
    { t: "海靈芝", q: "原神 海靈芝 採集", cat: "local", sub: "inazuma" },
    { t: "血斛", q: "原神 血斛 採集", cat: "local", sub: "inazuma" },
    { t: "晶化骨髓", q: "原神 晶化骨髓 採集", cat: "local", sub: "inazuma" },
    { t: "幽燈蕈", q: "原神 幽燈蕈 採集", cat: "local", sub: "inazuma" },
    { t: "珊瑚真珠", q: "原神 珊瑚真珠 採集", cat: "local", sub: "inazuma" },

    // 璃月
    { t: "絕雲椒椒", q: "原神 絕雲椒椒 採集", cat: "local", sub: "liyue" },
    { t: "琉璃袋", q: "原神 琉璃袋 採集", cat: "local", sub: "liyue" },
    { t: "清心", q: "原神 清心 採集", cat: "local", sub: "liyue" },
    { t: "霓裳花", q: "原神 霓裳花 採集", cat: "local", sub: "liyue" },
    { t: "石珀", q: "原神 石珀 採集", cat: "local", sub: "liyue" },
    { t: "夜泊石", q: "原神 夜泊石 採集", cat: "local", sub: "liyue" },
    { t: "琉璃百合", q: "原神 琉璃百合 採集", cat: "local", sub: "liyue" },
    { t: "星螺", q: "原神 星螺 採集", cat: "local", sub: "liyue" },

    // 蒙德
    { t: "慕風蘑菇", q: "原神 慕風蘑菇 採集", cat: "local", sub: "mondstadt" },
    { t: "小燈草", q: "原神 小燈草 採集", cat: "local", sub: "mondstadt" },
    { t: "塞西莉亞花", q: "原神 塞西莉亞花 採集", cat: "local", sub: "mondstadt" },
    { t: "鉤鉤果", q: "原神 鉤鉤果 採集", cat: "local", sub: "mondstadt" },
    { t: "風車菊", q: "原神 風車菊 採集", cat: "local", sub: "mondstadt" },
    { t: "蒲公英籽", q: "原神 蒲公英籽 採集", cat: "local", sub: "mondstadt" },
    { t: "嘟嘟蓮", q: "原神 嘟嘟蓮 採集", cat: "local", sub: "mondstadt" },
    { t: "落落莓", q: "原神 落落莓 採集", cat: "local", sub: "mondstadt" },

    // ====== 4. 深淵 & 資源 ======
    { t: "深淵 12層配隊", q: "原神 深淵 12層 滿星", cat: "abyss" },
    { t: "深淵 11層滿星", q: "原神 深淵 11層 攻略", cat: "abyss" },
    
    // 資源
    { t: "刀鐔", q: "原神 刀鐔 路線", cat: "resource" },
    { t: "史萊姆凝液", q: "原神 史萊姆 路線", cat: "resource" },
    { t: "破損的面具", q: "原神 丘丘人 路線", cat: "resource" },
    { t: "導能繪卷", q: "原神 丘丘薩滿 路線", cat: "resource" },
    { t: "牢固的箭簇", q: "原神 丘丘射手 路線", cat: "resource" },
    { t: "騙騙花蜜", q: "原神 騙騙花 路線", cat: "resource" },
    { t: "尋寶鴉印", q: "原神 盜寶團 路線", cat: "resource" },
    { t: "浮游乾核", q: "原神 飄浮靈 路線", cat: "resource" },
    { t: "蕈獸孢子", q: "原神 蕈獸 路線", cat: "resource" },
    { t: "褪色紅綢", q: "原神 鍍金旅團 路線", cat: "resource" },
    { t: "異海凝珠", q: "原神 原海異種 路線", cat: "resource" },
    { t: "嚙合齒輪", q: "原神 發條機關 路線", cat: "resource" },
    
    // 納塔資源
    { t: "稚嫩的尖牙", q: "原神 納塔 龍 路線", cat: "resource" },
    { t: "衛從的木哨", q: "原神 納塔 部族 路線", cat: "resource" },
    { t: "殘毀的劍柄", q: "原神 納塔 熔岩像 路線", cat: "resource" },

    // 一般
    { t: "晶蝶", q: "原神 晶蝶 密集點", cat: "resource" },
    { t: "釣魚點", q: "原神 釣魚點 位置", cat: "resource" },
    { t: "水晶礦", q: "原神 水晶礦 路線", cat: "resource" },
    { t: "禽肉", q: "原神 禽肉 快速獲取", cat: "resource" }
];