/* AI LIBRARY 图片墙清单：图片与视频混排，换内容直接改这里。
   type:'image' 只需要 src；w/h 用来判断横竖版（横版占 2 列、竖版占 1 列），也用来占位。
   type:'video' 需要 src + poster；视频只提供点击播放/暂停 + 只读进度条（不可拖），没有音量、全屏。
   顺序按「4 横 + 1 竖」排布，9 列时刚好 4 行、6 列时 6 行（一屏）；换条目时注意保持横竖搭配。
   视频的 poster 已经充当封面，不要再把同一张图作为 image 列进来（页面会自动去重跳过）。
   体积控制（2026-12-16）：图片为 WebP（长边 1920 / 质量 82），视频为 H.264 1280x720（约 1.4 Mbps）。
   以后加图沿用同样规格，避免原图直出拖慢加载；换图后 w/h 必须填实际像素尺寸。 */
window.AI_GALLERY = [
  { type:'video', src:'demo_media/ai/ai_film.mp4', poster:'demo_media/ai/ai_film_cover.webp', w:1280, h:720, alt:'AI 短片《万箭齐发》' },
  { type:'image', src:'demo_media/ai/g17.webp', w:1920, h:1080, alt:'锚点17｜轮回终局（已出图）' },
  { type:'image', src:'demo_media/ai/g10.webp', w:1920, h:1080, alt:'锚点01｜雪原军阵（已出图） (2)' },
  { type:'image', src:'demo_media/ai/g04.webp', w:1920, h:1080, alt:'素材｜场景·前世宫殿 (2)' },
  { type:'image', src:'demo_media/ai/g05.webp', w:1280, h:1920, alt:'素材｜女主·今生（白衣红绸） (2)' },
  { type:'image', src:'demo_media/ai/g11.webp', w:1920, h:1080, alt:'锚点02｜美人降临（已出图·新版女主）' },
  { type:'image', src:'demo_media/ai/g13.webp', w:1920, h:1080, alt:'锚点08｜冰火双龙（已出图）_智能编辑' },
  { type:'image', src:'demo_media/ai/g14.webp', w:1920, h:1080, alt:'锚点09｜天地崩裂（待生成） (2)' },
  { type:'image', src:'demo_media/ai/g01.webp', w:1920, h:1080, alt:'图片 9 (4)' },
  { type:'image', src:'demo_media/ai/g07.webp', w:1280, h:1920, alt:'素材｜女主·前世（红嫁衣） (2)' },
  { type:'image', src:'demo_media/ai/g15.webp', w:1920, h:1080, alt:'锚点10｜面甲碎裂（已出图）' },
  { type:'image', src:'demo_media/ai/g02.webp', w:1920, h:1080, alt:'图片 9' },
  { type:'image', src:'demo_media/ai/g16.webp', w:1920, h:1080, alt:'锚点13｜回到今生（待生成） (2)' },
  { type:'image', src:'demo_media/ai/g03.webp', w:1920, h:1080, alt:'素材｜场景·冰川战场 (3)' },
  { type:'image', src:'demo_media/ai/g08.webp', w:1280, h:1920, alt:'素材｜男主·今生（银甲·新版）' },
  { type:'image', src:'demo_media/ai/g12.webp', w:1920, h:1080, alt:'锚点02｜美人降临（待生成） (2)' },
  { type:'image', src:'demo_media/ai/g09.webp', w:1280, h:1920, alt:'素材｜男主·前世（白甲） (2)' },
  { type:'image', src:'demo_media/ai/g06.webp', w:1280, h:1920, alt:'素材｜女主·今生（白衣红绸） (3)' }
];
