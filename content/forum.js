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
      author: "azzzzz",
      handle: "@azzzzz",
      time: "刚刚",
      body: "论多大背景能在白塔跳级？今天去四楼办事，遇见一个没见过的男生在跟管理员聊，听见他说“我还得从1级开始做吗？”管理员特别温柔的说“给你直接升到3级，等审批下来应该能给你个干部级权限”",
      image: "images/post1.jpeg",
      likes: 4,
      comments: [
        "这新生挺帅的，什么等级啊",
        "好帅啊",
        "呃，我有句话不知当讲不当讲，有点幻视……",
        "卧槽这白小纯吧"
      ]
    },
    {
      id: 2,
      author: "qqzlty",
      handle: "@qqzlty",
      time: "刚刚",
      body: "白小纯回来了，跟 suk 一起回来的，刚才看他俩去四楼办公室了",
      image: null,
      likes: 29,
      comments: [
        { author: "用户 1", text: "卧槽牛逼" },
        { author: "用户 2", text: "真回来了啊" }
      ],
      deleteOnOpen: true
    },
    {
      id: 3,
      author: "rrrrz",
      handle: "@rrrrz",
      time: "刚刚",
      body: "白小纯是谁",
      image: null,
      likes: 47,
      comments: [
        { author: "用户 1", text: "白塔比较少见的男向导，前两年因为一些事休学了" },
        { author: "用户 2", text: "纯皇" }
      ]
    },
        {
      id: 4,
      author: "zxc",
      handle: "@zxc",
      time: "刚刚",
      body: "论什么背景能在白塔跳级？",
      image: null,
      likes: 8,
      comments: [
        { author: "zxc", text: "不可能吧" }
      ]
    }
  ]
};
