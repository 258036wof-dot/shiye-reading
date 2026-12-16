(() => {
  const app = document.getElementById('app');

  const BOOKS = [
    {
      id: 'jieyou',
      title: '解忧杂货店',
      author: '东野圭吾',
      category: '悬疑 · 治愈',
      cover: './images/book-5.jpg',
      desc: '僻静街道旁的一家杂货店，只要写下烦恼投进卷帘门的投信口，第二天就会在店后的牛奶箱里得到回答。',
      quote: '其实所有纠结做选择的人心里早就有了答案，咨询只是想得到内心所倾向的选择。',
      chapters: [
        { title: '第一章 回答在牛奶箱里', text: ['深夜的街道静悄悄的，三个人推开了废弃杂货店虚掩的后门。灰尘在手电筒光柱里缓缓浮起，木地板发出轻微的声响。', '卷帘门的投信口突然传来信纸落地的沙沙声。敦也弯腰拾起那封没有署名的信，信纸边缘有些泛黄，字迹却十分工整。', '其实所有纠结做选择的人心里早就有了答案，咨询只是想得到内心所倾向的选择。', '翔太盯着墙上的老挂钟，发现指针走动的节奏与外面的夜色并不相同。他们决定试着写一封回信，放进店后的牛奶箱。'] },
        { title: '第二章 深夜的口琴声', text: ['寒风掠过鱼店前的空地，克郎把旧口琴收进口袋，抬头望向东京的方向。音乐梦想与家业之间的抉择，让这个冬天格外漫长。', '杂货店的回信字迹潦草，却异常坚定地写着：无论如何，请不要轻易放弃追逐热爱的权利。', '克郎在深夜的河堤上吹起那首尚未命名的曲子，音符沿着水面飘散，像是对未来的遥远回应。'] },
        { title: '第三章 在思域车里等到天亮', text: ['清晨的薄雾还未散去，晴美在车站旁的咖啡馆里翻看旧报纸，试着寻找属于自己的出路。', '那张手绘的路线图看似朴素，却标出了未来几年时代变化的脉络。她把信折好，仔细放进随身的笔记本夹层。'] },
        { title: '第四章 听着披头士默祷', text: ['浩介站在老唱片店橱窗前，耳机里正播放着熟悉的旋律。家人的变故让他站在人生的岔路口。', '一封从过去寄往未来的回信，让他在多年后的夜晚终于理解了当年的离开与重逢。'] },
        { title: '第五章 来自天上的祈祷', text: ['天色微亮时，牛奶箱里出现了最后一张空白信纸。浪矢爷爷的回信写给所有曾迷茫过的人：你的地图是一张白纸，所以可以自由描绘任何风景。'] }
      ]
    },
    {
      id: 'huozhe',
      title: '活着',
      author: '余华',
      category: '当代文学',
      cover: './images/book-1.jpg',
      desc: '讲述了福贵在时代变迁与命运起伏中，经历亲人离去后依然坚韧活下去的人生故事。',
      quote: '人是为活着本身而活着的，而不是为了活着之外的任何事物所活着。',
      chapters: [
        { title: '第一章 乡间夏夜', text: ['我在乡下收集民间歌谣时，在树荫下遇见了牵着老牛的老人。阳光穿过树叶洒在田埂上，空气里有青草和泥土的气息。', '老人拍了拍老牛的背，慢悠悠地讲起自己年轻时的故事，声音沙哑却异常平静。', '人是为活着本身而活着的，而不是为了活着之外的任何事物所活着。'] },
        { title: '第二章 少爷福贵', text: ['那时候村里人都叫他少爷，直到一夜之间家产散尽，福贵才真正开始用双手在土地上讨生活。', '家珍背着孩子回到他身旁的那天，灶台里第一次重新升起了温暖的炊烟。'] },
        { title: '第三章 凤霞与有庆', text: ['有庆每天天不亮就跑着去割羊草，书包总是补了又补，但他跑得比田野上的风还快。', '院子里的老树一年年抽出新芽，日子虽苦，一家人围坐在油灯下吃饭时却总有笑声。'] },
        { title: '第四章 田埂上的黄昏', text: ['黄昏落下来时，老人与老牛的影子在田野上拉得很长。所有的喧嚣都退远了，只剩下土地安静地呼吸。'] }
      ]
    },
    {
      id: 'santi',
      title: '三体',
      author: '刘慈欣',
      category: '科幻经典',
      cover: './images/book-3.jpg',
      desc: '文化大革命如火如荼进行的同时，军方探寻外星文明的绝密计划“红岸工程”取得了突破性进展。',
      quote: '给岁月以文明，而不是给文明以岁月。',
      chapters: [
        { title: '第一章 科学边界', text: ['汪淼站在物理实验室的走廊尽头，看着窗外沉沉的夜幕。接连发生的理论物理学家失踪事件，让整个学界陷入不安。', '在幽暗的胶片冲洗室里，倒计时数字第一次清晰地浮现在底片中央，像一道来自遥远星海的注视。', '给岁月以文明，而不是给文明以岁月。'] },
        { title: '第二章 红岸基地', text: ['大兴安岭深处的雷达天线在风雪中缓缓转动，向茫茫宇宙发射出一束携带着人类文明问候的电波。', '电波穿过太阳的放大层，悄然奔向四光年之外的半人马座三星系统。'] },
        { title: '第三章 三日凌空', text: ['三体世界里的气候毫无规律可言，恒纪元与乱纪元交替降临，文明在一次次毁灭与脱水休眠中延续火种。'] },
        { title: '第四章 古筝行动', text: ['巴拿马运河的水面平静如镜，纳米丝在阳光下几乎看不见，却即将改写整个人类面对宇宙的命运。'] }
      ]
    },
    {
      id: 'bainian',
      title: '百年孤独',
      author: '加西亚·马尔克斯',
      category: '魔幻现实',
      cover: './images/book-4.jpg',
      desc: '布恩迪亚家族七代人在马孔多的兴衰沉浮，在孤独与记忆的循环里映照拉丁美洲百年历史。',
      quote: '生命中真正重要的不是你遭遇了什么，而是你记住了哪些事，又是如何铭记的。',
      chapters: [
        { title: '第一章 马孔多的黎明', text: ['许多年之后，面对行刑队，奥雷里亚诺·布恩迪亚上校将会回想起父亲带他去见识冰块的那个遥远的下午。', '那时的马孔多还是个只有二十户人家的村落，河水清澈，河底的卵石洁白如史前巨蛋。', '生命中真正重要的不是你遭遇了什么，而是你记住了哪些事，又是如何铭记的。'] },
        { title: '第二章 吉卜赛人的磁石', text: ['三月里，衣衫褴褛的吉卜赛人又吹着笛子走进村庄，这一次他们带来了神奇的放大镜与地图。'] },
        { title: '第三章 失眠症的蔓延', text: ['为了对抗遗忘，人们不得不在每一件器物上贴上写有名字和用途的小纸条，连奶牛脖子上也挂上了木牌。'] },
        { title: '第四章 羊皮卷的预言', text: ['当房间里的尘埃在午后的光线中缓缓静止，墨尔基阿德斯留下的手稿终于露出了最后的谜底。'] }
      ]
    },
    {
      id: 'xiaowangzi',
      title: '小王子',
      author: '圣埃克苏佩里',
      category: '哲理童话',
      cover: './images/book-6.jpg',
      desc: '来自 B612 小行星的小王子在宇宙中游历各个星球，最终在地球的沙漠里领悟爱与驯养的真谛。',
      quote: '真正重要的东西，用眼睛是看不见的，只有用心才能看清。',
      chapters: [
        { title: '第一章 六岁那年的画', text: ['六岁那年，我在一本关于原始森林的书里看到一幅画，画着一条吞下整头大象的蟒蛇。', '大人们总需要我把画解释成一顶帽子，直到多年后飞机迫降在撒哈拉沙漠，我遇见了那个金色头发的小家伙。', '真正重要的东西，用眼睛是看不见的，只有用心才能看清。'] },
        { title: '第二章 B612 号小行星', text: ['他的星球只比一栋房子大一点儿，每天清晨都要仔细清理猴面包树的幼苗，还要为那朵骄傲的玫瑰罩上玻璃罩。'] },
        { title: '第三章 狐狸的秘密', text: ['狐狸说：如果你驯养了我，那我们彼此就变得独一无二。麦田的颜色从此也会让我想起你金黄的头发。'] },
        { title: '第四章 星光下的告别', text: ['仰望夜空时，因为有一颗星星上住着你的玫瑰，整片星空都会像是为你轻轻发笑。'] }
      ]
    },
    {
      id: 'zuiyufa',
      title: '罪与罚',
      author: '陀思妥耶夫斯基',
      category: '外国名著',
      cover: './images/book-2.jpg',
      desc: '穷困大学生拉斯科尔尼科夫在极端思想与良知煎熬之间挣扎，最终通过爱与忏悔走向灵魂救赎。',
      quote: '痛苦和磨难对于一颗宽广的心和深邃的头脑来说，总是不可避免的。',
      chapters: [
        { title: '第一章 七月的彼得堡', text: ['七月初一个异常闷热的傍晚，年轻人走出了他在顶楼租下的窄小房间，沿着吱呀作响的木楼梯缓步下楼。', '街巷里飘着尘土和暑气，他低着头躲避房东的目光，脑海里反复盘旋着那个令他颤栗的念头。', '痛苦和磨难对于一颗宽广的心和深邃的头脑来说，总是不可避免的。'] },
        { title: '第二章 十字路口', text: ['昏暗的酒馆角落里，马美拉多夫的声音低沉而绝望，像是一面镜子照出整座城市的贫穷与尊严。'] },
        { title: '第三章 索尼娅的灯火', text: ['蜡烛快要燃尽时，她翻开泛黄的书页，轻轻念出希望与重生的段落，房间里第一次安静下来。'] }
      ]
    },
    {
      id: '1984',
      title: '1984',
      author: '乔治·奥威尔',
      category: '反乌托邦',
      cover: './images/book-7.jpg',
      desc: '在无所不在的监视与语言重塑之下，温斯顿·史密斯悄悄翻开空白日记本，试图守住真实记忆的微光。',
      quote: '谁控制过去，谁就控制未来；谁控制现在，谁就控制过去。',
      chapters: [
        { title: '第一章 四月十三点', text: ['四月里一个寒冷晴朗的日子，钟敲十三下。温斯顿·史密斯缩起脖子想躲过寒风，急步走进胜利大厦的玻璃门。', '在客厅死角的墙边，他悄悄摊开买来的奶油色空白日记本，用钢笔写下日期。', '谁控制过去，谁就控制未来；谁控制现在，谁就控制过去。'] },
        { title: '第二章 金色乡野', text: ['林间空地上的画眉鸟毫无顾忌地歌唱，阳光穿透树梢，仿佛将电幕之外的记忆短暂还给了他们。'] },
        { title: '第三章 旧书店二楼', text: ['玻璃镇纸安静地躺在桌上，珊瑚色的小块嵌在晶莹的球心，像一段被封存起来的旧时光。'] }
      ]
    },
    {
      id: 'zhuifengzheng',
      title: '追风筝的人',
      author: '卡勒德·胡赛尼',
      category: '人文成长',
      cover: './images/book-8.jpg',
      desc: '十二岁的阿富汗富家少爷阿米尔与仆人哈桑之间关于友谊、背叛与跨越二十年自我救赎的动人故事。',
      quote: '为你，千千万万遍。',
      chapters: [
        { title: '第一章 1975 年的冬天', text: ['我成为今天的我，是在 1975 年某个阴云密布的寒冷冬日，那年我十二岁。', '每当冬天第一场雪落下，喀布尔的天空便会挂满五颜六色的风筝，少年们在屋顶和巷口奔跑呼喊。', '为你，千千万万遍。'] },
        { title: '第二章 石榴树下', text: ['山坡上的老石榴树刻着他们的名字，夏日午后哈桑总会靠在树干旁，认真听阿米尔念完一个个故事。'] },
        { title: '第三章 重回喀布尔', text: ['二十多年后再次站在熟悉的庭院前，风吹起地上的灰尘，旧日犯下的错终于等来了补偿的机会。'] }
      ]
    }
  ];

  const BOOKLISTS = [
    {
      id: 'list-heal',
      title: '治愈心灵的枕边好书',
      curator: '林间晚风',
      desc: '适合在安静夜晚慢慢翻阅，让疲惫的心重新落回平静与温暖之中。',
      books: ['jieyou', 'huozhe', 'xiaowangzi', 'zhuifengzheng']
    },
    {
      id: 'list-world',
      title: '改变世界观的经典名作',
      curator: '拾页编辑部',
      desc: '跨越时间与国界的文学与科幻巨著，读完让人重新打量世界与人性。',
      books: ['santi', 'bainian', 'zuiyufa', '1984']
    },
    {
      id: 'list-night',
      title: '睡前二十分钟短读清单',
      curator: '小岛',
      desc: '每天临睡前读上一小章，在文字的微光里告别忙碌的一天。',
      books: ['xiaowangzi', 'jieyou', 'huozhe', 'santi']
    }
  ];

  const DEFAULT_POSTS = [
    {
      id: 'p1',
      type: '讨论',
      author: '林间晚风',
      avatar: './images/book-9.jpg',
      time: '1 小时前',
      bookId: 'jieyou',
      chapter: 1,
      title: '其实最打动我的不是奇幻设定，而是那些认真回复信件的夜晚',
      body: '读完第一章时突然觉得，人很多时候写信倾诉，并不是为了等一个标准答案，而是希望有人能安静听见自己的犹豫。',
      quote: '其实所有纠结做选择的人心里早就有了答案，咨询只是想得到内心所倾向的选择。',
      likes: 42,
      liked: false,
      saved: false,
      replies: [
        { author: '小岛', text: '同感！浪矢爷爷认真对待每一张哪怕恶作剧的白纸，真的特别温柔。' },
        { author: '阿禾', text: '我昨天深夜重读这一章，看到最后竟然悄悄红了眼眶。' }
      ]
    },
    {
      id: 'p2',
      type: '书评',
      author: '小岛',
      avatar: '',
      time: '2 小时前',
      bookId: 'huozhe',
      chapter: 1,
      title: '第二次读《活着》，反而更懂得福贵牵着老牛时的平静',
      body: '年轻时读只觉得苦难沉重，如今再翻开，才看清文字背后那种不抱怨、不退缩的尊严。',
      quote: '人是为活着本身而活着的，而不是为了活着之外的任何事物所活着。',
      likes: 68,
      liked: false,
      saved: true,
      replies: [
        { author: '陈序', text: '每次读到末尾树荫下的对话，都会忍不住停下来深呼吸。' }
      ]
    },
    {
      id: 'p3',
      type: '讨论',
      author: '阿禾',
      avatar: '',
      time: '3 小时前',
      bookId: 'santi',
      chapter: 1,
      title: '重温《三体》第一章：科学边界与倒计时带来的压迫感太强了',
      body: '从底片上的倒计时到宇宙闪烁，刘慈欣用极其克制的笔法一步步推开宏大宇宙的帷幕。',
      quote: '给岁月以文明，而不是给文明以岁月。',
      likes: 53,
      liked: false,
      saved: false,
      replies: [
        { author: '林间晚风', text: '这一段简直百看不厌，每次都起鸡皮疙瘩。' }
      ]
    },
    {
      id: 'p4',
      type: '书评',
      author: '远山',
      avatar: '',
      time: '5 小时前',
      bookId: 'xiaowangzi',
      chapter: 3,
      title: '长大以后再读《小王子》，最心疼的其实是那只狐狸',
      body: '明知道离别不可避免，却依然甘愿被驯养，去记住麦田金色风吹过的声音。',
      quote: '真正重要的东西，用眼睛是看不见的，只有用心才能看清。',
      likes: 37,
      liked: false,
      saved: false,
      replies: []
    },
    {
      id: 'p5',
      type: '讨论',
      author: '林间晚风',
      avatar: './images/book-9.jpg',
      time: '昨天',
      bookId: 'bainian',
      chapter: 1,
      title: '马孔多的开头那句话，真的是文学史上最迷人的开篇之一',
      body: '一句话把未来、当下与过去同时拉进视线里，读起来像风穿过整座热带小镇。',
      quote: '生命中真正重要的不是你遭遇了什么，而是你记住了哪些事，又是如何铭记的。',
      likes: 29,
      liked: false,
      saved: false,
      replies: []
    }
  ];

  const MESSAGES = [
    { id: 'm1', text: '小岛回复了你的讨论《其实最打动我的不是奇幻设定…》', time: '10 分钟前', postId: 'p1', unread: true },
    { id: 'm2', text: '阿禾赞了你在《活着》下的书评笔记', time: '1 小时前', postId: 'p2', unread: true },
    { id: 'm3', text: '书友「远山」收藏了你的主题书单', time: '昨天', postId: 'p4', unread: false }
  ];

  /* Persistence helpers */
  const load = (k, fallback) => {
    try {
      const raw = localStorage.getItem(k);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };
  const persist = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      /* ignore quota errors */
    }
  };

  let profile = load('shiye_profile_v2', {
    name: '林间晚风',
    bio: '在文字里慢慢行走，记录与一本书相遇的夜晚。',
    avatar: './images/book-9.jpg'
  });

  let shelf = load('shiye_shelf_v2', {
    reading: ['jieyou', 'huozhe', 'santi'],
    want: ['xiaowangzi', 'bainian', '1984'],
    finished: ['zhuifengzheng', 'zuiyufa']
  });

  let progressMap = load('shiye_progress_v2', {
    jieyou: { chapter: 1, pct: 32 },
    huozhe: { chapter: 2, pct: 58 },
    santi: { chapter: 1, pct: 24 }
  });

  let notes = load('shiye_notes_v2', [
    {
      id: 'n1',
      type: '笔记',
      bookId: 'jieyou',
      chapter: 1,
      title: '深夜读《解忧杂货店》有感',
      body: '人们总是渴望有人推自己一把，其实心里早已悄悄选好了方向。',
      spoiler: false,
      time: '今天 09:20'
    }
  ]);

  let drafts = load('shiye_drafts_v2', [
    {
      id: 'd1',
      type: '书评',
      bookId: 'bainian',
      chapter: 1,
      title: '关于《百年孤独》里的时间循环（草稿）',
      body: '准备梳理一下布恩迪亚家族几代人的名字和命运对照……',
      spoiler: false,
      time: '昨天 22:15'
    }
  ]);

  let posts = load('shiye_posts_v2', DEFAULT_POSTS);
  let collectedLists = load('shiye_lists_v2', ['list-heal']);
  let readHistory = load('shiye_history_v2', ['jieyou', 'huozhe', 'santi', 'xiaowangzi', 'bainian', 'zuiyufa']);
  let unreadCount = load('shiye_unread_v2', 2);

  let stack = [];
  let page = 'desktop';
  let isComposing = false;

  const state = {
    logged: load('shiye_logged_v2', false),
    homeTab: '推荐',
    shelfTab: '在读',
    discoverTab: '同书讨论',
    writeTab: '笔记',
    searchScope: '全部',
    query: '',
    currentBookId: load('shiye_current_book_v2', 'jieyou'),
    bookId: 'jieyou',
    chapter: 1,
    postId: 'p1',
    listId: 'list-heal',
    onlyChapter: false,
    recOffset: 0,
    fontSize: load('shiye_font_v2', 18),
    editType: '笔记',
    editingId: null,
    draftTitle: '',
    draftBody: '',
    spoiler: false,
    sheet: null // 'toc' | 'hub' | null
  };

  /* 24x24 Crisp SVG Icons */
  const ICONS = {
    back: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    search: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    msg: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.4 0-2.7-.3-3.9-.9L4 21l1.4-4.3A8.5 8.5 0 1 1 21 12Z"/><path d="M8 10h8M8 14h5"/></svg>',
    grid: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    home: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>',
    shelf: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v16H4.5A2.5 2.5 0 0 0 2 21V5.5Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v16h6.5a2.5 2.5 0 0 1 2.5 2V5.5Z"/></svg>',
    user: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
    discover: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.8 13.8 8.5 15.5 10.2 10.2 15.5 8.5"/></svg>',
    write: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    settings: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.79 1 1.51 1H21a2 2 0 0 1 0 4h-.09c-.72 0-1.25.4-1.51 1Z"/></svg>',
    toc: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    refresh: '<svg class="icon" style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
    chevron: '<svg class="icon" style="width:18px;height:18px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    close: '<svg class="icon" style="width:18px;height:18px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    heart: '<svg class="icon" style="width:18px;height:18px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.5-1.5 2-3.2 2-5a5 5 0 0 0-9-3 5 5 0 0 0-9 3c0 1.8.5 3.5 2 5l7 7 7-7Z"/></svg>',
    heartFill: '<svg class="icon" style="width:18px;height:18px" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z"/></svg>',
    comment: '<svg class="icon" style="width:18px;height:18px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    bookmark: '<svg class="icon" style="width:18px;height:18px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    bookmarkFill: '<svg class="icon" style="width:18px;height:18px" viewBox="0 0 24 24" fill="currentColor"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    bookLogo: '<svg class="icon" style="width:34px;height:34px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M9 7h6M9 11h4"/></svg>'
  };

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const bookById = id => BOOKS.find(b => b.id === id) || BOOKS[0];
  const postById = id => posts.find(p => p.id === id) || posts[0];
  const listById = id => BOOKLISTS.find(l => l.id === id) || BOOKLISTS[0];

  function saveAll() {
    persist('shiye_profile_v2', profile);
    persist('shiye_shelf_v2', shelf);
    persist('shiye_progress_v2', progressMap);
    persist('shiye_notes_v2', notes);
    persist('shiye_drafts_v2', drafts);
    persist('shiye_posts_v2', posts);
    persist('shiye_lists_v2', collectedLists);
    persist('shiye_history_v2', readHistory);
    persist('shiye_unread_v2', unreadCount);
    persist('shiye_logged_v2', state.logged);
    persist('shiye_current_book_v2', state.currentBookId);
    persist('shiye_font_v2', state.fontSize);
  }

  function toast(text) {
    document.querySelector('.toast')?.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    app.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  function go(nextPage) {
    state.sheet = null;
    stack.push({ page, scroll: document.querySelector('.scroll')?.scrollTop || 0 });
    page = nextPage;
    render();
  }

  function back() {
    if (state.sheet) {
      state.sheet = null;
      render();
      return;
    }
    const prev = stack.pop();
    page = prev?.page || 'home';
    render();
    if (prev) {
      requestAnimationFrame(() => {
        const sc = document.querySelector('.scroll');
        if (sc) sc.scrollTop = prev.scroll;
      });
    }
  }

  function root(nextPage) {
    state.sheet = null;
    stack = [];
    page = nextPage;
    render();
  }

  function openReader(bookId, chapterNum) {
    const b = bookById(bookId || state.bookId);
    state.bookId = b.id;
    state.currentBookId = b.id;
    const saved = progressMap[b.id] || { chapter: 1, pct: 20 };
    const maxCh = b.chapters.length;
    const ch = Math.max(1, Math.min(maxCh, chapterNum || saved.chapter || 1));
    state.chapter = ch;
    const pct = Math.min(100, Math.round((ch / maxCh) * 100));
    progressMap[b.id] = { chapter: ch, pct: Math.max(pct, saved.pct || 20) };
    if (!shelf.reading.includes(b.id) && !shelf.finished.includes(b.id)) {
      shelf.reading.unshift(b.id);
    }
    readHistory = [b.id, ...readHistory.filter(x => x !== b.id)].slice(0, 8);
    saveAll();
    go('reader');
  }

  function shelfStatus(bookId) {
    if (shelf.reading.includes(bookId)) return '在读';
    if (shelf.want.includes(bookId)) return '想读';
    if (shelf.finished.includes(bookId)) return '已读';
    return '';
  }

  function setShelfStatus(bookId, targetTab) {
    shelf.reading = shelf.reading.filter(id => id !== bookId);
    shelf.want = shelf.want.filter(id => id !== bookId);
    shelf.finished = shelf.finished.filter(id => id !== bookId);
    if (targetTab === '在读') shelf.reading.unshift(bookId);
    if (targetTab === '想读') shelf.want.unshift(bookId);
    if (targetTab === '已读') shelf.finished.unshift(bookId);
    saveAll();
  }

  function renderStatus(isDesktop = false) {
    return '';
  }

  function renderBar(title, rightHtml = '') {
    return `<header class="bar">
      <button class="icon-btn" data-act="back" aria-label="返回">${ICONS.back}</button>
      <h2>${esc(title)}</h2>
      ${rightHtml}
    </header>`;
  }

  function renderNav() {
    const items = [
      ['home', ICONS.home, '首页'],
      ['shelf', ICONS.shelf, '书架'],
      ['mine', ICONS.user, '我的'],
      ['discover', ICONS.discover, '发现'],
      ['write', ICONS.write, '写作']
    ];
    return `<nav class="nav" aria-label="主导航">
      ${items.map(([id, icon, label]) => {
        const selected = id === page ? 'selected' : '';
        if (id === 'mine') {
          return `<button data-root="${id}" class="nav-mine ${selected}" aria-label="${label}">
            <span class="mine-circle">${icon}</span>
            <span>${label}</span>
          </button>`;
        }
        return `<button data-root="${id}" class="${selected}" aria-label="${label}">
          <span class="nav-icon-wrap">${icon}</span>
          <span>${label}</span>
        </button>`;
      }).join('')}
    </nav>`;
  }

  function renderBookRow(list) {
    return `<div class="book-row">
      ${list.map(b => `<button class="book-col" data-book="${b.id}">
        <img class="book-cover-img" src="${b.cover}" alt="${esc(b.title)}">
        <span class="book-title">${esc(b.title)}</span>
        <span class="book-author">${esc(b.author)}</span>
      </button>`).join('')}
    </div>`;
  }

  function renderBookGrid(list) {
    return `<div class="grid">
      ${list.map(b => `<button class="book-grid-item" data-book="${b.id}">
        <img class="book-cover-img" src="${b.cover}" alt="${esc(b.title)}">
        <span class="book-title">${esc(b.title)}</span>
        <span class="book-author">${esc(b.author)}</span>
      </button>`).join('')}
    </div>`;
  }

  function renderAvatar(author, avatarUrl, small = true) {
    const cls = small ? 'avatar avatar-sm' : 'avatar';
    if (avatarUrl) {
      return `<img class="${cls}" src="${avatarUrl}" alt="${esc(author)}">`;
    }
    return `<div class="${cls}">${esc(String(author || '书').slice(0, 1))}</div>`;
  }

  function renderPostFeed(list) {
    if (!list.length) {
      return `<div class="card"><p class="muted" style="text-align:center;margin:8px 0">暂无相关讨论，写下第一条看法吧。</p></div>`;
    }
    return `<div class="feed-list">
      ${list.map(p => {
        const b = bookById(p.bookId);
        return `<article class="post-item">
          <div class="row">
            <div class="row-start">
              ${renderAvatar(p.author, p.avatar, true)}
              <div>
                <div style="font-size:13px;font-weight:600">${esc(p.author)}</div>
                <div class="muted">${esc(p.time)} · 《${esc(b.title)}》</div>
              </div>
            </div>
            <button class="icon-btn" data-act="postmenu" data-post-id="${p.id}" aria-label="更多操作">···</button>
          </div>
          <button class="post-body-btn" data-act="post" data-post-id="${p.id}">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.body)}</p>
            <span class="post-tag">${esc(p.type)} · 第${p.chapter}章</span>
          </button>
          <div class="actions">
            <button class="${p.liked ? 'is-active' : ''}" data-act="like" data-post-id="${p.id}">
              ${p.liked ? ICONS.heartFill : ICONS.heart}
              <span>${p.likes}</span>
            </button>
            <button data-act="post" data-post-id="${p.id}">
              ${ICONS.comment}
              <span>${p.replies.length}</span>
            </button>
            <button class="${p.saved ? 'is-active' : ''}" data-act="bookmark" data-post-id="${p.id}">
              ${p.saved ? ICONS.bookmarkFill : ICONS.bookmark}
              <span>${p.saved ? '已收藏' : '收藏'}</span>
            </button>
          </div>
        </article>`;
      }).join('')}
    </div>`;
  }

  function renderSearchResultsHtml() {
    const q = state.query.trim().toLowerCase();
    const matchBook = b => !q ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q) ||
      b.desc.toLowerCase().includes(q);
    const matchPost = p => {
      const b = bookById(p.bookId);
      return !q ||
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q);
    };

    const matchedBooks = BOOKS.filter(matchBook);
    const matchedPosts = posts.filter(matchPost);

    if (!q) {
      return `
        <div class="section-header"><h3 class="section-title">热门搜索</h3></div>
        <div class="pill-wrap">
          ${['解忧杂货店', '余华', '三体', '东野圭吾', '小王子', '1984'].map(word =>
            `<button class="pill" data-query="${word}">${word}</button>`
          ).join('')}
        </div>
        <div class="section-header"><h3 class="section-title">大家在读</h3></div>
        ${renderBookRow(BOOKS.slice(0, 6))}
      `;
    }

    let html = '';
    if (state.searchScope === '全部' || state.searchScope === '搜书') {
      html += `<div class="section-header"><h3 class="section-title">相关书籍 (${matchedBooks.length})</h3></div>`;
      html += matchedBooks.length
        ? `<div class="list-panel">
            ${matchedBooks.map(b => `<button class="listbtn" data-book="${b.id}">
              <span class="listbtn-left">
                <img src="${b.cover}" alt="${esc(b.title)}" style="width:38px;height:52px;object-fit:cover;border-radius:4px;flex-shrink:0">
                <span>
                  <strong style="display:block;font-size:14px">${esc(b.title)}</strong>
                  <small class="muted">${esc(b.author)} · ${esc(b.category)}</small>
                </span>
              </span>
              <span class="listbtn-right">查看 ${ICONS.chevron}</span>
            </button>`).join('')}
          </div>`
        : `<p class="muted">没有找到书名或作者包含「${esc(state.query)}」的书籍。</p>`;
    }

    if (state.searchScope === '全部' || state.searchScope === '搜帖子') {
      html += `<div class="section-header"><h3 class="section-title">相关讨论与书评 (${matchedPosts.length})</h3></div>`;
      html += matchedPosts.length
        ? renderPostFeed(matchedPosts)
        : `<p class="muted">没有找到包含「${esc(state.query)}」的帖子。</p>`;
    }

    return html;
  }

  function renderSheet() {
    if (!state.sheet) return '';
    if (state.sheet === 'toc') {
      const b = bookById(state.bookId);
      return `<div class="sheet-backdrop" data-act="closeSheet">
        <div class="sheet-panel" onclick="event.stopPropagation()">
          <div class="row" style="margin-bottom:8px">
            <div>
              <strong style="font-size:16px">目录 · 《${esc(b.title)}》</strong>
              <div class="muted">演示章节 ${b.chapters.length} 章 · ${esc(b.author)}</div>
            </div>
            <button class="icon-btn" data-act="closeSheet" aria-label="关闭目录">${ICONS.close}</button>
          </div>
          <div class="list-panel toc-list" style="margin:8px 0 0">
            ${b.chapters.map((ch, idx) => {
              const num = idx + 1;
              const isCur = num === state.chapter && page === 'reader';
              return `<button class="listbtn" data-act="jumpChapter" data-chapter="${num}">
                <span class="listbtn-left ${isCur ? 'toc-active' : ''}">${esc(ch.title)}</span>
                <span class="listbtn-right">${isCur ? '正在阅读' : '阅读'} ${ICONS.chevron}</span>
              </button>`;
            }).join('')}
          </div>
        </div>
      </div>`;
    }

    if (state.sheet === 'hub') {
      return `<div class="sheet-backdrop" data-act="closeSheet">
        <div class="sheet-panel" onclick="event.stopPropagation()">
          <div class="row" style="margin-bottom:10px">
            <strong style="font-size:16px">快捷功能</strong>
            <button class="icon-btn" data-act="closeSheet" aria-label="关闭">${ICONS.close}</button>
          </div>
          <div class="list-panel" style="margin:0">
            <button class="listbtn" data-act="goPage" data-target="search">
              <span class="listbtn-left">${ICONS.search}<span>搜索书名、作者与帖子</span></span>
              <span class="listbtn-right">${ICONS.chevron}</span>
            </button>
            <button class="listbtn" data-act="goPage" data-target="shelf">
              <span class="listbtn-left">${ICONS.shelf}<span>我的书架与本地进度</span></span>
              <span class="listbtn-right">${ICONS.chevron}</span>
            </button>
            <button class="listbtn" data-act="goPage" data-target="drafts">
              <span class="listbtn-left">${ICONS.write}<span>草稿箱 (${drafts.length})</span></span>
              <span class="listbtn-right">${ICONS.chevron}</span>
            </button>
            <button class="listbtn" data-act="goPage" data-target="settings">
              <span class="listbtn-left">${ICONS.settings}<span>阅读与账号设置</span></span>
              <span class="listbtn-right">${ICONS.chevron}</span>
            </button>
            <button class="listbtn" data-act="exitDesktop">
              <span class="listbtn-left" style="color:var(--accent)">${ICONS.home}<span>退出到模拟桌面</span></span>
              <span class="listbtn-right">${ICONS.chevron}</span>
            </button>
          </div>
        </div>
      </div>`;
    }
    return '';
  }

  function render() {
    const hasNav = ['home', 'shelf', 'mine', 'discover', 'write'].includes(page);

    if (page === 'desktop') {
      const curBook = bookById(state.currentBookId);
      const curProg = progressMap[curBook.id] || { chapter: 1, pct: 32 };
      const desktopApps = [
        ['日历', '10'], ['照片', '✿'], ['相机', '◎'], ['设置', '⚙'],
        ['天气', '☀'], ['地图', '↗'], ['音乐', '♫'], ['备忘', '☷'],
        ['阅读', '▤'], ['拾页', '拾'], ['时钟', '◷'], ['文件', '▱']
      ];
      app.innerHTML = `${renderStatus(true)}
        <div class="desktop">
          <button class="desktop-widget" data-act="launch">
            <small class="muted">今日阅读 · 点击进入拾页</small>
            <h1>28 <small style="font-size:14px;font-weight:500">分钟</small></h1>
            <div style="font-size:13px;color:var(--ink-soft)">《${esc(curBook.title)}》 · 第${curProg.chapter}章 · 已读 ${curProg.pct}%</div>
          </button>
          <div class="apps">
            ${desktopApps.map(([label, glyph]) => {
              const isShiye = label === '拾页';
              return `<button data-act="${isShiye ? 'launch' : 'system'}">
                <div class="appicon ${isShiye ? 'appicon-shiye' : ''}" style="font-size:${isShiye ? '20px;font-family:Georgia,serif;font-weight:700' : '22px'}">${glyph}</div>
                <span>${label}</span>
              </button>`;
            }).join('')}
          </div>
        </div>`;
      return;
    }

    if (page === 'launch') {
      app.innerHTML = `${renderStatus()}
        <div class="scroll no-nav">
          <div class="launch-screen">
            <div class="launch-logo">${ICONS.bookLogo}</div>
            <h1 class="launch-title">拾页</h1>
            <p class="launch-slogan">在文字里，遇见同路人</p>
            <button class="primary launch-cta" data-act="welcome">开始阅读</button>
          </div>
        </div>`;
      return;
    }

    let header = '';
    let content = '';

    if (page === 'login') {
      header = renderBar('登录拾页');
      content = `
        <h1 class="page-title">欢迎回到拾页</h1>
        <p class="muted" style="margin-bottom:14px">输入任意两个或更多字符的昵称即可进入体验。</p>
        <form id="loginForm">
          <label class="muted" for="accountInput">阅读昵称</label>
          <input id="accountInput" name="account" required minlength="2" autocomplete="nickname" value="${esc(profile.name)}" placeholder="请输入任意两个或更多字，如：晚风">
          <button class="primary wide" type="submit">进入拾页</button>
        </form>
        <div class="row" style="margin-top:8px">
          <button class="text-link" data-act="code">验证码登录</button>
          <button class="text-link" data-go="terms">协议与隐私</button>
        </div>
        <p class="notice">本地演示原型：所有笔记、草稿、书架与讨论回复均保存在当前浏览器。</p>`;
    }

    if (page === 'code') {
      header = renderBar('验证码登录');
      content = `
        <h1 class="page-title">手机号快捷登录</h1>
        <form id="codeLoginForm">
          <input name="phone" required inputmode="tel" placeholder="输入任意手机号">
          <div class="row" style="margin:6px 0">
            <input name="code" required inputmode="numeric" pattern="123456" placeholder="输入验证码 (123456)" style="margin:0;flex:1">
            <button type="button" class="secondary" data-act="sendcode" style="white-space:nowrap">获取验证码</button>
          </div>
          <button class="primary wide" type="submit">验证并进入</button>
          <p class="notice">演示验证码为 123456。</p>
        </form>`;
    }

    if (page === 'home') {
      const curBook = bookById(state.currentBookId);
      const curProg = progressMap[curBook.id] || { chapter: 1, pct: 32 };
      const pool = state.homeTab === '精选'
        ? [BOOKS[1], BOOKS[3], BOOKS[5], BOOKS[6], BOOKS[7], BOOKS[0], BOOKS[2], BOOKS[4]]
        : state.homeTab === '新书'
          ? [BOOKS[2], BOOKS[4], BOOKS[7], BOOKS[0], BOOKS[3], BOOKS[6], BOOKS[1], BOOKS[5]]
          : [BOOKS[0], BOOKS[1], BOOKS[2], BOOKS[3], BOOKS[4], BOOKS[5], BOOKS[6], BOOKS[7]];
      const rotated = [...pool.slice(state.recOffset % pool.length), ...pool.slice(0, state.recOffset % pool.length)];

      header = `<header class="bar bar-home">
        <span class="brand-wordmark">拾页</span>
        <button class="exit-desktop-btn" data-act="exitDesktop">退出到桌面</button>
        <button class="icon-btn" data-go="messages" aria-label="消息通知">
          ${ICONS.msg}
          ${unreadCount > 0 ? `<span class="badge-dot">${unreadCount}</span>` : ''}
        </button>
        <button class="icon-btn" data-act="openHub" aria-label="快捷功能">${ICONS.grid}</button>
      </header>`;

      content = `
        <button class="search-trigger" data-act="search">
          ${ICONS.search}
          <span>搜索书名、作者或帖子</span>
        </button>

        <div class="seg-tabs" role="tablist" aria-label="首页推荐分类">
          ${['推荐', '精选', '新书'].map(tab =>
            `<button data-tab="homeTab" data-value="${tab}" class="${state.homeTab === tab ? 'active' : ''}">${tab}</button>`
          ).join('')}
        </div>

        <div class="reading-card">
          <img class="reading-thumb" src="${curBook.cover}" alt="${esc(curBook.title)}">
          <div class="reading-meta">
            <h3>${esc(curBook.title)}</h3>
            <p>第${curProg.chapter}章 · 昨夜读到 ${curProg.pct}%</p>
            <div class="progress-track"><div class="progress-fill" style="width:${curProg.pct}%"></div></div>
          </div>
          <button class="reading-cta" data-act="readCurrent">继续阅读</button>
        </div>

        <div class="section-header">
          <h2 class="section-title">今日${state.homeTab}</h2>
          <button class="section-action" data-act="rotateRec">
            <span>换一组</span>
            ${ICONS.refresh}
          </button>
        </div>
        ${renderBookRow(rotated)}

        <div class="partition-band">
          <div class="section-header" style="margin-top:0">
            <h2 class="section-title">精选书单</h2>
            <button class="section-action" data-act="moreLists">更多 →</button>
          </div>
          <div class="booklist-row">
            ${BOOKLISTS.map(list => {
              const thumbs = list.books.slice(0, 3).map(id => bookById(id));
              return `<button class="booklist-mini-card" data-list="${list.id}">
                <div class="booklist-thumbs">
                  ${thumbs.map(tb => `<img src="${tb.cover}" alt="${esc(tb.title)}">`).join('')}
                </div>
                <h4>${esc(list.title)}</h4>
                <p>${esc(list.curator)}整理 · ${list.books.length} 本书</p>
              </button>`;
            }).join('')}
          </div>
        </div>

        <div class="section-header">
          <h2 class="section-title">此刻有人共读</h2>
          <button class="section-action" data-root="discover">去发现 →</button>
        </div>
        ${renderPostFeed(posts.slice(0, 3))}

        <div class="section-header">
          <h2 class="section-title">睡前二十分钟</h2>
        </div>
        ${renderBookRow([BOOKS[4], BOOKS[3], BOOKS[5], BOOKS[6], BOOKS[7]])}
        <p class="notice" style="text-align:center">已看到今天推荐的末尾</p>
      `;
    }

    if (page === 'shelf') {
      const curBook = bookById(state.currentBookId);
      const curProg = progressMap[curBook.id] || { chapter: 1, pct: 32 };
      const mapIds = state.shelfTab === '在读' ? shelf.reading : state.shelfTab === '想读' ? shelf.want : shelf.finished;
      const listBooks = mapIds.map(bookById);
      const recentBooks = readHistory.map(bookById);

      header = `<header class="bar">
        <h2>书架</h2>
        <button class="icon-btn" data-act="search" aria-label="搜索">${ICONS.search}</button>
      </header>`;

      content = `
        <div class="tabs">
          ${['在读', '想读', '已读'].map(tab =>
            `<button data-tab="shelfTab" data-value="${tab}" class="${state.shelfTab === tab ? 'active' : ''}">${tab} (${tab === '在读' ? shelf.reading.length : tab === '想读' ? shelf.want.length : shelf.finished.length})</button>`
          ).join('')}
        </div>

        ${state.shelfTab === '在读' ? `<div class="reading-card">
          <img class="reading-thumb" src="${curBook.cover}" alt="${esc(curBook.title)}">
          <div class="reading-meta">
            <h3>${esc(curBook.title)}</h3>
            <p>第${curProg.chapter}章 · 已读 ${curProg.pct}%</p>
            <div class="progress-track"><div class="progress-fill" style="width:${curProg.pct}%"></div></div>
          </div>
          <button class="reading-cta" data-act="readCurrent">继续阅读</button>
        </div>` : ''}

        <div class="section-header">
          <h2 class="section-title">${state.shelfTab}的书</h2>
        </div>
        ${listBooks.length
          ? renderBookGrid(listBooks)
          : `<div class="card"><p>「${state.shelfTab}」分类还没有书籍，去首页看看吧。</p><button class="primary" data-root="home">去逛逛</button></div>`}

        <div class="section-header">
          <h2 class="section-title">最近阅读</h2>
        </div>
        ${renderBookRow(recentBooks)}
      `;
    }

    if (page === 'discover') {
      header = `<header class="bar">
        <h2>发现</h2>
        <button class="icon-btn" data-act="search" aria-label="搜索">${ICONS.search}</button>
      </header>`;

      let body = `
        <button class="search-trigger" data-act="search">
          ${ICONS.search}
          <span>搜索话题、书单或书友</span>
        </button>
        <div class="tabs">
          ${['同书讨论', '书单', '广场'].map(tab =>
            `<button data-tab="discoverTab" data-value="${tab}" class="${state.discoverTab === tab ? 'active' : ''}">${tab}</button>`
          ).join('')}
        </div>`;

      if (state.discoverTab === '同书讨论') {
        const filtered = state.onlyChapter ? posts.filter(p => p.chapter === 1) : posts;
        body += `
          <div class="section-header" style="margin-top:8px">
            <h2 class="section-title">热门讨论</h2>
            <button class="pill ${state.onlyChapter ? 'active' : ''}" data-act="toggleChapterFilter">
              ${state.onlyChapter ? '显示全部章节' : '仅看第一章'}
            </button>
          </div>
          ${renderPostFeed(filtered)}`;
      } else if (state.discoverTab === '书单') {
        body += BOOKLISTS.map(list => {
          const thumbs = list.books.slice(0, 3).map(bookById);
          return `<button class="card-white wide" data-list="${list.id}" style="display:block;text-align:left">
            <div class="booklist-thumbs" style="margin-bottom:10px">
              ${thumbs.map(tb => `<img src="${tb.cover}" alt="${esc(tb.title)}">`).join('')}
            </div>
            <h3 style="margin:0 0 4px">${esc(list.title)}</h3>
            <p class="muted" style="margin:0">${esc(list.curator)}整理 · ${list.books.length} 本书 · ${collectedLists.includes(list.id) ? '已收藏' : '点击查看'}</p>
          </button>`;
        }).join('');
      } else {
        body += `
          <button class="primary wide" data-act="newpost">分享此刻的想法</button>
          ${renderPostFeed(posts)}`;
      }
      content = body;
    }

    if (page === 'write') {
      const list = state.writeTab === '笔记' ? notes : posts.filter(x => x.type === state.writeTab);
      header = `<header class="bar">
        <h2>写作</h2>
        <button class="bar-text-btn" data-go="drafts">草稿 (${drafts.length})</button>
      </header>`;

      content = `
        <div class="tabs">
          ${['笔记', '书评', '讨论'].map(tab =>
            `<button data-tab="writeTab" data-value="${tab}" class="${state.writeTab === tab ? 'active' : ''}">${tab}</button>`
          ).join('')}
        </div>

        <div class="card">
          <h3 style="margin-top:0">${({ 笔记: '留下这一刻的感受', 书评: '写下你与一本书的相遇', 讨论: '把问题交给同路人' }[state.writeTab])}</h3>
          <p class="muted">${({ 笔记: '笔记默认私密保存在本地', 书评: '围绕整本书分享你的评价', 讨论: '带上章节，让书友安心加入' }[state.writeTab])}</p>
          <button class="primary wide" data-act="compose">新建${state.writeTab}</button>
        </div>

        <div class="section-header"><h2 class="section-title">我的${state.writeTab}</h2></div>
        ${list.length
          ? `<div class="list-panel">
              ${list.map((item, idx) => `<button class="listbtn" data-record-src="${state.writeTab === '笔记' ? 'notes' : 'posts'}" data-record-id="${item.id || idx}">
                <span class="listbtn-left">
                  <span>
                    <strong style="display:block;font-size:14px">${esc(item.title)}</strong>
                    <small class="muted">${esc((item.body || '').slice(0, 42))}</small>
                  </span>
                </span>
                <span class="listbtn-right">${esc(item.time || '')} ${ICONS.chevron}</span>
              </button>`).join('')}
            </div>`
          : `<div class="card"><p>这里会收好你写下的内容。</p><button class="secondary" data-act="compose">写下第一篇${state.writeTab}</button></div>`}

        <div class="section-header"><h2 class="section-title">写作灵感</h2></div>
        <div class="list-panel">
          ${['哪一句话让你停了下来？', '你想把这本书推荐给谁？', '如果故事有另一种结局，会怎样？'].map(prompt =>
            `<button class="listbtn" data-prompt="${esc(prompt)}">
              <span class="listbtn-left">${esc(prompt)}</span>
              <span class="listbtn-right">去写作 ${ICONS.chevron}</span>
            </button>`
          ).join('')}
        </div>`;
    }

    if (page === 'mine') {
      const savedCount = posts.filter(p => p.saved).length + collectedLists.length;
      header = `<header class="bar">
        <h2>我的</h2>
        <button class="icon-btn" data-go="settings" aria-label="设置">${ICONS.settings}</button>
      </header>`;

      content = `
        <div class="card">
          <div class="row">
            <div class="row-start">
              ${renderAvatar(profile.name, profile.avatar, false)}
              <div>
                <h3 style="margin:0 0 2px">${esc(profile.name)}</h3>
                <div class="muted">${esc(profile.bio)}</div>
              </div>
            </div>
            <button class="bar-text-btn" data-go="profile">编辑</button>
          </div>
          <div class="stats-row">
            <button class="stat-btn" data-go="history">
              <strong>128 小时</strong>
              <small>阅读时长</small>
            </button>
            <button class="stat-btn" data-go="bookmarks">
              <strong>${savedCount}</strong>
              <small>我的收藏</small>
            </button>
            <button class="stat-btn" data-go="notes">
              <strong>${notes.length}</strong>
              <small>阅读笔记</small>
            </button>
          </div>
        </div>

        <div class="list-panel">
          ${[
            ['notes', '我的笔记', `${notes.length} 篇`],
            ['myposts', '我的帖子', `${posts.filter(p => p.author === profile.name).length} 篇`],
            ['drafts', '草稿箱', `${drafts.length} 份`],
            ['bookmarks', '我的收藏', `${savedCount} 项`],
            ['messages', '消息通知', unreadCount > 0 ? `${unreadCount} 条未读` : ''],
            ['history', '阅读记录', `${readHistory.length} 本`],
            ['settings', '设置', '']
          ].map(([target, label, right]) => `<button class="listbtn" data-go="${target}">
            <span class="listbtn-left">${label}</span>
            <span class="listbtn-right">${esc(right)} ${ICONS.chevron}</span>
          </button>`).join('')}
        </div>`;
    }

    if (page === 'book') {
      const b = bookById(state.bookId);
      const status = shelfStatus(b.id);
      const bookPosts = posts.filter(p => p.bookId === b.id);
      header = renderBar('书籍详情', `<button class="bar-text-btn" data-act="openToc">目录</button>`);

      content = `
        <div style="text-align:center;padding:12px 0 8px">
          <img src="${b.cover}" alt="${esc(b.title)}" style="width:128px;height:178px;object-fit:cover;border-radius:8px;box-shadow:0 8px 20px rgba(38,41,37,0.18)">
          <h1 style="font-size:22px;margin:14px 0 4px">${esc(b.title)}</h1>
          <p class="muted" style="margin:0">${esc(b.author)} · ${esc(b.category)} · 演示章节 ${b.chapters.length} 章</p>
        </div>

        <div class="row" style="margin:14px 0 8px">
          <button class="primary" style="flex:1" data-act="readBook">${status === '在读' ? '继续阅读' : '开始阅读'}</button>
          <button class="secondary" style="flex:1" data-act="addbook">${status ? `已在书架 (${status})` : '加入想读'}</button>
        </div>

        <div class="list-panel">
          <button class="listbtn" data-act="openToc">
            <span class="listbtn-left">${ICONS.toc}<span>查看目录 (${b.chapters.length} 章)</span></span>
            <span class="listbtn-right">${ICONS.chevron}</span>
          </button>
          <button class="listbtn" data-go="discussion">
            <span class="listbtn-left">${ICONS.comment}<span>同书讨论 (${bookPosts.length})</span></span>
            <span class="listbtn-right">${ICONS.chevron}</span>
          </button>
          <button class="listbtn" data-act="markFinished">
            <span class="listbtn-left">标记为已读</span>
            <span class="listbtn-right">${status === '已读' ? '已读完' : '标记'} ${ICONS.chevron}</span>
          </button>
        </div>

        <div class="section-header"><h2 class="section-title">内容简介</h2></div>
        <p style="line-height:1.8;color:var(--ink-soft);margin:0 0 10px">${esc(b.desc)}</p>

        <div class="section-header"><h2 class="section-title">读者书评</h2></div>
        ${renderPostFeed(bookPosts.length ? bookPosts : posts.slice(0, 2))}`;
    }

    if (page === 'reader') {
      const b = bookById(state.bookId);
      const idx = Math.max(0, Math.min(b.chapters.length - 1, state.chapter - 1));
      const ch = b.chapters[idx];
      header = renderBar(b.title, `
        <button class="bar-text-btn" data-act="openToc">目录</button>
        <button class="bar-text-btn" data-go="readingSettings">Aa</button>
      `);

      content = `
        <p class="muted">交互演示文本 · 以下内容为概述与模拟片段，非书籍原文</p><div class="reader" style="font-size:${state.fontSize}px">
          <h2>${esc(ch.title)}</h2>
          ${ch.text.map(p => p === b.quote
            ? `<p id="anchor"><mark>${esc(p)}</mark></p>`
            : `<p>${esc(p)}</p>`).join('')}
        </div>

        <div class="card row" style="margin-top:16px">
          <button class="text-link" data-go="discussion">本章讨论 ›</button>
          <button class="text-link" data-act="notequote">摘录记笔记 ›</button>
        </div>

        <div class="floating">
          <button class="secondary" data-act="prevchapter">上一章</button>
          <button class="bar-text-btn" style="height:44px;flex:0 0 68px;border-radius:14px" data-act="openToc">目录</button>
          <button class="primary" data-act="nextchapter">下一章</button>
        </div>`;
    }

    if (page === 'discussion') {
      const b = bookById(state.bookId);
      const bookPosts = posts.filter(p => p.bookId === b.id);
      header = renderBar('同书讨论', `<button class="icon-btn" data-act="searchposts" aria-label="搜索帖子">${ICONS.search}</button>`);
      content = `
        <p class="muted">《${esc(b.title)}》 · 第${state.chapter}章</p>
        <button class="primary wide" data-act="newpost">发起讨论</button>
        ${renderPostFeed(bookPosts.length ? bookPosts : posts)}`;
    }

    if (page === 'post') {
      const p = postById(state.postId);
      const b = bookById(p.bookId);
      header = renderBar('帖子详情');
      content = `
        <div class="card">
          <div class="row">
            <div class="row-start">
              ${renderAvatar(p.author, p.avatar, true)}
              <div>
                <strong style="font-size:14px">${esc(p.author)}</strong>
                <div class="muted">${esc(p.time)}</div>
              </div>
            </div>
            <span class="post-tag" style="margin:0">${esc(p.type)}</span>
          </div>
          <h3 style="font-size:17px;margin:12px 0 6px">${esc(p.title)}</h3>
          <p class="muted" style="margin:0 0 8px">《${esc(b.title)}》 · 第${p.chapter}章</p>
          ${p.quote ? `<div class="quote">${esc(p.quote)}</div>` : ''}
          <p style="font-size:14px;color:var(--ink)">${esc(p.body)}</p>
          <div class="actions">
            <button class="${p.liked ? 'is-active' : ''}" data-act="like" data-post-id="${p.id}">
              ${p.liked ? ICONS.heartFill : ICONS.heart}
              <span>${p.liked ? '已赞' : '点赞'} (${p.likes})</span>
            </button>
            <button class="${p.saved ? 'is-active' : ''}" data-act="bookmark" data-post-id="${p.id}">
              ${p.saved ? ICONS.bookmarkFill : ICONS.bookmark}
              <span>${p.saved ? '已收藏' : '收藏'}</span>
            </button>
          </div>
        </div>

        <button class="secondary wide" data-act="returntext" data-book="${b.id}" data-chapter="${p.chapter}">回到引用原文</button>

        <div class="section-header"><h2 class="section-title">全部回复 (${p.replies.length})</h2></div>
        ${p.replies.length
          ? `<div class="list-panel">
              ${p.replies.map(r => `<div class="listbtn" style="display:block">
                <strong style="font-size:13px">${esc(r.author)}</strong>
                <p style="margin:4px 0 0;font-size:13px;color:var(--ink-soft)">${esc(r.text)}</p>
              </div>`).join('')}
            </div>`
          : `<p class="muted">还没有回复，来写下第一条回应吧。</p>`}

        <form id="replyForm" class="floating" style="margin-top:16px">
          <input name="reply" required placeholder="写下你的回复" style="margin:0;flex:1">
          <button class="primary" style="flex:0 0 74px" type="submit">发送</button>
        </form>`;
    }

    if (page === 'search') {
      header = renderBar('搜索');
      content = `
        <form id="searchForm" class="search-form">
          <div class="search-input-wrap">
            <span class="search-icon-in">${ICONS.search}</span>
            <input id="searchInput" name="q" type="search" value="${esc(state.query)}" placeholder="自由输入书名、作者或帖子关键词" autocomplete="off">
            ${state.query ? `<button type="button" class="clear-btn" data-act="clearSearch" aria-label="清空">${ICONS.close}</button>` : ''}
          </div>
          <button class="dark-btn" style="height:42px;padding:0 14px;border-radius:14px" type="submit">搜索</button>
        </form>

        <div class="tabs">
          ${['全部', '搜书', '搜帖子'].map(scope =>
            `<button data-tab="searchScope" data-value="${scope}" class="${state.searchScope === scope ? 'active' : ''}">${scope}</button>`
          ).join('')}
        </div>

        <div id="searchResults">${renderSearchResultsHtml()}</div>`;
    }

    if (page === 'editor') {
      const b = bookById(state.bookId);
      header = renderBar(`新建${state.editType}`, `<button class="bar-text-btn" data-act="saveDraft">存草稿</button>`);
      content = `
        <p class="muted">关联书籍：《${esc(b.title)}》 · 第${state.chapter}章</p>
        <input id="draftTitle" placeholder="${state.editType}标题" value="${esc(state.draftTitle)}">
        <textarea id="draftBody" placeholder="写下你此刻的想法……">${esc(state.draftBody)}</textarea>
        <div class="list-panel" style="margin:8px 0">
          <label class="listbtn" style="cursor:pointer">
            <span>包含剧透提醒</span>
            <input id="spoiler" class="checkbox-input" type="checkbox" ${state.spoiler ? 'checked' : ''}>
          </label>
        </div>
        <p class="notice">${state.editType === '笔记' ? '私密保存在本机，可随时再次编辑。' : '预览确认后将发布到书籍讨论区。'}</p>
        <button class="primary wide" data-act="preview">${state.editType === '笔记' ? '预览笔记' : '发布预览'}</button>`;
    }

    if (page === 'preview') {
      const b = bookById(state.bookId);
      header = renderBar(`预览${state.editType}`);
      content = `
        <div class="card">
          <p class="muted">《${esc(b.title)}》 · 第${state.chapter}章${state.spoiler ? ' · 含剧透' : ''}</p>
          <h3 style="font-size:18px;margin:8px 0">${esc(state.draftTitle)}</h3>
          <p style="white-space:pre-wrap;color:var(--ink)">${esc(state.draftBody)}</p>
        </div>
        <p class="notice">${state.editType === '笔记' ? '仅自己可见（保存在本地）' : '公开给同书书友'}</p>
        <button class="primary wide" data-act="publish">${state.editType === '笔记' ? '保存私密笔记' : '确认发布'}</button>
        <button class="secondary wide" data-act="back">返回编辑</button>`;
    }

    if (page === 'booklist') {
      const list = listById(state.listId);
      const listBooks = list.books.map(bookById);
      const isCollected = collectedLists.includes(list.id);
      header = renderBar(list.title);
      content = `
        <div class="card">
          <h3 style="margin-top:0">${esc(list.title)}</h3>
          <p class="muted">${esc(list.curator)}整理 · 共 ${listBooks.length} 本书</p>
          <p>${esc(list.desc)}</p>
        </div>
        <div class="list-panel">
          ${listBooks.map(b => `<button class="listbtn" data-book="${b.id}">
            <span class="listbtn-left">
              <img src="${b.cover}" alt="${esc(b.title)}" style="width:42px;height:58px;object-fit:cover;border-radius:5px;flex-shrink:0">
              <span>
                <strong style="display:block;font-size:14px">${esc(b.title)}</strong>
                <small class="muted">${esc(b.author)} · ${esc(b.category)}</small>
              </span>
            </span>
            <span class="listbtn-right">${ICONS.chevron}</span>
          </button>`).join('')}
        </div>
        <button class="${isCollected ? 'secondary' : 'primary'} wide" data-act="collectlist" data-list-id="${list.id}">
          ${isCollected ? '已收藏书单（点击取消）' : '收藏书单'}
        </button>`;
    }

    if (['notes', 'myposts', 'drafts'].includes(page)) {
      const titles = { notes: '我的笔记', myposts: '我的帖子', drafts: '草稿箱' };
      const data = page === 'notes'
        ? notes
        : page === 'myposts'
          ? posts.filter(p => p.author === profile.name)
          : drafts;
      header = renderBar(titles[page]);
      content = data.length
        ? `<div class="list-panel">
            ${data.map((item, i) => `<button class="listbtn" data-record-src="${page}" data-record-id="${item.id || i}">
              <span class="listbtn-left">
                <span>
                  <strong style="display:block;font-size:14px">${esc(item.title)}</strong>
                  <small class="muted">${esc(item.type)} · ${esc((item.body || '').slice(0, 48))}</small>
                </span>
              </span>
              <span class="listbtn-right">${ICONS.chevron}</span>
            </button>`).join('')}
          </div>`
        : `<div class="card"><p>这里还没有内容。</p><button class="primary" data-act="newnote">现在写一篇</button></div>`;
    }

    if (page === 'bookmarks') {
      const savedPosts = posts.filter(p => p.saved);
      const savedLists = BOOKLISTS.filter(l => collectedLists.includes(l.id));
      header = renderBar('我的收藏');
      content = `
        <div class="section-header"><h2 class="section-title">收藏的帖子 (${savedPosts.length})</h2></div>
        ${savedPosts.length ? renderPostFeed(savedPosts) : `<p class="muted">还没有收藏任何帖子。</p>`}
        <div class="section-header"><h2 class="section-title">收藏的书单 (${savedLists.length})</h2></div>
        ${savedLists.length
          ? `<div class="list-panel">
              ${savedLists.map(l => `<button class="listbtn" data-list="${l.id}">
                <span class="listbtn-left">${esc(l.title)}</span>
                <span class="listbtn-right">${l.books.length} 本书 ${ICONS.chevron}</span>
              </button>`).join('')}
            </div>`
          : `<p class="muted">还没有收藏任何书单。</p>`}`;
    }

    if (page === 'messages') {
      header = renderBar('消息通知');
      content = `<div class="list-panel">
        ${MESSAGES.map(m => `<button class="listbtn" data-act="openMessage" data-post-id="${m.postId}">
          <span class="listbtn-left">
            <span>
              <strong style="display:block;font-size:13px">${esc(m.text)}</strong>
              <small class="muted">${esc(m.time)}</small>
            </span>
          </span>
          <span class="listbtn-right">${ICONS.chevron}</span>
        </button>`).join('')}
      </div>`;
    }

    if (page === 'history') {
      header = renderBar('阅读记录');
      const items = readHistory.map(bookById);
      content = `<div class="list-panel">
        ${items.map(b => {
          const prog = progressMap[b.id] || { chapter: 1, pct: 15 };
          return `<button class="listbtn" data-book="${b.id}">
            <span class="listbtn-left">
              <img src="${b.cover}" alt="${esc(b.title)}" style="width:40px;height:56px;object-fit:cover;border-radius:4px;flex-shrink:0">
              <span>
                <strong style="display:block;font-size:14px">${esc(b.title)}</strong>
                <small class="muted">${esc(b.author)} · 第${prog.chapter}章 (${prog.pct}%)</small>
              </span>
            </span>
            <span class="listbtn-right">继续 ${ICONS.chevron}</span>
          </button>`;
        }).join('')}
      </div>`;
    }

    if (page === 'profile') {
      header = renderBar('编辑资料');
      content = `
        <form id="profileForm">
          <div style="text-align:center;margin:10px 0 14px">
            ${renderAvatar(profile.name, profile.avatar, false)}
          </div>
          <label class="muted">昵称</label>
          <input required minlength="2" value="${esc(profile.name)}" name="name">
          <label class="muted">个人简介</label>
          <textarea name="bio" style="min-height:110px">${esc(profile.bio)}</textarea>
          <button class="primary wide" type="submit">保存资料</button>
        </form>`;
    }

    if (page === 'settings') {
      header = renderBar('设置');
      content = `
        <div class="list-panel">
          <button class="listbtn" data-go="readingSettings">
            <span class="listbtn-left">阅读字号设置</span>
            <span class="listbtn-right">${state.fontSize}px ${ICONS.chevron}</span>
          </button>
          <button class="listbtn" data-go="terms">
            <span class="listbtn-left">协议与隐私说明</span>
            <span class="listbtn-right">${ICONS.chevron}</span>
          </button>
          <button class="listbtn" data-act="exitDesktop">
            <span class="listbtn-left">返回模拟桌面</span>
            <span class="listbtn-right">${ICONS.chevron}</span>
          </button>
          <button class="listbtn" data-act="logout">
            <span class="listbtn-left" style="color:var(--accent)">退出登录</span>
            <span class="listbtn-right">${ICONS.chevron}</span>
          </button>
        </div>`;
    }

    if (page === 'readingSettings') {
      header = renderBar('阅读显示');
      content = `
        <div class="section-header"><h2 class="section-title">正文字号 (<span id="fontSizeVal">${state.fontSize}</span>px)</h2></div>
        <input class="range" type="range" min="15" max="26" value="${state.fontSize}" id="fontsize">
        <div class="card" id="sample" style="font-size:${state.fontSize}px;font-family:Georgia,'Songti SC',serif;line-height:2">
          淡淡的光落在信纸上，文字慢慢清晰起来。
        </div>
        <button class="primary wide" data-act="back">完成</button>`;
    }

    if (page === 'terms') {
      header = renderBar('协议与隐私');
      content = `
        <div class="card">
          <h3 style="margin-top:0">拾页交互原型说明</h3>
          <p>本网页用于阅读与书友社区交互演示。你的笔记、草稿、书架状态、阅读进度与讨论回复均保存在当前浏览器的 localStorage 中。</p>
          <p>登录流程支持输入任意两个或更多字符快速进入体验。</p>
        </div>`;
    }

    app.innerHTML = `${renderStatus()}
      ${header}
      <div class="scroll ${hasNav ? '' : 'no-nav'}">${content}</div>
      ${hasNav ? renderNav() : ''}
      ${renderSheet()}`;
  }

  /* Live input handlers (search + editor + font slider) */
  app.addEventListener('compositionstart', e => {
    if (e.target.id === 'searchInput') isComposing = true;
  });

  app.addEventListener('compositionend', e => {
    if (e.target.id === 'searchInput') {
      isComposing = false;
      state.query = e.target.value;
      const box = document.getElementById('searchResults');
      if (box) box.innerHTML = renderSearchResultsHtml();
    }
  });

  app.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'searchInput') {
      state.query = t.value;
      if (!isComposing) {
        const box = document.getElementById('searchResults');
        if (box) box.innerHTML = renderSearchResultsHtml();
      }
      const wrap = t.closest('.search-input-wrap');
      const existingClear = wrap?.querySelector('.clear-btn');
      if (state.query && wrap && !existingClear) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'clear-btn';
        btn.dataset.act = 'clearSearch';
        btn.setAttribute('aria-label', '清空');
        btn.innerHTML = ICONS.close;
        wrap.appendChild(btn);
      } else if (!state.query && existingClear) {
        existingClear.remove();
      }
      return;
    }
    if (t.id === 'draftTitle') state.draftTitle = t.value;
    if (t.id === 'draftBody') state.draftBody = t.value;
    if (t.id === 'spoiler') state.spoiler = t.checked;
    if (t.id === 'fontsize') {
      state.fontSize = Number(t.value);
      saveAll();
      const sample = document.getElementById('sample');
      const val = document.getElementById('fontSizeVal');
      if (sample) sample.style.fontSize = state.fontSize + 'px';
      if (val) val.textContent = String(state.fontSize);
    }
  });

  /* Click event delegation */
  app.addEventListener('click', e => {
    const btn = e.target.closest('button, .sheet-backdrop');
    if (!btn) return;

    if (btn.classList.contains('sheet-backdrop')) {
      state.sheet = null;
      render();
      return;
    }

    if (btn.dataset.root) {
      root(btn.dataset.root);
      return;
    }
    if (btn.dataset.go) {
      if (btn.dataset.go === 'messages') {
        unreadCount = 0;
        saveAll();
      }
      go(btn.dataset.go);
      return;
    }
    if (btn.dataset.book && !btn.dataset.act) {
      state.bookId = btn.dataset.book;
      go('book');
      return;
    }
    if (btn.dataset.tab) {
      state[btn.dataset.tab] = btn.dataset.value;
      render();
      if (btn.dataset.tab === 'searchScope') {
        const input = document.getElementById('searchInput');
        if (input) input.focus();
      }
      return;
    }
    if (btn.dataset.list) {
      state.listId = btn.dataset.list;
      go('booklist');
      return;
    }
    if (btn.dataset.query) {
      state.query = btn.dataset.query;
      const input = document.getElementById('searchInput');
      if (input) input.value = state.query;
      const box = document.getElementById('searchResults');
      if (box) box.innerHTML = renderSearchResultsHtml();
      else render();
      return;
    }
    if (btn.dataset.prompt) {
      state.draftTitle = btn.dataset.prompt;
      state.draftBody = '';
      state.spoiler = false;
      state.editingId = null;
      state.editType = state.writeTab;
      go('editor');
      return;
    }
    if (btn.dataset.recordSrc) {
      const src = btn.dataset.recordSrc;
      const id = btn.dataset.recordId;
      const collection = src === 'notes' ? notes : src === 'drafts' ? drafts : posts;
      const item = collection.find((x, idx) => String(x.id || idx) === String(id));
      if (item) {
        if (src === 'myposts') {
          state.postId = item.id;
          go('post');
        } else {
          state.editType = item.type || '笔记';
          state.editingId = item.id || null;
          state.draftTitle = item.title;
          state.draftBody = item.body;
          state.spoiler = Boolean(item.spoiler);
          if (item.bookId) state.bookId = item.bookId;
          go('editor');
        }
      }
      return;
    }

    switch (btn.dataset.act) {
      case 'back':
        back();
        break;
      case 'launch':
        go('launch');
        break;
      case 'welcome':
        if (state.logged) {
          root('home');
        } else {
          go('login');
        }
        break;
      case 'exitDesktop':
        root('desktop');
        toast('已退出到模拟桌面');
        break;
      case 'system':
        toast('请点击「拾页」图标启动应用');
        break;
      case 'openHub':
        state.sheet = 'hub';
        render();
        break;
      case 'openToc':
        state.sheet = 'toc';
        render();
        break;
      case 'closeSheet':
        state.sheet = null;
        render();
        break;
      case 'goPage':
        go(btn.dataset.target);
        break;
      case 'jumpChapter': {
        const ch = Number(btn.dataset.chapter) || 1;
        state.sheet = null;
        if (page === 'reader') {
          state.chapter = ch;
          const b = bookById(state.bookId);
          progressMap[b.id] = { chapter: ch, pct: Math.min(100, Math.round((ch / b.chapters.length) * 100)) };
          saveAll();
          render();
          const sc = document.querySelector('.scroll');
          if (sc) sc.scrollTop = 0;
        } else {
          openReader(state.bookId, ch);
        }
        break;
      }
      case 'search':
        state.query = '';
        state.searchScope = '全部';
        go('search');
        requestAnimationFrame(() => document.getElementById('searchInput')?.focus());
        break;
      case 'clearSearch':
        state.query = '';
        render();
        requestAnimationFrame(() => document.getElementById('searchInput')?.focus());
        break;
      case 'searchposts':
        state.query = '';
        state.searchScope = '搜帖子';
        go('search');
        requestAnimationFrame(() => document.getElementById('searchInput')?.focus());
        break;
      case 'readCurrent':
        openReader(state.currentBookId);
        break;
      case 'readBook':
        openReader(state.bookId);
        break;
      case 'rotateRec':
        state.recOffset = (state.recOffset + 3) % BOOKS.length;
        render();
        toast('已为你换一组书籍');
        break;
      case 'moreLists':
        state.discoverTab = '书单';
        root('discover');
        break;
      case 'toggleChapterFilter':
        state.onlyChapter = !state.onlyChapter;
        render();
        break;
      case 'prevchapter': {
        if (state.chapter <= 1) {
          toast('已经是第一章');
        } else {
          state.chapter -= 1;
          const b = bookById(state.bookId);
          progressMap[b.id] = { chapter: state.chapter, pct: Math.min(100, Math.round((state.chapter / b.chapters.length) * 100)) };
          saveAll();
          render();
          document.querySelector('.scroll')?.scrollTo(0, 0);
        }
        break;
      }
      case 'nextchapter': {
        const b = bookById(state.bookId);
        if (state.chapter >= b.chapters.length) {
          toast('已读完本书当前全部章节');
        } else {
          state.chapter += 1;
          progressMap[b.id] = { chapter: state.chapter, pct: Math.min(100, Math.round((state.chapter / b.chapters.length) * 100)) };
          saveAll();
          render();
          document.querySelector('.scroll')?.scrollTo(0, 0);
        }
        break;
      }
      case 'post':
        state.postId = btn.dataset.postId;
        go('post');
        break;
      case 'openMessage':
        unreadCount = Math.max(0, unreadCount - 1);
        saveAll();
        state.postId = btn.dataset.postId;
        go('post');
        break;
      case 'like': {
        const p = postById(btn.dataset.postId);
        p.liked = !p.liked;
        p.likes += p.liked ? 1 : -1;
        saveAll();
        const sc = document.querySelector('.scroll')?.scrollTop || 0;
        render();
        requestAnimationFrame(() => {
          const el = document.querySelector('.scroll');
          if (el) el.scrollTop = sc;
        });
        break;
      }
      case 'bookmark': {
        const p = postById(btn.dataset.postId);
        p.saved = !p.saved;
        saveAll();
        const sc = document.querySelector('.scroll')?.scrollTop || 0;
        render();
        requestAnimationFrame(() => {
          const el = document.querySelector('.scroll');
          if (el) el.scrollTop = sc;
        });
        toast(p.saved ? '已加入我的收藏' : '已取消收藏');
        break;
      }
      case 'postmenu': {
        const p = postById(btn.dataset.postId);
        p.saved = !p.saved;
        saveAll();
        toast(p.saved ? '已收藏这条讨论' : '已从收藏移除');
        break;
      }
      case 'returntext':
        openReader(btn.dataset.book, Number(btn.dataset.chapter) || 1);
        requestAnimationFrame(() => document.getElementById('anchor')?.scrollIntoView({ block: 'center' }));
        break;
      case 'compose':
        state.editType = state.writeTab;
        state.editingId = null;
        state.draftTitle = '';
        state.draftBody = '';
        state.spoiler = false;
        go('editor');
        break;
      case 'newpost':
        state.editType = '讨论';
        state.editingId = null;
        state.draftTitle = '';
        state.draftBody = '';
        state.spoiler = false;
        go('editor');
        break;
      case 'newnote':
        state.editType = '笔记';
        state.editingId = null;
        state.draftTitle = '';
        state.draftBody = '';
        state.spoiler = false;
        go('editor');
        break;
      case 'notequote': {
        const b = bookById(state.bookId);
        state.editType = '笔记';
        state.editingId = null;
        state.draftTitle = `《${b.title}》第${state.chapter}章笔记`;
        state.draftBody = `「${b.quote}」\n\n`;
        state.spoiler = false;
        go('editor');
        break;
      }
      case 'saveDraft': {
        const item = {
          id: state.editingId || 'd_' + Date.now(),
          type: state.editType,
          bookId: state.bookId,
          chapter: state.chapter,
          title: state.draftTitle.trim() || '未命名草稿',
          body: state.draftBody,
          spoiler: state.spoiler,
          time: '刚刚保存'
        };
        drafts = [item, ...drafts.filter(x => x.id !== item.id)];
        saveAll();
        toast('草稿已保存在本地');
        break;
      }
      case 'preview':
        if (!state.draftTitle.trim() || !state.draftBody.trim()) {
          toast('请先填写标题和正文内容');
        } else {
          go('preview');
        }
        break;
      case 'publish': {
        const nowId = 'u_' + Date.now();
        if (state.editType === '笔记') {
          const noteItem = {
            id: state.editingId || nowId,
            type: '笔记',
            bookId: state.bookId,
            chapter: state.chapter,
            title: state.draftTitle.trim(),
            body: state.draftBody.trim(),
            spoiler: state.spoiler,
            time: '刚刚'
          };
          notes = [noteItem, ...notes.filter(x => x.id !== noteItem.id)];
          drafts = drafts.filter(x => x.id !== state.editingId);
          saveAll();
          state.writeTab = '笔记';
          root('write');
          toast('私密笔记已保存');
        } else {
          const postItem = {
            id: nowId,
            type: state.editType,
            author: profile.name,
            avatar: profile.avatar,
            time: '刚刚',
            bookId: state.bookId,
            chapter: state.chapter,
            title: state.draftTitle.trim(),
            body: state.draftBody.trim(),
            quote: '',
            likes: 1,
            liked: true,
            saved: false,
            replies: []
          };
          posts = [postItem, ...posts];
          drafts = drafts.filter(x => x.id !== state.editingId);
          saveAll();
          state.postId = postItem.id;
          go('post');
          toast('发布成功');
        }
        break;
      }
      case 'addbook': {
        const cur = shelfStatus(state.bookId);
        if (cur) {
          state.shelfTab = cur;
          root('shelf');
          toast(`《${bookById(state.bookId).title}》已在「${cur}」书架`);
        } else {
          setShelfStatus(state.bookId, '想读');
          render();
          toast('已加入想读书架（本地保存）');
        }
        break;
      }
      case 'markFinished':
        setShelfStatus(state.bookId, '已读');
        render();
        toast('已标记为已读');
        break;
      case 'collectlist': {
        const lid = btn.dataset.listId;
        if (collectedLists.includes(lid)) {
          collectedLists = collectedLists.filter(x => x !== lid);
          toast('已取消收藏书单');
        } else {
          collectedLists.push(lid);
          toast('书单已收藏');
        }
        saveAll();
        render();
        break;
      }
      case 'sendcode':
        toast('演示验证码：123456');
        break;
      case 'code':
        go('code');
        break;
      case 'logout':
        state.logged = false;
        saveAll();
        root('login');
        toast('已退出登录');
        break;
    }
  });

  /* Form submit handlers */
  app.addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);

    if (form.id === 'loginForm') {
      const name = String(fd.get('account') || '').trim();
      if (Array.from(name).length < 2) {
        toast('请输入至少两个字符');
        return;
      }
      profile.name = name;
      state.logged = true;
      saveAll();
      root('home');
      toast(`欢迎回来，${name}`);
      return;
    }

    if (form.id === 'codeLoginForm') {
      state.logged = true;
      saveAll();
      root('home');
      toast('登录成功');
      return;
    }

    if (form.id === 'searchForm') {
      state.query = String(fd.get('q') || '').trim();
      const box = document.getElementById('searchResults');
      if (box) box.innerHTML = renderSearchResultsHtml();
      return;
    }

    if (form.id === 'replyForm') {
      const text = String(fd.get('reply') || '').trim();
      if (!text) return;
      const p = postById(state.postId);
      p.replies.push({ author: profile.name, text });
      saveAll();
      render();
      requestAnimationFrame(() => {
        const sc = document.querySelector('.scroll');
        if (sc) sc.scrollTop = sc.scrollHeight;
      });
      toast('回复已发送');
      return;
    }

    if (form.id === 'profileForm') {
      const name = String(fd.get('name') || '').trim();
      const bio = String(fd.get('bio') || '').trim();
      if (Array.from(name).length < 2) {
        toast('昵称至少需要两个字');
        return;
      }
      profile.name = name;
      profile.bio = bio || profile.bio;
      saveAll();
      back();
      toast('资料已保存');
    }
  });

  // Public showcase links open the requested screen without a login detour.
  const showcaseRoutes = { home: 'home', library: 'shelf', profile: 'mine', discover: 'discover', write: 'write', search: 'search', drafts: 'drafts', shortcuts: 'home' };
  function applyShowcaseRoute() {
    const requested = new URLSearchParams(location.search).get('screen');
    if (!Object.prototype.hasOwnProperty.call(showcaseRoutes, requested)) return false;
    page = showcaseRoutes[requested];
    stack = [];
    state.sheet = requested === 'shortcuts' ? 'hub' : null;
    return true;
  }
  applyShowcaseRoute();
  render();
})();
