/*
 * 论坛内容文件：修改帖子文字、昵称、点赞数、评论和配图时，只编辑这个文件。
 * image 使用相对于 index.html 的路径；没有配图时写 null。
 * Word 原文中没有填写点赞数的帖子暂以 0 显示。
 */
window.FORUM_DATA = {
  "title": "白塔论坛",
  "subtitle": "内部 · 实时动态",
  "posts": [
    {
      "id": 1,
      "author": "sugarplum",
      "body": "我草喂，上次测试被划到 A 级了，还能接 B 级的任务吗，我看这 A 级任务单有点怕……",
      "likes": 6,
      "comments": [
        {
          "author": "dearjune",
          "text": "可以，右上角按等级筛选能出来的就是能接的，系统不会主动推送低等级的"
        },
        {
          "author": "soft",
          "text": "可以往下划划找点没那么难的，别抢低级的了，本来低级能拿积分的地方就少"
        },
        {
          "author": "sugarplum",
          "text": "T T…我知道的"
        }
      ],
      "handle": "@sugarplum",
      "time": "刚刚",
      "image": null
    },
    {
      "id": 2,
      "author": "lazy",
      "body": "想出塔，精神调控器有人换过吗？好用吗？",
      "likes": 18,
      "comments": [
        {
          "author": "hotsummer",
          "text": "挺好用的，使用指南很清晰，但是一个中级的只能顶 3 天"
        },
        {
          "author": "catcard",
          "text": "建议可以攒攒积分换个个人便携的，虽然续航不行但好在在外面也能充电"
        }
      ],
      "handle": "@lazy",
      "time": "刚刚",
      "image": null
    },
    {
      "id": 3,
      "author": "cheer",
      "body": "我将全职在家研究这个兰猫",
      "likes": 67,
      "comments": [
        {
          "author": "harm",
          "text": "好有品"
        },
        {
          "author": "33ccqhh",
          "text": "上次跟他俩一起出任务好酥糊，他俩谈着恋爱就把任务搞完了，我就在后面舔舔包嘿嘿"
        },
        {
          "author": "cold",
          "text": "全联盟最会生会养之母父"
        }
      ],
      "handle": "@cheer",
      "time": "刚刚",
      "image": null
    },
    {
      "id": 4,
      "author": "blue",
      "body": "suk 跟谁一起回来的啊？都没走正门，刷的权限卡通道",
      "likes": 2,
      "comments": [
        {
          "author": "hotsummer",
          "text": "谁啊，居然让全联盟最不耍大牌之人使用了大牌"
        }
      ],
      "handle": "@blue",
      "time": "刚刚",
      "image": null
    },
    {
      "id": 5,
      "author": "musicode",
      "body": "白塔还能跳级啊？刚去管理部那边交付，旁边有个没见过的人和管理员聊，听见他说“我还得从 C 级开始吗？”管理员说“等审批下来才能给你 S 级权限，这两天你先刷 suk 的权限卡”",
      "image": "images/post-musicode.jpg",
      "likes": 16,
      "comments": [
        {
          "author": "egg",
          "text": "蹲"
        },
        {
          "author": "moonkiss",
          "text": "啥意思"
        },
        {
          "author": "cyyyy",
          "text": "可能是其他塔转过来的，积分也跟着转了"
        },
        {
          "author": "yuna",
          "text": "S 级还转塔啊，有点帅"
        },
        {
          "author": "harm",
          "text": "呃……我有句话不知当讲不当讲，有点幻视……谁懂"
        },
        {
          "author": "tomato",
          "text": "我不敢说"
        },
        {
          "author": "dearjune",
          "text": "卧槽这白小纯吧"
        }
      ],
      "handle": "@musicode",
      "time": "刚刚"
    },
    {
      "id": 6,
      "author": "imood",
      "body": "纯皇回来了",
      "likes": 23,
      "handle": "@imood",
      "time": "刚刚",
      "image": null,
      "comments": []
    },
    {
      "id": 7,
      "author": "somesnow",
      "body": "白小纯回来了",
      "likes": 11,
      "handle": "@somesnow",
      "time": "刚刚",
      "image": null,
      "comments": []
    },
    {
      "id": 8,
      "author": "cheery",
      "body": "bxc 跟 suk 一起回来的，此为家产一胜",
      "likes": 3,
      "handle": "@cheery",
      "time": "刚刚",
      "image": null,
      "comments": []
    },
    {
      "id": 9,
      "author": "orange",
      "body": "昨天 zhs 提前结束任务是去接 bxc 了吧",
      "likes": 1,
      "handle": "@orange",
      "time": "刚刚",
      "image": null,
      "comments": []
    },
    {
      "id": 10,
      "author": "sugarplum",
      "body": "白小纯是谁啊？",
      "likes": 3,
      "comments": [
        {
          "author": "exsize",
          "text": "纯皇"
        },
        {
          "author": "luvletters",
          "text": "之前我们塔比较少见的男向导，后来因为一些事被发配了，不知道怎么又回来了"
        },
        {
          "author": "sugarplum",
          "text": "因为什么事啊 🧐"
        },
        {
          "author": "luvletters",
          "text": "不敢说，怕等会管理员出来降下神罚了"
        },
        {
          "author": "milky",
          "text": "白塔任务积分榜第六"
        }
      ],
      "handle": "@sugarplum",
      "time": "刚刚",
      "image": null
    },
    {
      "id": 11,
      "author": "soft",
      "body": "我最爱的纯家大院又恢复更新了\n好像又年轻了两岁",
      "likes": 19,
      "comments": [
        {
          "author": "honey",
          "text": "dnys"
        },
        {
          "author": "pen",
          "text": "dnys"
        },
        {
          "author": "chaos",
          "text": "dnys，想到了当年下注押 zhs 的 100，最后也没开盘，钱也没退……"
        }
      ],
      "handle": "@soft",
      "time": "刚刚",
      "image": null
    },
    {
      "id": 12,
      "author": "soso",
      "body": "那件事之后 bxc 去哪了啊？那之后就没听过他消息了",
      "likes": 2,
      "comments": [
        {
          "author": "exsize",
          "text": "换了个名字去别的塔了"
        },
        {
          "author": "dududu",
          "text": "去做老本行了"
        },
        {
          "author": "asas",
          "text": "出外务。他这两年真接了挺多任务的，现在任务积分榜第六皮下就是他"
        }
      ],
      "handle": "@soso",
      "time": "刚刚",
      "image": null
    },
    {
      "id": 13,
      "author": "bcbc",
      "body": "放生一张纯妹在隔壁授勋的直拍\n（一张照片）",
      "likes": 22,
      "handle": "@bcbc",
      "time": "刚刚",
      "image": null,
      "comments": []
    },
    {
      "id": 14,
      "author": "blurry",
      "body": "刷到一张纯妹的偷拍视角，好伤心，我妹妹猪怎么变成男的了     😭\n附一张我小猪妹早期图",
      "image": "images/post-blurry.jpg",
      "likes": 19,
      "handle": "@blurry",
      "time": "刚刚",
      "comments": []
    },
    {
      "id": 15,
      "author": "melon",
      "body": "他回来几天了吧，前几天 mjc 发的朋友圈照片里有个侧身就是 bxc 吧",
      "likes": 7,
      "handle": "@melon",
      "time": "刚刚",
      "image": null,
      "comments": []
    },
    {
      "id": 16,
      "author": "kks",
      "body": "今天的论坛我怎么看不懂了？\n白小纯是谁？跟 3       C 素啥关系啊？",
      "likes": 59,
      "comments": [
        {
          "author": "33ccqhh",
          "text": "我们酸西这也要避嫌吗"
        },
        {
          "author": "molly",
          "text": "谁还记得当年 bxc 刚来那会被叫 3C 之子、3su 之子"
        },
        {
          "author": "catcard",
          "text": "老父变前夫"
        },
        {
          "author": "molly",
          "text": "未必是前夫"
        },
        {
          "author": "dududu",
          "text": "白小纯是 21 级进塔的，第一次评级 A 级向导，后来测试作战考核评价是作战能力堪比 A 级哨兵，总评级是 A+，所以一开始就接接外务，最后一次任务过程中受伤被曝出病例写的是流产，同时被曝出来的还有他进塔前的网黄账号。当时他和塔里几个哨兵的关系很微妙，所以当时都在涛孩子是谁的"
        },
        {
          "author": "speed",
          "text": "我知道他和 zhs、suk 走得很近，还有谁吗？"
        },
        {
          "author": "nanami",
          "text": "最重要的 bxc 当时 17 岁怎么没人说"
        },
        {
          "author": "milkywayz",
          "text": "卧槽未成年吗？"
        },
        {
          "author": "dududu",
          "text": "对"
        },
        {
          "author": "bloom",
          "text": "wc 这谁敢承认孩子是自己的"
        },
        {
          "author": "luvletters",
          "text": "所以这是未解之谜"
        },
        {
          "author": "kks",
          "text": "不是，等下，他出任务流产的时候还是未成年，进塔之前是网黄？？？"
        },
        {
          "author": "weekend",
          "text": "en……其实巧克力棒这人挺可怜的，被福利院收容，没想到福利院是个魔窟……，要不是 suk 出任务发现他已经觉醒了给他带回来，还不知道会怎么样……"
        }
      ],
      "handle": "@kks",
      "time": "刚刚",
      "image": null
    },
    {
      "id": 17,
      "author": "nobodyknowsme",
      "body": "求白小纯网黄视频",
      "likes": 1,
      "comments": [
        {
          "author": "luvletters",
          "text": "nb，suk 有"
        }
      ],
      "handle": "@nobodyknowsme",
      "time": "刚刚",
      "image": null
    },
    {
      "id": 18,
      "author": "juicy",
      "body": "想看 bxc 网黄视频 dm 我呀，我家赛级小公狗嘿嘿",
      "image": "images/post-juicy.jpg",
      "likes": 2,
      "handle": "@juicy",
      "time": "刚刚",
      "comments": []
    },
    {
      "id": 19,
      "author": "mid",
      "body": "白小纯回来干啥啊",
      "likes": 0,
      "handle": "@mid",
      "time": "刚刚",
      "image": null,
      "comments": []
    },
    {
      "id": 20,
      "author": "line",
      "body": "谁懂打开论坛一串已删除的救赎感",
      "likes": 5,
      "handle": "@line",
      "time": "刚刚",
      "image": null,
      "comments": []
    },
    {
      "id": 21,
      "author": "lost",
      "body": "管理员发力了",
      "likes": 3,
      "handle": "@lost",
      "time": "刚刚",
      "image": null,
      "comments": []
    },
    {
      "id": 22,
      "author": "apple",
      "body": "商店的巧克力棒一直是那三种口味，人外面都出 800 种限定了",
      "likes": 0,
      "handle": "@apple",
      "time": "刚刚",
      "image": null,
      "comments": []
    },
    {
      "id": 23,
      "author": "apple",
      "body": "啥意思，我就说一句商店的巧克力棒怎么被删帖了？这也不让吐槽？",
      "likes": 0,
      "comments": [
        {
          "author": "gxx",
          "text": "被误伤了吧，鑫哥酒神敏敏肌中"
        }
      ],
      "handle": "@apple",
      "time": "刚刚",
      "image": null
    },
    {
      "id": 24,
      "author": "honey",
      "body": "熟悉的味道回来了，zxjqq 小猪手发力中",
      "likes": 7,
      "comments": [
        {
          "author": "honey",
          "text": "别删了呗"
        }
      ],
      "handle": "@honey",
      "time": "刚刚",
      "image": null
    },
    {
      "id": 25,
      "author": "base",
      "body": "好像没人说，巧克力棒当初隐瞒未成年怀孕，意外流产后以外务之名被发配，是 justine 陪他一起转的",
      "likes": 17,
      "comments": [
        {
          "author": "blurry",
          "text": "我最爱的闺蜜组   😭"
        },
        {
          "author": "chaos",
          "text": "我也关注到了，不知道为啥没人在意这件事，其实 justine 也是 A"
        }
      ],
      "handle": "@base",
      "time": "刚刚",
      "image": null
    }
  ]
};
