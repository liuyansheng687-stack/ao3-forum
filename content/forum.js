/*
 * 论坛内容文件：修改帖子文字、昵称、点赞数、评论和配图时，只编辑这个文件。
 * image 使用相对于 index.html 的路径；没有配图时写 null。
 */
window.FORUM_DATA = {
  title: "白塔论坛",
  subtitle: "内部 · 实时动态",
  posts: [
    {
      id: 1,
      author: "base",
      handle: "@base",
      time: "刚刚",
      body: "好像没人说，巧克力棒当初隐瞒未成年怀孕，意外流产后以外务之名被发配，是justine陪他一起转的",
      image: null,
      likes: 17,
      comments: [
        { author: "blurry", text: "我最爱的闺蜜组😭" },
        { author: "chaos", text: "我也关注到了，不知道为啥没人在意这件事，其实justine也是A" }
      ],
      deleteOnOpen: true
    },
    {
      id: 2,
      author: "honey",
      handle: "@honey",
      time: "刚刚",
      body: "熟悉的味道回来了，zxjqq小猪手发力中",
      image: null,
      likes: 7,
      comments: [
        { author: "honey", text: "别删了呗" }
      ]
    },
    {
      id: 3,
      author: "apple",
      handle: "@apple",
      time: "刚刚",
      body: "啥意思，我就说一句商店的巧克力棒怎么被删帖了？这也不让吐槽？",
      image: null,
      likes: 0,
      comments: [
        { author: "gxx", text: "被误伤了吧，鑫哥酒神敏敏肌中" }
      ]
    },
    {
      id: 4,
      author: "apple",
      handle: "@apple",
      time: "刚刚",
      body: "商店的巧克力棒一直是那三种口味，人外面都出800种限定了",
      image: null,
      likes: 0,
      comments: [],
      deleteOnOpen: true
    },
    {
      id: 5,
      author: "lost",
      handle: "@lost",
      time: "刚刚",
      body: "管理员发力了",
      image: null,
      likes: 3,
      comments: []
    },
    {
      id: 6,
      author: "line",
      handle: "@line",
      time: "刚刚",
      body: "谁懂打开论坛一串已删除的救赎感",
      image: null,
      likes: 5,
      comments: []
    },
    {
      id: 7,
      author: "mid",
      handle: "@mid",
      time: "刚刚",
      body: "白小纯回来干啥啊",
      image: null,
      likes: 0,
      comments: []
    },
        {
      id: 24,
      author: "nobodyknowsme",
      handle: "@nobodyknowsme",
      time: "刚刚",
      body: "求白小纯网黄视频",
      image: null,
      likes: 1,
      comments: [
        { author: "luvletters", text: "nb，suk有" }
      ],
           deleteOnOpen: true
    },
    {
      id: 25,
      author: "juicy",
      handle: "@juicy",
      time: "刚刚",
      body: "想看bxc网黄视频dm我呀，我家赛级小公狗嘿嘿",
      image: null,
      likes: 2,
      comments: [],
      deleteOnOpen: true
    },
    {
      id: 8,
      author: "kks",
      handle: "@kks",
      time: "刚刚",
      body: "今天的论坛我怎么看不懂了？\n白小纯是谁？跟3C素啥关系啊？",
      image: null,
      likes: 59,
      comments: [
        { author: "33ccqhh", text: "我们酸西这也要避嫌吗" },
        { author: "molly", text: "谁还记得当年bxc刚来那会被叫3C之子、3su之子" },
        { author: "catcard", text: "老父变前夫" },
        { author: "molly", text: "未必是前夫" },
        { author: "dududu", text: "白小纯是三年前进塔的，第一次评级A级向导，后来测试作战考核评价是作战能力堪比A级哨兵，总评级是A+，所以一开始就接外务，最后一次任务过程中受伤被曝出病例写的是流产，同时被曝出来的还有他进塔前的网黄账号。当时他和塔里几个哨兵的关系很微妙，所以当时都在涛孩子是谁的" },
        { author: "speed", text: "我知道他和zhs、suk走得很近，还有谁吗？" },
        { author: "nanami", text: "最重要的bxc当时17岁怎么没人说" },
        { author: "milkywayz", text: "卧槽未成年吗？" },
        { author: "dududu", text: "对" },
        { author: "bloom", text: "wc 这谁敢承认孩子是自己的" },
        { author: "luvletters", text: "所以这是未解之谜" },
        { author: "kks", text: "不是，等下，他出任务流产的时候还是未成年，进塔之前是网黄？？？" },
        { author: "weekend", text: "en……其实巧克力棒这人挺可怜的，还没觉醒的时候就被福利院收容，没想到福利院是个魔窟……，要不是suk出任务发现他已经觉醒了给他带回来，还不知道会怎么样……" }
      ],
      deleteOnOpen: true
    },
    {
      id: 9,
      author: "melon",
      handle: "@melon",
      time: "刚刚",
      body: "他回来几天了吧，前几天mjc发的朋友圈照片里有个侧身就是bxc吧",
      image: null,
      likes: 7,
      comments: []
    },
    {
      id: 10,
      author: "blurry",
      handle: "@blurry",
      time: "刚刚",
      body: "刷到一张纯妹的偷拍视角，好伤心，我妹妹猪怎么变成男的了😭",
      image: "images/post10.jpeg",
      likes: 19,
      comments: []
    },
    {
      id: 11,
      author: "bcbc",
      handle: "@bcbc",
      time: "刚刚",
      body: "放生一张纯妹在隔壁授勋的直拍",
      image: "images/post11.jpeg",
      likes: 22,
      comments: []
    },
    {
      id: 12,
      author: "soso",
      handle: "@soso",
      time: "刚刚",
      body: "那件事之后bxc去哪了啊？那之后就没听过他消息了",
      image: null,
      likes: 2,
      comments: [
        { author: "exsize", text: "换了个名字去别的塔了" },
        { author: "dududu", text: "去做老本行了" },
        { author: "asas", text: "出外务。他这两年真接了挺多任务的，现在任务积分榜第六皮下就是他" }
      ],
      deleteOnOpen: true
    },
    {
      id: 13,
      author: "soft",
      handle: "@soft",
      time: "刚刚",
      body: "我最爱的纯家大院又恢复更新了\n好像又年轻了两岁",
      image: null,
      likes: 19,
      comments: [
        { author: "honey", text: "dnys" },
        { author: "pen", text: "dnys" },
        { author: "chaos", text: "dnys，想到了当年下注押zhs的100，最后也没开盘，钱也没退……" }
      ]
    },
    {
      id: 14,
      author: "sugarplum",
      handle: "@sugarplum",
      time: "刚刚",
      body: "白小纯是谁啊？",
      image: null,
      likes: 3,
      comments: [
        { author: "exsize", text: "纯皇" },
        { author: "luvletters", text: "之前我们塔比较少见的男向导，后来因为一些事被发配了，不知道怎么又回来了" },
        { author: "sugarplum", text: "因为什么事啊🧐" },
        { author: "luvletters", text: "不敢说，怕等会管理员出来降下神罚了" },
        { author: "milky", text: "白塔任务积分榜第六" }
      ]
    },
    {
      id: 15,
      author: "orange",
      handle: "@orange",
      time: "刚刚",
      body: "昨天zhs提前结束任务是去接bxc了吧",
      image: null,
      likes: 1,
      comments: []
    },
    {
      id: 16,
      author: "cheery",
      handle: "@cheery",
      time: "刚刚",
      body: "bxc跟suk一起回来的，此为家产一胜",
      image: null,
      likes: 3,
      comments: [],
      deleteOnOpen: true
    },
    {
      id: 17,
      author: "somesnow",
      handle: "@somesnow",
      time: "刚刚",
      body: "白小纯回来了",
      image: null,
      likes: 11,
      comments: [],
      deleteOnOpen: true
    },
    {
      id: 18,
      author: "imood",
      handle: "@imood",
      time: "刚刚",
      body: "纯皇回来了",
      image: null,
      likes: 23,
      comments: [],
      deleteOnOpen: true
    },
    {
      id: 19,
      author: "musicode",
      handle: "@musicode",
      time: "刚刚",
      body: "白塔还能跳级啊？刚去管理部那边交付，旁边有个没见过的人和管理员聊，听见他说“我还得从C级开始吗？”管理员说“等审批下来才能给你S级权限，这两天你先刷suk的权限卡”",
      image: "images/post19.jpeg",
      likes: 16,
      comments: [
        { author: "egg", text: "蹲" },
        { author: "moonkiss", text: "啥意思" },
        { author: "cyyyy", text: "可能是其他塔转过来的，积分也跟着转了" },
        { author: "yuna", text: "S级还转塔啊，有点帅" },
        { author: "harm", text: "呃……我有句话不知当讲不当讲，有点幻视……谁懂" },
        { author: "tomato", text: "我不敢说" },
        { author: "dearjune", text: "卧槽这白小纯吧" }
      ]
    },
    {
      id: 20,
      author: "blue",
      handle: "@blue",
      time: "刚刚",
      body: "suk跟谁一起回来的啊？都没走正门，刷的权限卡通道",
      image: null,
      likes: 2,
      comments: [
        { author: "hotsummer", text: "谁啊，居然让全联盟最不耍大牌之人使用了大牌" }
      ]
    },
    {
      id: 21,
      author: "cheer",
      handle: "@cheer",
      time: "刚刚",
      body: "我将全职在家研究这个兰猫",
      image: null,
      likes: 67,
      comments: [
        { author: "harm", text: "好有品" },
        { author: "33ccqhh", text: "上次跟他俩一起出任务好酥糊，他俩谈着恋爱就把任务搞完了，我就在后面舔舔包嘿嘿" },
        { author: "cold", text: "全联盟最会生会养之母父" }
      ]
    },
    {
      id: 22,
      author: "lazy",
      handle: "@lazy",
      time: "刚刚",
      body: "想出塔，精神调控器有人换过吗？好用吗？",
      image: null,
      likes: 18,
      comments: [
        { author: "hotsummer", text: "挺好用的，使用指南很清晰，但是一个中级的只能顶3天" },
        { author: "catcard", text: "建议可以攒攒积分换个个人便携的，虽然续航不行但好在在外面也能充电" }
      ]
    },
    {
      id: 23,
      author: "sugarplum",
      handle: "@sugarplum",
      time: "刚刚",
      body: "我草喂，上次测试被划到A级了，还能接B级的任务吗，我看这A级任务单有点怕……",
      image: null,
      likes: 6,
      comments: [
        { author: "dearjune", text: "可以，右上角按等级筛选能出来的就是能接的，系统不会主动推送低等级的" },
        { author: "soft", text: "可以往下划划找点没那么难的，别抢低级的了，本来低级能拿积分的地方就少" },
        { author: "sugarplum", text: "T T…我知道的" }
      ]
    }
   ].reverse()
};
