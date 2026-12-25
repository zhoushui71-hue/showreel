/* 自动生成：tools\sync_ai_library.ps1 写入，请勿手改。
   来源：AIPic（图片 16 张）+ AIVideo（视频 6 个）；每个源文件对应一条，alt = 源文件名，source = 来源目录/文件名。
   规格：水滴主片保留 H.264 原视频流，AAC 128k，封面质量 95；其余图片 WebP 长边 1920 / 质量 82，视频 H.264 1280x720 CRF 27 / maxrate 1500k + AAC 96k / faststart。
   排布：视频在最前；图片按文件名排序；横版(2 列)按行均分（每行最多 4 个）、竖/方版(1 列)均衡补入，每行最多 9 列，共 5 行（桌面 9 列 / 手机 6 列自动折行）。
   同步：负责人说「同步03内容」→ 运行本脚本 → 打开作品集核对 → tools\build-web.ps1 */
window.AI_GALLERY = [
  { type:'video', src:'demo_media/ai/ai_7028612823.mp4', poster:'demo_media/ai/ai_7028612823_cover.webp', w:1280, h:720, alt:'草地女子_MinimaxH3', source:'AIVideo/草地女子_MinimaxH3.mp4' },
  { type:'video', src:'demo_media/ai/ai_81ab46a36c.mp4', poster:'demo_media/ai/ai_81ab46a36c_cover.webp', w:1280, h:720, alt:'红妆_二维手绘_即梦Seedance2.5', source:'AIVideo/红妆_二维手绘_即梦Seedance2.5.mp4' },
  { type:'video', src:'demo_media/ai/ai_b24ce980c8.mp4', poster:'demo_media/ai/ai_b24ce980c8_cover.webp', w:1280, h:720, alt:'女子回眸_Seedance2.6Flash', source:'AIVideo/女子回眸_Seedance2.6Flash.mp4' },
  { type:'image', src:'demo_media/ai/ai_6e32b2af17.webp', w:1024, h:1024, alt:'人像｜红嫁衣执团扇_举扇', source:'AIPic/人像｜红嫁衣执团扇_举扇.png' },
  { type:'image', src:'demo_media/ai/ai_47ea374c12.webp', w:1024, h:1024, alt:'人像｜红嫁衣执团扇_坐姿', source:'AIPic/人像｜红嫁衣执团扇_坐姿.png' },
  { type:'video', src:'demo_media/ai/ai_c2cc467b02.mp4', poster:'demo_media/ai/ai_c2cc467b02_cover.webp', w:1920, h:1080, alt:'水滴_HappywanPrime', source:'AIVideo/水滴_HappywanPrime.mp4' },
  { type:'video', src:'demo_media/ai/ai_e256b81ee1.mp4', poster:'demo_media/ai/ai_e256b81ee1_cover.webp', w:1280, h:720, alt:'小猫_happywan-prime', source:'AIVideo/小猫_happywan-prime.mp4' },
  { type:'video', src:'demo_media/ai/ai_d425a3d383.mp4', poster:'demo_media/ai/ai_d425a3d383_cover.webp', w:1280, h:720, alt:'长桥打戏_Kling4.5Preview', source:'AIVideo/长桥打戏_Kling4.5Preview.mp4' },
  { type:'image', src:'demo_media/ai/ai_6c99ffcf8d.webp', w:1280, h:1920, alt:'素材｜男主·今生（银甲）', source:'AIPic/素材｜男主·今生（银甲）.png' },
  { type:'image', src:'demo_media/ai/ai_c79ae9eaab.webp', w:1280, h:1920, alt:'素材｜男主·前世（白甲）', source:'AIPic/素材｜男主·前世（白甲）.png' },
  { type:'image', src:'demo_media/ai/ai_17a5c943ba.webp', w:1920, h:578, alt:'标识｜ZhouHaibin.vfx_黑白笔刷签名', source:'AIPic/标识｜ZhouHaibin.vfx_黑白笔刷签名.png' },
  { type:'image', src:'demo_media/ai/ai_e5dedc1f5e.webp', w:1920, h:1080, alt:'人像｜白衣执伞持剑_雨中园林', source:'AIPic/人像｜白衣执伞持剑_雨中园林.png' },
  { type:'image', src:'demo_media/ai/ai_44d807016c.webp', w:1920, h:1080, alt:'人像｜草地阅读_白色耳机_蓝天', source:'AIPic/人像｜草地阅读_白色耳机_蓝天.png' },
  { type:'image', src:'demo_media/ai/ai_acb2b39d2f.webp', w:1280, h:1920, alt:'素材｜女主·今生（白衣红绸）', source:'AIPic/素材｜女主·今生（白衣红绸）.png' },
  { type:'image', src:'demo_media/ai/ai_29ce1dc137.webp', w:1920, h:1080, alt:'人像｜草地阅读_白色耳机_逆光', source:'AIPic/人像｜草地阅读_白色耳机_逆光.png' },
  { type:'image', src:'demo_media/ai/ai_6b41ec64b7.webp', w:1920, h:1088, alt:'人像｜短发黑西装_窗边', source:'AIPic/人像｜短发黑西装_窗边.png' },
  { type:'image', src:'demo_media/ai/ai_b924e575c6.webp', w:1920, h:1080, alt:'特效｜汇聚亮点_环形光晕', source:'AIPic/特效｜汇聚亮点_环形光晕.jpg' },
  { type:'image', src:'demo_media/ai/ai_bc5374a023.webp', w:1280, h:1920, alt:'素材｜女主·前世（红嫁衣）', source:'AIPic/素材｜女主·前世（红嫁衣）.png' },
  { type:'image', src:'demo_media/ai/ai_3cba574f28.webp', w:1920, h:1082, alt:'特效｜枯叶溅水_挂珠', source:'AIPic/特效｜枯叶溅水_挂珠.jpg' },
  { type:'image', src:'demo_media/ai/ai_5fb8f0ddd1.webp', w:1920, h:1080, alt:'特效｜墨浪爆开_飞溅水花', source:'AIPic/特效｜墨浪爆开_飞溅水花.jpg' },
  { type:'image', src:'demo_media/ai/ai_fcca61550d.webp', w:1920, h:1082, alt:'特效｜砸地皇冠水花_炭火泥地', source:'AIPic/特效｜砸地皇冠水花_炭火泥地.jpg' },
  { type:'image', src:'demo_media/ai/ai_637e40909a.webp', w:1254, h:1881, alt:'特效｜水滴_细尾薄雾', source:'AIPic/特效｜水滴_细尾薄雾.jpg' }
];
