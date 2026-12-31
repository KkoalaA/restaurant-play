(function (global) { global.MINITOOL_CATALOG = {"version":"0.3-player-basics","status":"本地Demo已接入，数值待验收","levels":[3,6,9],"candidates_per_level":6,"cards":[{"id":"jasmine","kind":"饮品","base":"交单：下一单首杯杯价 +25%（至少 +¥3）。","summary":"单杯交得勤，下一单首杯更值钱。","role":"小单交得勤，下一单更值钱。","example":"一单交完，当天下一单的首杯杯价 +25%（至少 +¥3）；即使等待下位顾客，也会保留这次加成。","weakness":"长订单交单次数少；当天最后一次留下的加价不能带到明天。","partners":["shaker","promoter","linkage"],"upgrades":[{"id":"jasmine_3_1","level":3,"status":"重构测试稿","name":"茶香更浓","text":"下一单首杯杯价再 +¥2。","spec":{"aroma_price":2},"stat_info":{"aroma_price":{"label":"下一单首杯额外杯价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"aroma_price","label":"下一单首杯额外杯价","before":0,"after":2,"text":"下一单首杯额外杯价：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"jasmine_3_2","level":3,"status":"重构测试稿","name":"顺手续杯","text":"交单：自身加速 1 秒。","spec":{"order_haste":1},"stat_info":{"order_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_haste","label":"交单加速","before":0,"after":1,"text":"交单加速：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"jasmine_3_3","level":3,"status":"重构测试稿","name":"接单快泡","text":"交单：自身充能 0.4 秒。","spec":{"order_charge":0.4},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":0.4,"text":"交单充能：0秒 → 0.4秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"jasmine_3_4","level":3,"status":"重构测试稿","name":"清爽快泡","text":"基础制作时间缩短 7%。","spec":{"time_mult":0.93},"stat_info":{"time_mult":{"label":"基础制作时间缩短","unit":"%","base":1,"mode":"mult","display":"reduction"}},"changes":[{"key":"time_mult","label":"基础制作时间缩短","before":1,"after":0.93,"text":"基础制作时间缩短：0% → 7%","mode":"mult","unit":"%","display":"reduction"}]},{"id":"jasmine_3_5","level":3,"status":"重构测试稿","name":"快摇留香","text":"加速中出杯，杯价 +¥1。","spec":{"hasted_price":1},"stat_info":{"hasted_price":{"label":"加速中杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"hasted_price","label":"加速中杯价加成","before":0,"after":1,"text":"加速中杯价加成：¥0 → ¥1","mode":"add","unit":"¥"}]},{"id":"jasmine_3_6","level":3,"status":"重构测试稿","name":"清台茶钱","text":"交单：若自身进入空闲，额外 +¥2。","spec":{"idle_order_cash":2},"stat_info":{"idle_order_cash":{"label":"清台收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"idle_order_cash","label":"清台收入","before":0,"after":2,"text":"清台收入：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"jasmine_6_1","level":6,"status":"重构测试稿","name":"浓香余韵","text":"下一单首杯的杯价加成再 +20%。","spec":{"aroma_mult":0.2},"stat_info":{"aroma_mult":{"label":"下一单首杯杯价加成","base":0.25,"mode":"add","unit":"%"}},"changes":[{"key":"aroma_mult","label":"下一单首杯杯价加成","before":0.25,"after":0.45,"text":"下一单首杯杯价加成：25% → 45%","mode":"add","unit":"%"}],"keystone":true},{"id":"jasmine_6_2","level":6,"status":"重构测试稿","name":"轻摇续杯","text":"交单：自身加速 1.5 秒。","spec":{"order_haste":1.5},"stat_info":{"order_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_haste","label":"交单加速","before":0,"after":1.5,"text":"交单加速：0秒 → 1.5秒","mode":"add","unit":"秒"}]},{"id":"jasmine_6_3","level":6,"status":"重构测试稿","name":"接单稳泡","text":"交单：自身充能 0.7 秒。","spec":{"order_charge":0.7},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":0.7,"text":"交单充能：0秒 → 0.7秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"jasmine_6_4","level":6,"status":"重构测试稿","name":"细叶快泡","text":"基础制作时间缩短 10%。","spec":{"time_mult":0.9},"stat_info":{"time_mult":{"label":"基础制作时间缩短","unit":"%","base":1,"mode":"mult","display":"reduction"}},"changes":[{"key":"time_mult","label":"基础制作时间缩短","before":1,"after":0.9,"text":"基础制作时间缩短：0% → 10%","mode":"mult","unit":"%","display":"reduction"}]},{"id":"jasmine_6_5","level":6,"status":"重构测试稿","name":"快摇飘香","text":"加速中出杯，杯价 +¥2。","spec":{"hasted_price":2},"stat_info":{"hasted_price":{"label":"加速中杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"hasted_price","label":"加速中杯价加成","before":0,"after":2,"text":"加速中杯价加成：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"jasmine_6_6","level":6,"status":"重构测试稿","name":"清台赏钱","text":"交单：若自身进入空闲，额外 +¥3。","spec":{"idle_order_cash":3},"stat_info":{"idle_order_cash":{"label":"清台收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"idle_order_cash","label":"清台收入","before":0,"after":3,"text":"清台收入：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"jasmine_9_1","level":9,"status":"重构测试稿","name":"满室生香","text":"下一单首杯的杯价加成再 +40%。","spec":{"aroma_mult":0.4},"stat_info":{"aroma_mult":{"label":"下一单首杯杯价加成","base":0.25,"mode":"add","unit":"%"}},"changes":[{"key":"aroma_mult","label":"下一单首杯杯价加成","before":0.25,"after":0.65,"text":"下一单首杯杯价加成：25% → 65%","mode":"add","unit":"%"}],"keystone":true},{"id":"jasmine_9_2","level":9,"status":"重构测试稿","name":"长香续杯","text":"交单：自身加速 2 秒。","spec":{"order_haste":2},"stat_info":{"order_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_haste","label":"交单加速","before":0,"after":2,"text":"交单加速：0秒 → 2秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"jasmine_9_3","level":9,"status":"重构测试稿","name":"接单飞泡","text":"交单：自身充能 1 秒。","spec":{"order_charge":1},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":1,"text":"交单充能：0秒 → 1秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"jasmine_9_4","level":9,"status":"重构测试稿","name":"嫩芽快泡","text":"基础制作时间缩短 13%。","spec":{"time_mult":0.87},"stat_info":{"time_mult":{"label":"基础制作时间缩短","unit":"%","base":1,"mode":"mult","display":"reduction"}},"changes":[{"key":"time_mult","label":"基础制作时间缩短","before":1,"after":0.87,"text":"基础制作时间缩短：0% → 13%","mode":"mult","unit":"%","display":"reduction"}]},{"id":"jasmine_9_5","level":9,"status":"重构测试稿","name":"疾摇溢香","text":"加速中出杯，本杯杯价额外 +28%。","spec":{"hasted_cup_mult":0.28},"stat_info":{"hasted_cup_mult":{"label":"加速杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"hasted_cup_mult","label":"加速杯价加成","before":0,"after":0.28,"text":"加速杯价加成：0% → 28%","mode":"add","unit":"%"}],"keystone":true},{"id":"jasmine_9_6","level":9,"status":"重构测试稿","name":"清台红利","text":"交单：若自身进入空闲，额外 +¥5。","spec":{"idle_order_cash":5},"stat_info":{"idle_order_cash":{"label":"清台收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"idle_order_cash","label":"清台收入","before":0,"after":5,"text":"清台收入：¥0 → ¥5","mode":"add","unit":"¥"}]}],"line":"纯茶","seconds":3,"name":"续香茉莉","stat_info":{"aroma_price":{"label":"下一单首杯加价","unit":"¥","base":2,"mode":"add"},"order_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"},"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"},"time_mult":{"label":"基础制作时间缩短","unit":"%","base":1,"mode":"mult","display":"reduction"},"hasted_price":{"label":"加速中杯价加成","unit":"¥","base":0,"mode":"add"},"idle_order_cash":{"label":"清台收入","unit":"¥","base":0,"mode":"add"}},"purchase_price":18,"ordinary_growth":[10,10.5,11,12,13,14,15,16,17.5],"ordinary_attribute":"每杯基础售价（¥）","primary_trigger":"连续接单","primary_reward":"下一单首杯溢价","curve_status":"测试提案；与关键等级能力分开累计","sale":10,"original_name":"茉莉绿茶","flavor":"第一位顾客还没出门，第二位已经开始闻了。","art_brief":"轻盈直身绿茶杯；白色茉莉与一缕接向杯后的连续茶香。低费、早成型、连续交单。","art_path":"art/jasmine-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["出杯","交单","空闲","充能","加速"],"basic_topics":["orders","growth","types"]},{"id":"osmanthus","kind":"饮品","base":"评价等级 +2；完美交单额外奖赏基础杯价总和 15%（至少 +¥3）。","summary":"同样等级，更容易得到好评。","role":"同样等级，更容易得到好评。","example":"Lv.2 的乌龙按 Lv.4 接受评价，实际基础杯价仍按 Lv.2 计算；完美交单再奖赏杯价总和 15%（至少 +¥3）。","weakness":"顾客的等级要求已经满足时，继续提高评价等级可能没有收益。","partners":["service","enthusiast","cooler"],"upgrades":[{"id":"osmanthus_3_1","level":3,"status":"重构测试稿","name":"细焙乌龙","text":"评价时，饮品等级再提高 1 级。","spec":{"quality_add":1},"stat_info":{"quality_add":{"label":"评价等级加成","unit":"级","base":2,"mode":"add"}},"changes":[{"key":"quality_add","label":"评价等级加成","before":2,"after":3,"text":"评价等级加成：2级 → 3级","mode":"add","unit":"级"}]},{"id":"osmanthus_3_2","level":3,"status":"重构测试稿","name":"桂香赏味","text":"交单：若获得「完美」评价，额外 +¥3。","spec":{"perfect_cash":3},"stat_info":{"perfect_cash":{"label":"完美额外收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"perfect_cash","label":"完美额外收入","before":0,"after":3,"text":"完美额外收入：¥0 → ¥3","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"osmanthus_3_3","level":3,"status":"重构测试稿","name":"温润好评","text":"交单：若获得「满意」评价，额外 +¥2。","spec":{"satisfied_cash":2},"stat_info":{"satisfied_cash":{"label":"满意额外收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"satisfied_cash","label":"满意额外收入","before":0,"after":2,"text":"满意额外收入：¥0 → ¥2","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"osmanthus_3_4","level":3,"status":"重构测试稿","name":"头泡留香","text":"每天第一单评价时，等级再提高 2 级。","spec":{"first_quality":2},"stat_info":{"first_quality":{"label":"首单评价额外等级","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"first_quality","label":"首单评价额外等级","before":0,"after":2,"text":"首单评价额外等级：0级 → 2级","mode":"add","unit":"级"}]},{"id":"osmanthus_3_5","level":3,"status":"重构测试稿","name":"静泡入香","text":"空闲满 3 秒后，下一单评价时等级再提高 1 级。","spec":{"idle_quality":1},"stat_info":{"idle_quality":{"label":"空闲后评价额外等级","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"idle_quality","label":"空闲后评价额外等级","before":0,"after":1,"text":"空闲后评价额外等级：0级 → 1级","mode":"add","unit":"级"}]},{"id":"osmanthus_3_6","level":3,"status":"重构测试稿","name":"实在茶料","text":"饮品实际等级达到顾客要求时，每杯杯价 +¥1。","spec":{"actual_quality_price":1},"stat_info":{"actual_quality_price":{"label":"实际达标杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"actual_quality_price","label":"实际达标杯价加成","before":0,"after":1,"text":"实际达标杯价加成：¥0 → ¥1","mode":"add","unit":"¥"}]},{"id":"osmanthus_6_1","level":6,"status":"重构测试稿","name":"精焙乌龙","text":"评价时，饮品等级再提高 2 级。","spec":{"quality_add":2},"stat_info":{"quality_add":{"label":"评价等级加成","unit":"级","base":2,"mode":"add"}},"changes":[{"key":"quality_add","label":"评价等级加成","before":2,"after":4,"text":"评价等级加成：2级 → 4级","mode":"add","unit":"级"}]},{"id":"osmanthus_6_2","level":6,"status":"重构测试稿","name":"金桂招牌","text":"交单获得「完美」评价时，整单收入额外 +15%。","spec":{"perfect_order_mult":0.15},"stat_info":{"perfect_order_mult":{"label":"完美整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"perfect_order_mult","label":"完美整单收入加成","before":0,"after":0.15,"text":"完美整单收入加成：0% → 15%","mode":"add","unit":"%"}],"shared_family":"共用触发与直接效果（有意复用）","keystone":true},{"id":"osmanthus_6_3","level":6,"status":"重构测试稿","name":"温润回礼","text":"交单：若获得「满意」评价，额外 +¥3。","spec":{"satisfied_cash":3},"stat_info":{"satisfied_cash":{"label":"满意额外收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"satisfied_cash","label":"满意额外收入","before":0,"after":3,"text":"满意额外收入：¥0 → ¥3","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"osmanthus_6_4","level":6,"status":"重构测试稿","name":"头泡名品","text":"每天第一单评价时，等级再提高 3 级。","spec":{"first_quality":3},"stat_info":{"first_quality":{"label":"首单评价额外等级","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"first_quality","label":"首单评价额外等级","before":0,"after":3,"text":"首单评价额外等级：0级 → 3级","mode":"add","unit":"级"}]},{"id":"osmanthus_6_5","level":6,"status":"重构测试稿","name":"静泡成韵","text":"空闲满 3 秒后，下一单评价时等级再提高 2 级。","spec":{"idle_quality":2},"stat_info":{"idle_quality":{"label":"空闲后评价额外等级","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"idle_quality","label":"空闲后评价额外等级","before":0,"after":2,"text":"空闲后评价额外等级：0级 → 2级","mode":"add","unit":"级"}]},{"id":"osmanthus_6_6","level":6,"status":"重构测试稿","name":"实在茶礼","text":"饮品实际等级达到顾客要求时，每杯杯价 +¥2。","spec":{"actual_quality_price":2},"stat_info":{"actual_quality_price":{"label":"实际达标杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"actual_quality_price","label":"实际达标杯价加成","before":0,"after":2,"text":"实际达标杯价加成：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"osmanthus_9_1","level":9,"status":"重构测试稿","name":"宗师焙火","text":"评价等级再 +3；「完美」交单时整单收入额外 +22%。","spec":{"quality_add":3,"perfect_order_mult":0.22},"stat_info":{"quality_add":{"label":"评价等级加成","unit":"级","base":2,"mode":"add"},"perfect_order_mult":{"label":"完美整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"quality_add","label":"评价等级加成","before":2,"after":5,"text":"评价等级加成：2级 → 5级","mode":"add","unit":"级"},{"key":"perfect_order_mult","label":"完美整单收入加成","before":0,"after":0.22,"text":"完美整单收入加成：0% → 22%","mode":"add","unit":"%"}],"keystone":true},{"id":"osmanthus_9_2","level":9,"status":"重构测试稿","name":"金桂盛典","text":"交单获得「完美」评价时，整单收入额外 +30%。","spec":{"perfect_order_mult":0.3},"stat_info":{"perfect_order_mult":{"label":"完美整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"perfect_order_mult","label":"完美整单收入加成","before":0,"after":0.3,"text":"完美整单收入加成：0% → 30%","mode":"add","unit":"%"}],"keystone":true},{"id":"osmanthus_9_3","level":9,"status":"重构测试稿","name":"温润满堂","text":"交单：若获得「满意」评价，额外 +¥5。","spec":{"satisfied_cash":5},"stat_info":{"satisfied_cash":{"label":"满意额外收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"satisfied_cash","label":"满意额外收入","before":0,"after":5,"text":"满意额外收入：¥0 → ¥5","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"osmanthus_9_4","level":9,"status":"重构测试稿","name":"头泡桂冠","text":"每天第一单评价时，等级再提高 4 级。","spec":{"first_quality":4},"stat_info":{"first_quality":{"label":"首单评价额外等级","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"first_quality","label":"首单评价额外等级","before":0,"after":4,"text":"首单评价额外等级：0级 → 4级","mode":"add","unit":"级"}]},{"id":"osmanthus_9_5","level":9,"status":"重构测试稿","name":"静泡佳酿","text":"空闲满 3 秒后，下一单评价时等级再提高 3 级。","spec":{"idle_quality":3},"stat_info":{"idle_quality":{"label":"空闲后评价额外等级","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"idle_quality","label":"空闲后评价额外等级","before":0,"after":3,"text":"空闲后评价额外等级：0级 → 3级","mode":"add","unit":"级"}]},{"id":"osmanthus_9_6","level":9,"status":"重构测试稿","name":"实至名归","text":"饮品实际等级达到顾客要求时，每杯杯价 +¥3。","spec":{"actual_quality_price":3},"stat_info":{"actual_quality_price":{"label":"实际达标杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"actual_quality_price","label":"实际达标杯价加成","before":0,"after":3,"text":"实际达标杯价加成：¥0 → ¥3","mode":"add","unit":"¥"}]}],"line":"纯茶","seconds":3.3,"name":"桂冠乌龙","stat_info":{"quality_add":{"label":"评价等级加成","unit":"级","base":1,"mode":"add"},"perfect_cash":{"label":"完美额外收入","unit":"¥","base":0,"mode":"add"},"satisfied_cash":{"label":"满意额外收入","unit":"¥","base":0,"mode":"add"},"first_quality":{"label":"首单评价额外等级","unit":"级","base":0,"mode":"add"},"idle_quality":{"label":"空闲后评价额外等级","unit":"级","base":0,"mode":"add"},"actual_quality_price":{"label":"实际达标杯价加成","unit":"¥","base":0,"mode":"add"}},"purchase_price":20,"ordinary_growth":[10,11,12,13,14.5,16,17.5,19,20.5],"ordinary_attribute":"每杯基础售价（¥）","primary_trigger":"顾客评价","primary_reward":"评价时提高等级","curve_status":"测试提案；与关键等级能力分开累计","sale":10,"original_name":"桂花乌龙","flavor":"“你们有获奖证书吗？”“杯盖内侧沾着呢。”","art_brief":"精致八角杯，清透琥珀茶，桂花瓣在杯口组成小桂冠；品质判定高一级。","art_path":"art/osmanthus-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["交单","空闲"],"basic_topics":["orders","growth","types","customers","rating"]},{"id":"tangerine","kind":"饮品","base":"每单最后一杯开做充能 0.6 秒；单杯交单后加速 0.6 秒。","summary":"加快最后一杯，早点交单。","role":"加快最后一杯，早点交单。","example":"买 3 杯时，前两杯照常做，最后一杯开做时充能 0.6 秒；单杯订单交单后加速 0.6 秒。","weakness":"同一长单的前几杯没有基础奖励。","partners":["starter","promoter","linkage"],"upgrades":[{"id":"tangerine_3_1","level":3,"status":"重构测试稿","name":"利落收尾","text":"最后一杯开做时，额外充能 0.35 秒。","spec":{"tail_charge":0.35},"stat_info":{"tail_charge":{"label":"最后一杯充能","unit":"秒","base":0.6,"mode":"add"}},"changes":[{"key":"tail_charge","label":"最后一杯充能","before":0.6,"after":0.95,"text":"最后一杯充能：0.6秒 → 0.95秒","mode":"add","unit":"秒"}]},{"id":"tangerine_3_2","level":3,"status":"重构测试稿","name":"回甘结账","text":"交单：额外 +¥1。","spec":{"order_cash":1},"stat_info":{"order_cash":{"label":"交单收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"order_cash","label":"交单收入","before":0,"after":1,"text":"交单收入：¥0 → ¥1","mode":"add","unit":"¥"}]},{"id":"tangerine_3_3","level":3,"status":"重构测试稿","name":"小杯回甘","text":"单杯订单，杯价 +¥2。","spec":{"single_price":2},"stat_info":{"single_price":{"label":"单杯订单杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"single_price","label":"单杯订单杯价加成","before":0,"after":2,"text":"单杯订单杯价加成：¥0 → ¥2","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"tangerine_3_4","level":3,"status":"重构测试稿","name":"压轴留香","text":"多杯订单时，最后一杯杯价 +¥3。","spec":{"multi_tail_price":3},"stat_info":{"multi_tail_price":{"label":"多杯订单最后一杯加价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"multi_tail_price","label":"多杯订单最后一杯加价","before":0,"after":3,"text":"多杯订单最后一杯加价：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"tangerine_3_5","level":3,"status":"重构测试稿","name":"收单轻摇","text":"交单：自身加速 0.8 秒。","spec":{"order_haste":0.8},"stat_info":{"order_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_haste","label":"交单加速","before":0,"after":0.8,"text":"交单加速：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"tangerine_3_6","level":3,"status":"重构测试稿","name":"收单快泡","text":"交单：自身充能 0.3 秒。","spec":{"order_charge":0.3},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":0.3,"text":"交单充能：0秒 → 0.3秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"tangerine_6_1","level":6,"status":"重构测试稿","name":"一气收尾","text":"最后一杯开做时，额外充能 0.6 秒。","spec":{"tail_charge":0.6},"stat_info":{"tail_charge":{"label":"最后一杯充能","unit":"秒","base":0.6,"mode":"add"}},"changes":[{"key":"tail_charge","label":"最后一杯充能","before":0.6,"after":1.2,"text":"最后一杯充能：0.6秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"tangerine_6_2","level":6,"status":"重构测试稿","name":"陈香结账","text":"交单：额外 +¥2。","spec":{"order_cash":2},"stat_info":{"order_cash":{"label":"交单收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"order_cash","label":"交单收入","before":0,"after":2,"text":"交单收入：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"tangerine_6_3","level":6,"status":"重构测试稿","name":"独酌精选","text":"单杯订单，杯价额外 +16%。","spec":{"single_cup_mult":0.16},"stat_info":{"single_cup_mult":{"label":"单杯订单杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"single_cup_mult","label":"单杯订单杯价加成","before":0,"after":0.16,"text":"单杯订单杯价加成：0% → 16%","mode":"add","unit":"%"}],"shared_family":"共用触发与直接效果（有意复用）","keystone":true},{"id":"tangerine_6_4","level":6,"status":"重构测试稿","name":"压轴陈酿","text":"多杯订单时，最后一杯杯价 +¥5。","spec":{"multi_tail_price":5},"stat_info":{"multi_tail_price":{"label":"多杯订单最后一杯加价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"multi_tail_price","label":"多杯订单最后一杯加价","before":0,"after":5,"text":"多杯订单最后一杯加价：¥0 → ¥5","mode":"add","unit":"¥"}]},{"id":"tangerine_6_5","level":6,"status":"重构测试稿","name":"收单快摇","text":"交单：自身加速 1.2 秒。","spec":{"order_haste":1.2},"stat_info":{"order_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_haste","label":"交单加速","before":0,"after":1.2,"text":"交单加速：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"tangerine_6_6","level":6,"status":"重构测试稿","name":"收单接泡","text":"交单：自身充能 0.6 秒。","spec":{"order_charge":0.6},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":0.6,"text":"交单充能：0秒 → 0.6秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"tangerine_9_1","level":9,"status":"重构测试稿","name":"干净收官","text":"最后一杯开做时，额外充能 1 秒。","spec":{"tail_charge":1},"stat_info":{"tail_charge":{"label":"最后一杯充能","unit":"秒","base":0.6,"mode":"add"}},"changes":[{"key":"tail_charge","label":"最后一杯充能","before":0.6,"after":1.6,"text":"最后一杯充能：0.6秒 → 1.6秒","mode":"add","unit":"秒"}]},{"id":"tangerine_9_2","level":9,"status":"重构测试稿","name":"陈香满账","text":"交单：额外 +¥3。","spec":{"order_cash":3},"stat_info":{"order_cash":{"label":"交单收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"order_cash","label":"交单收入","before":0,"after":3,"text":"交单收入：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"tangerine_9_3","level":9,"status":"重构测试稿","name":"孤杯珍酿","text":"单杯订单，杯价额外 +30%。","spec":{"single_cup_mult":0.3},"stat_info":{"single_cup_mult":{"label":"单杯订单杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"single_cup_mult","label":"单杯订单杯价加成","before":0,"after":0.3,"text":"单杯订单杯价加成：0% → 30%","mode":"add","unit":"%"}],"shared_family":"共用触发与直接效果（有意复用）","keystone":true},{"id":"tangerine_9_4","level":9,"status":"重构测试稿","name":"压轴爆单","text":"多杯订单最后一杯杯价 +¥12；多杯订单交单时整单收入额外 +20%。","spec":{"multi_tail_price":12,"multi_order_mult":0.2},"stat_info":{"multi_tail_price":{"label":"多杯订单最后一杯加价","unit":"¥","base":0,"mode":"add"},"multi_order_mult":{"label":"多杯整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"multi_tail_price","label":"多杯订单最后一杯加价","before":0,"after":12,"text":"多杯订单最后一杯加价：¥0 → ¥12","mode":"add","unit":"¥"},{"key":"multi_order_mult","label":"多杯整单收入加成","before":0,"after":0.2,"text":"多杯整单收入加成：0% → 20%","mode":"add","unit":"%"}],"keystone":true},{"id":"tangerine_9_5","level":9,"status":"重构测试稿","name":"收单长摇","text":"交单：自身加速 2 秒。","spec":{"order_haste":2},"stat_info":{"order_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_haste","label":"交单加速","before":0,"after":2,"text":"交单加速：0秒 → 2秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"tangerine_9_6","level":9,"status":"重构测试稿","name":"收单飞泡","text":"交单：自身充能 1 秒。","spec":{"order_charge":1},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":1,"text":"交单充能：0秒 → 1秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"}],"line":"纯茶","seconds":3.1,"name":"回甘陈皮","stat_info":{"tail_charge":{"label":"最后一杯充能","unit":"秒","base":0.4,"mode":"add"},"order_cash":{"label":"交单收入","unit":"¥","base":0,"mode":"add"},"single_price":{"label":"单杯单加价","unit":"¥","base":0,"mode":"add"},"multi_tail_price":{"label":"多杯单最后一杯加价","unit":"¥","base":0,"mode":"add"},"order_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"},"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"purchase_price":18,"ordinary_growth":[10,11,12,13,14,15,16,17,18],"ordinary_attribute":"每杯基础售价（¥）","primary_trigger":"尾杯开做","primary_reward":"自身尾杯充能","curve_status":"测试提案；与关键等级能力分开累计","sale":10,"original_name":"陈皮红茶","flavor":"她说“不急”，手已经伸到了取餐口。","art_brief":"矮胖红茶杯，干陈皮长卷与最后一滴茶；尾杯收尾，不与黑糖奶的奶纹混淆。","art_path":"art/tangerine-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["交单","充能","加速"],"basic_topics":["orders","growth","types"]},{"id":"pearl","kind":"饮品","base":"同单第 2 杯起，杯价逐杯叠加 +15%。","summary":"同一位顾客买得多，后面的杯更值钱。","role":"同一位顾客买得多，后面的杯更值钱。","example":"一单买 3 杯时，第 1 杯原价，第 2、3 杯杯价分别为 ×1.15、×1.30。","weakness":"单杯订单时，没有基础加价。","partners":["sales","batch","student"],"upgrades":[{"id":"pearl_3_1","level":3,"status":"重构测试稿","name":"珍珠多添","text":"同单第 2 杯起，每杯杯价再 +¥1。","spec":{"repeat_price":1},"stat_info":{"repeat_price":{"label":"第 2 杯起额外杯价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"repeat_price","label":"第 2 杯起额外杯价","before":0,"after":1,"text":"第 2 杯起额外杯价：¥0 → ¥1","mode":"add","unit":"¥"}]},{"id":"pearl_3_2","level":3,"status":"重构测试稿","name":"顺手装杯","text":"同单第 2 杯起，每杯开做时充能 0.4 秒。","spec":{"repeat_charge":0.4},"stat_info":{"repeat_charge":{"label":"第 2 杯起开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"repeat_charge","label":"第 2 杯起开做充能","before":0,"after":0.4,"text":"第 2 杯起开做充能：0秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"pearl_3_3","level":3,"status":"重构测试稿","name":"分享茶钱","text":"交单：若为多杯订单，额外 +¥3。","spec":{"multi_cash":3},"stat_info":{"multi_cash":{"label":"多杯订单收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"multi_cash","label":"多杯订单收入","before":0,"after":3,"text":"多杯订单收入：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"pearl_3_4","level":3,"status":"重构测试稿","name":"分享好料","text":"多杯订单时，评价等级提高 1 级。","spec":{"multi_quality":1},"stat_info":{"multi_quality":{"label":"多杯订单评价等级","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"multi_quality","label":"多杯订单评价等级","before":0,"after":1,"text":"多杯订单评价等级：0级 → 1级","mode":"add","unit":"级"}]},{"id":"pearl_3_5","level":3,"status":"重构测试稿","name":"连杯轻摇","text":"同单第 2 杯起，每杯开做时加速 0.6 秒。","spec":{"repeat_haste":0.6},"stat_info":{"repeat_haste":{"label":"第 2 杯起开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"repeat_haste","label":"第 2 杯起开做加速","before":0,"after":0.6,"text":"第 2 杯起开做加速：0秒 → 0.6秒","mode":"add","unit":"秒"}]},{"id":"pearl_3_6","level":3,"status":"重构测试稿","name":"分享起泡","text":"多杯订单时，第一杯开做时充能 0.6 秒。","spec":{"multi_first_charge":0.6},"stat_info":{"multi_first_charge":{"label":"多杯订单首杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_first_charge","label":"多杯订单首杯充能","before":0,"after":0.6,"text":"多杯订单首杯充能：0秒 → 0.6秒","mode":"add","unit":"秒"}]},{"id":"pearl_6_1","level":6,"status":"重构测试稿","name":"双倍波霸","text":"多杯订单每杯杯价额外 +14%。","spec":{"multi_cup_mult":0.14},"stat_info":{"multi_cup_mult":{"label":"多杯订单杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"multi_cup_mult","label":"多杯订单杯价加成","before":0,"after":0.14,"text":"多杯订单杯价加成：0% → 14%","mode":"add","unit":"%"}],"keystone":true},{"id":"pearl_6_2","level":6,"status":"重构测试稿","name":"熟手装杯","text":"同单第 2 杯起，每杯开做时充能 0.7 秒。","spec":{"repeat_charge":0.7},"stat_info":{"repeat_charge":{"label":"第 2 杯起开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"repeat_charge","label":"第 2 杯起开做充能","before":0,"after":0.7,"text":"第 2 杯起开做充能：0秒 → 0.7秒","mode":"add","unit":"秒"}]},{"id":"pearl_6_3","level":6,"status":"重构测试稿","name":"分享回礼","text":"交单：若为多杯订单，额外 +¥5。","spec":{"multi_cash":5},"stat_info":{"multi_cash":{"label":"多杯订单收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"multi_cash","label":"多杯订单收入","before":0,"after":5,"text":"多杯订单收入：¥0 → ¥5","mode":"add","unit":"¥"}]},{"id":"pearl_6_4","level":6,"status":"重构测试稿","name":"分享佳料","text":"多杯订单时，评价等级提高 2 级。","spec":{"multi_quality":2},"stat_info":{"multi_quality":{"label":"多杯订单评价等级","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"multi_quality","label":"多杯订单评价等级","before":0,"after":2,"text":"多杯订单评价等级：0级 → 2级","mode":"add","unit":"级"}]},{"id":"pearl_6_5","level":6,"status":"重构测试稿","name":"连杯快摇","text":"同单第 2 杯起，每杯开做时加速 1 秒。","spec":{"repeat_haste":1},"stat_info":{"repeat_haste":{"label":"第 2 杯起开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"repeat_haste","label":"第 2 杯起开做加速","before":0,"after":1,"text":"第 2 杯起开做加速：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"pearl_6_6","level":6,"status":"重构测试稿","name":"分享快泡","text":"多杯订单时，第一杯开做时充能 1 秒。","spec":{"multi_first_charge":1},"stat_info":{"multi_first_charge":{"label":"多杯订单首杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_first_charge","label":"多杯订单首杯充能","before":0,"after":1,"text":"多杯订单首杯充能：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"pearl_9_1","level":9,"status":"重构测试稿","name":"珍珠暴击","text":"多杯订单每杯杯价额外 +28%。","spec":{"multi_cup_mult":0.28},"stat_info":{"multi_cup_mult":{"label":"多杯订单杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"multi_cup_mult","label":"多杯订单杯价加成","before":0,"after":0.28,"text":"多杯订单杯价加成：0% → 28%","mode":"add","unit":"%"}],"keystone":true},{"id":"pearl_9_2","level":9,"status":"重构测试稿","name":"巧手装杯","text":"同单第 2 杯起，每杯开做时充能 1 秒。","spec":{"repeat_charge":1},"stat_info":{"repeat_charge":{"label":"第 2 杯起开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"repeat_charge","label":"第 2 杯起开做充能","before":0,"after":1,"text":"第 2 杯起开做充能：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"pearl_9_3","level":9,"status":"重构测试稿","name":"团购狂欢","text":"多杯订单交单时，整单收入额外 +25%。","spec":{"multi_order_mult":0.25},"stat_info":{"multi_order_mult":{"label":"多杯整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"multi_order_mult","label":"多杯整单收入加成","before":0,"after":0.25,"text":"多杯整单收入加成：0% → 25%","mode":"add","unit":"%"}],"keystone":true},{"id":"pearl_9_4","level":9,"status":"重构测试稿","name":"分享名料","text":"多杯订单时，评价等级提高 3 级。","spec":{"multi_quality":3},"stat_info":{"multi_quality":{"label":"多杯订单评价等级","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"multi_quality","label":"多杯订单评价等级","before":0,"after":3,"text":"多杯订单评价等级：0级 → 3级","mode":"add","unit":"级"}]},{"id":"pearl_9_5","level":9,"status":"重构测试稿","name":"连杯畅摇","text":"同单第 2 杯起，每杯开做时加速 1.5 秒。","spec":{"repeat_haste":1.5},"stat_info":{"repeat_haste":{"label":"第 2 杯起开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"repeat_haste","label":"第 2 杯起开做加速","before":0,"after":1.5,"text":"第 2 杯起开做加速：0秒 → 1.5秒","mode":"add","unit":"秒"}]},{"id":"pearl_9_6","level":9,"status":"重构测试稿","name":"分享飞泡","text":"多杯订单时，第一杯开做时充能 1.5 秒。","spec":{"multi_first_charge":1.5},"stat_info":{"multi_first_charge":{"label":"多杯订单首杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_first_charge","label":"多杯订单首杯充能","before":0,"after":1.5,"text":"多杯订单首杯充能：0秒 → 1.5秒","mode":"add","unit":"秒"}]}],"line":"奶茶","seconds":3.6,"name":"分享珍珠","stat_info":{"repeat_price":{"label":"后续杯加价","unit":"¥","base":1,"mode":"add"},"repeat_charge":{"label":"后续杯开做充能","unit":"秒","base":0,"mode":"add"},"multi_cash":{"label":"多杯单收入","unit":"¥","base":0,"mode":"add"},"multi_quality":{"label":"多杯单评价等级","unit":"级","base":0,"mode":"add"},"repeat_haste":{"label":"后续杯开做加速","unit":"秒","base":0,"mode":"add"},"multi_first_charge":{"label":"多杯单首杯充能","unit":"秒","base":0,"mode":"add"}},"purchase_price":24,"ordinary_growth":[10.5,12,13.5,15,16.5,18,19.5,21,23],"ordinary_attribute":"每杯基础售价（¥）","primary_trigger":"同单后续杯","primary_reward":"加料溢价","curve_status":"测试提案；与关键等级能力分开累计","sale":10.5,"original_name":"珍珠奶茶","flavor":"“给朋友带的。”两根吸管都在他嘴边。","art_brief":"圆润珍珠奶茶主杯，多珍珠与一个双杯托；同单多杯加料溢价。","art_path":"art/pearl-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["交单","充能","加速"],"basic_topics":["orders","growth","types","customers","rating","addon"]},{"id":"cream","kind":"饮品","base":"顾客想喝奶茶时，每杯杯价 +20%（至少 +¥3）。","summary":"把招牌厚乳卖给顾客想喝奶茶时。","role":"把招牌厚乳卖给想喝奶茶的客人。","example":"顾客需求为「奶」时，每杯杯价 +20%（至少 +¥3）；跨品类改点时不触发基础加成，小费另算。","weakness":"跨品类改点的顾客不会触发基础加价。","partners":["service","enthusiast","cooler"],"upgrades":[{"id":"cream_3_1","level":3,"status":"重构测试稿","name":"醇乳加厚","text":"顾客想喝奶茶时，每杯杯价再 +¥2。","spec":{"milk_price":2},"stat_info":{"milk_price":{"label":"奶茶客额外杯价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"milk_price","label":"奶茶客额外杯价","before":0,"after":2,"text":"奶茶客额外杯价：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"cream_3_2","level":3,"status":"重构测试稿","name":"奶香细调","text":"评价时，饮品等级提高 1 级。","spec":{"quality_add":1},"stat_info":{"quality_add":{"label":"评价等级加成","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"quality_add","label":"评价等级加成","before":0,"after":1,"text":"评价等级加成：0级 → 1级","mode":"add","unit":"级"}]},{"id":"cream_3_3","level":3,"status":"重构测试稿","name":"一杯厚爱","text":"单杯订单，杯价 +¥2。","spec":{"single_price":2},"stat_info":{"single_price":{"label":"单杯订单杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"single_price","label":"单杯订单杯价加成","before":0,"after":2,"text":"单杯订单杯价加成：¥0 → ¥2","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"cream_3_4","level":3,"status":"重构测试稿","name":"完美乳香","text":"交单：若获得「完美」评价，额外 +¥3。","spec":{"perfect_cash":3},"stat_info":{"perfect_cash":{"label":"完美额外收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"perfect_cash","label":"完美额外收入","before":0,"after":3,"text":"完美额外收入：¥0 → ¥3","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"cream_3_5","level":3,"status":"重构测试稿","name":"满意乳礼","text":"交单：若获得「满意」评价，额外 +¥2。","spec":{"satisfied_cash":2},"stat_info":{"satisfied_cash":{"label":"满意额外收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"satisfied_cash","label":"满意额外收入","before":0,"after":2,"text":"满意额外收入：¥0 → ¥2","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"cream_3_6","level":3,"status":"重构测试稿","name":"闲时细调","text":"空闲满 3 秒后接到的第一单，每杯杯价 +¥2。","spec":{"idle_order_price":2},"stat_info":{"idle_order_price":{"label":"空闲 3 秒后首单杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"idle_order_price","label":"空闲 3 秒后首单杯价加成","before":0,"after":2,"text":"空闲 3 秒后首单杯价加成：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"cream_6_1","level":6,"status":"重构测试稿","name":"浓厚乳霜","text":"顾客想喝奶茶时，每杯杯价额外 +15%。","spec":{"milk_cup_mult":0.15},"stat_info":{"milk_cup_mult":{"label":"奶茶客杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"milk_cup_mult","label":"奶茶客杯价加成","before":0,"after":0.15,"text":"奶茶客杯价加成：0% → 15%","mode":"add","unit":"%"}],"keystone":true},{"id":"cream_6_2","level":6,"status":"重构测试稿","name":"奶香精调","text":"评价时，饮品等级提高 2 级。","spec":{"quality_add":2},"stat_info":{"quality_add":{"label":"评价等级加成","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"quality_add","label":"评价等级加成","before":0,"after":2,"text":"评价等级加成：0级 → 2级","mode":"add","unit":"级"}]},{"id":"cream_6_3","level":6,"status":"重构测试稿","name":"一杯珍爱","text":"单杯订单，杯价 +¥3。","spec":{"single_price":3},"stat_info":{"single_price":{"label":"单杯订单杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"single_price","label":"单杯订单杯价加成","before":0,"after":3,"text":"单杯订单杯价加成：¥0 → ¥3","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"cream_6_4","level":6,"status":"重构测试稿","name":"完美厚香","text":"交单：若获得「完美」评价，额外 +¥5。","spec":{"perfect_cash":5},"stat_info":{"perfect_cash":{"label":"完美额外收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"perfect_cash","label":"完美额外收入","before":0,"after":5,"text":"完美额外收入：¥0 → ¥5","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"cream_6_5","level":6,"status":"重构测试稿","name":"乳香厚礼","text":"交单：若获得「满意」评价，额外 +¥3。","spec":{"satisfied_cash":3},"stat_info":{"satisfied_cash":{"label":"满意额外收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"satisfied_cash","label":"满意额外收入","before":0,"after":3,"text":"满意额外收入：¥0 → ¥3","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"cream_6_6","level":6,"status":"重构测试稿","name":"闲时精调","text":"空闲满 3 秒后接到的第一单，每杯杯价 +¥3。","spec":{"idle_order_price":3},"stat_info":{"idle_order_price":{"label":"空闲 3 秒后首单杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"idle_order_price","label":"空闲 3 秒后首单杯价加成","before":0,"after":3,"text":"空闲 3 秒后首单杯价加成：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"cream_9_1","level":9,"status":"重构测试稿","name":"双倍奶盖","text":"顾客想喝奶茶时，每杯杯价额外 +30%。","spec":{"milk_cup_mult":0.3},"stat_info":{"milk_cup_mult":{"label":"奶茶客杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"milk_cup_mult","label":"奶茶客杯价加成","before":0,"after":0.3,"text":"奶茶客杯价加成：0% → 30%","mode":"add","unit":"%"}],"keystone":true},{"id":"cream_9_2","level":9,"status":"重构测试稿","name":"奶香臻调","text":"评价时，饮品等级提高 3 级。","spec":{"quality_add":3},"stat_info":{"quality_add":{"label":"评价等级加成","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"quality_add","label":"评价等级加成","before":0,"after":3,"text":"评价等级加成：0级 → 3级","mode":"add","unit":"级"}]},{"id":"cream_9_3","level":9,"status":"重构测试稿","name":"一杯偏爱","text":"单杯订单，杯价 +¥5。","spec":{"single_price":5},"stat_info":{"single_price":{"label":"单杯订单杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"single_price","label":"单杯订单杯价加成","before":0,"after":5,"text":"单杯订单杯价加成：¥0 → ¥5","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"cream_9_4","level":9,"status":"重构测试稿","name":"臻乳好评","text":"交单获得「完美」评价时，整单收入额外 +28%。","spec":{"perfect_order_mult":0.28},"stat_info":{"perfect_order_mult":{"label":"完美整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"perfect_order_mult","label":"完美整单收入加成","before":0,"after":0.28,"text":"完美整单收入加成：0% → 28%","mode":"add","unit":"%"}],"keystone":true},{"id":"cream_9_5","level":9,"status":"重构测试稿","name":"满意臻礼","text":"交单：若获得「满意」评价，额外 +¥5。","spec":{"satisfied_cash":5},"stat_info":{"satisfied_cash":{"label":"满意额外收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"satisfied_cash","label":"满意额外收入","before":0,"after":5,"text":"满意额外收入：¥0 → ¥5","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"cream_9_6","level":9,"status":"重构测试稿","name":"闲时臻调","text":"空闲满 3 秒后接到的第一单，每杯杯价 +¥5。","spec":{"idle_order_price":5},"stat_info":{"idle_order_price":{"label":"空闲 3 秒后首单杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"idle_order_price","label":"空闲 3 秒后首单杯价加成","before":0,"after":5,"text":"空闲 3 秒后首单杯价加成：¥0 → ¥5","mode":"add","unit":"¥"}]}],"line":"奶茶","seconds":4.2,"name":"醇香厚乳","stat_info":{"milk_price":{"label":"奶茶客杯价加成","unit":"¥","base":1,"mode":"add"},"quality_add":{"label":"评价等级加成","unit":"级","base":0,"mode":"add"},"single_price":{"label":"单杯单加价","unit":"¥","base":0,"mode":"add"},"perfect_cash":{"label":"完美额外收入","unit":"¥","base":0,"mode":"add"},"satisfied_cash":{"label":"满意额外收入","unit":"¥","base":0,"mode":"add"},"idle_order_price":{"label":"空闲3秒后首单杯价加成","unit":"¥","base":0,"mode":"add"}},"purchase_price":28,"ordinary_growth":[12,14,16,18,20,22,24,26,28],"ordinary_attribute":"每杯基础售价（¥）","primary_trigger":"奶茶需求","primary_reward":"奶茶溢价","curve_status":"测试提案；与关键等级能力分开累计","sale":12,"original_name":"厚乳奶茶","flavor":"配方写着“少许奶”，新员工把“少”划掉了。","art_brief":"厚白乳层与柔软奶香卷；轮廓厚实、用料充足，提示高客单与奶香偏好。","art_path":"art/cream-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["交单","空闲"],"basic_topics":["orders","growth","types","customers","rating"]},{"id":"brown","kind":"饮品","base":"每累计出杯 3 次攒 1 份糖浆；下 1 杯消耗 1 份成为「糖浆杯」，杯价 +45%（至少 +¥5）。","summary":"三杯慢熬，糖浆杯更值钱。","role":"三杯慢熬，下一杯赚更多。","example":"第 1～3 杯攒糖浆，第 4 杯消耗糖浆成为「糖浆杯」，杯价 +45%（至少 +¥5）；当天未用完不保留。","weakness":"销量低时攒不到奖励；当天未用完的积累不保留。","partners":["batch","shaker","student"],"upgrades":[{"id":"brown_3_1","level":3,"status":"重构测试稿","name":"黑糖浓熬","text":"糖浆杯杯价再 +¥3。","spec":{"syrup_price":3},"stat_info":{"syrup_price":{"label":"糖浆杯额外杯价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"syrup_price","label":"糖浆杯额外杯价","before":0,"after":3,"text":"糖浆杯额外杯价：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"brown_3_2","level":3,"status":"重构测试稿","name":"热糖快泡","text":"糖浆杯开做时充能 0.5 秒。","spec":{"syrup_charge":0.5},"stat_info":{"syrup_charge":{"label":"糖浆杯开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"syrup_charge","label":"糖浆杯开做充能","before":0,"after":0.5,"text":"糖浆杯开做充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"brown_3_3","level":3,"status":"重构测试稿","name":"浅糖添味","text":"非糖浆杯每杯杯价 +¥1。","spec":{"nonsyrup_price":1},"stat_info":{"nonsyrup_price":{"label":"非糖浆杯杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"nonsyrup_price","label":"非糖浆杯杯价加成","before":0,"after":1,"text":"非糖浆杯杯价加成：¥0 → ¥1","mode":"add","unit":"¥"}]},{"id":"brown_3_4","level":3,"status":"重构测试稿","name":"熬糖先手","text":"开张：预先积累 1 次出杯（满 3 次直接获 1 份糖浆）。","spec":{"open_sugar_progress":1},"stat_info":{"open_sugar_progress":{"label":"开张糖浆积累","unit":"次","base":0,"mode":"add"}},"changes":[{"key":"open_sugar_progress","label":"开张糖浆积累","before":0,"after":1,"text":"开张糖浆积累：0次 → 1次","mode":"add","unit":"次"}]},{"id":"brown_3_5","level":3,"status":"重构测试稿","name":"热糖轻摇","text":"糖浆杯开做时加速 0.8 秒。","spec":{"syrup_haste":0.8},"stat_info":{"syrup_haste":{"label":"糖浆杯开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"syrup_haste","label":"糖浆杯开做加速","before":0,"after":0.8,"text":"糖浆杯开做加速：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"brown_3_6","level":3,"status":"重构测试稿","name":"头锅浓香","text":"当天第 1 杯糖浆杯，杯价再 +¥3。","spec":{"first_syrup_price":3},"stat_info":{"first_syrup_price":{"label":"首杯糖浆杯额外杯价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"first_syrup_price","label":"首杯糖浆杯额外杯价","before":0,"after":3,"text":"首杯糖浆杯额外杯价：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"brown_6_1","level":6,"status":"重构测试稿","name":"双熬焦糖","text":"糖浆杯杯价额外 +22%。","spec":{"syrup_cup_mult":0.22},"stat_info":{"syrup_cup_mult":{"label":"糖浆杯杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"syrup_cup_mult","label":"糖浆杯杯价加成","before":0,"after":0.22,"text":"糖浆杯杯价加成：0% → 22%","mode":"add","unit":"%"}],"keystone":true},{"id":"brown_6_2","level":6,"status":"重构测试稿","name":"热糖赶泡","text":"糖浆杯开做时充能 0.8 秒。","spec":{"syrup_charge":0.8},"stat_info":{"syrup_charge":{"label":"糖浆杯开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"syrup_charge","label":"糖浆杯开做充能","before":0,"after":0.8,"text":"糖浆杯开做充能：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"brown_6_3","level":6,"status":"重构测试稿","name":"浅糖留味","text":"非糖浆杯每杯杯价 +¥2。","spec":{"nonsyrup_price":2},"stat_info":{"nonsyrup_price":{"label":"非糖浆杯杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"nonsyrup_price","label":"非糖浆杯杯价加成","before":0,"after":2,"text":"非糖浆杯杯价加成：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"brown_6_4","level":6,"status":"重构测试稿","name":"熬糖抢先","text":"开张：预先积累 2 次出杯（满 3 次直接获 1 份糖浆）。","spec":{"open_sugar_progress":2},"stat_info":{"open_sugar_progress":{"label":"开张糖浆积累","unit":"次","base":0,"mode":"add"}},"changes":[{"key":"open_sugar_progress","label":"开张糖浆积累","before":0,"after":2,"text":"开张糖浆积累：0次 → 2次","mode":"add","unit":"次"}]},{"id":"brown_6_5","level":6,"status":"重构测试稿","name":"热糖快摇","text":"糖浆杯开做时加速 1.2 秒。","spec":{"syrup_haste":1.2},"stat_info":{"syrup_haste":{"label":"糖浆杯开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"syrup_haste","label":"糖浆杯开做加速","before":0,"after":1.2,"text":"糖浆杯开做加速：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"brown_6_6","level":6,"status":"重构测试稿","name":"头锅特香","text":"当天第 1 杯糖浆杯，杯价再 +¥5。","spec":{"first_syrup_price":5},"stat_info":{"first_syrup_price":{"label":"首杯糖浆杯额外杯价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"first_syrup_price","label":"首杯糖浆杯额外杯价","before":0,"after":5,"text":"首杯糖浆杯额外杯价：¥0 → ¥5","mode":"add","unit":"¥"}]},{"id":"brown_9_1","level":9,"status":"重构测试稿","name":"黑金糖浆","text":"糖浆杯杯价额外 +45%。","spec":{"syrup_cup_mult":0.45},"stat_info":{"syrup_cup_mult":{"label":"糖浆杯杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"syrup_cup_mult","label":"糖浆杯杯价加成","before":0,"after":0.45,"text":"糖浆杯杯价加成：0% → 45%","mode":"add","unit":"%"}],"keystone":true},{"id":"brown_9_2","level":9,"status":"重构测试稿","name":"热糖飞泡","text":"糖浆杯开做时充能 1.2 秒。","spec":{"syrup_charge":1.2},"stat_info":{"syrup_charge":{"label":"糖浆杯开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"syrup_charge","label":"糖浆杯开做充能","before":0,"after":1.2,"text":"糖浆杯开做充能：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"brown_9_3","level":9,"status":"重构测试稿","name":"浅糖回味","text":"非糖浆杯每杯杯价 +¥3。","spec":{"nonsyrup_price":3},"stat_info":{"nonsyrup_price":{"label":"非糖浆杯杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"nonsyrup_price","label":"非糖浆杯杯价加成","before":0,"after":3,"text":"非糖浆杯杯价加成：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"brown_9_4","level":9,"status":"重构测试稿","name":"熬糖早成","text":"开张：预先积累 3 次出杯（满 3 次直接获 1 份糖浆）。","spec":{"open_sugar_progress":3},"stat_info":{"open_sugar_progress":{"label":"开张糖浆积累","unit":"次","base":0,"mode":"add"}},"changes":[{"key":"open_sugar_progress","label":"开张糖浆积累","before":0,"after":3,"text":"开张糖浆积累：0次 → 3次","mode":"add","unit":"次"}]},{"id":"brown_9_5","level":9,"status":"重构测试稿","name":"热糖长摇","text":"糖浆杯开做时加速 2 秒。","spec":{"syrup_haste":2},"stat_info":{"syrup_haste":{"label":"糖浆杯开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"syrup_haste","label":"糖浆杯开做加速","before":0,"after":2,"text":"糖浆杯开做加速：0秒 → 2秒","mode":"add","unit":"秒"}]},{"id":"brown_9_6","level":9,"status":"重构测试稿","name":"头锅爆卖","text":"糖浆杯杯价额外 +28%，且当天第 1 杯糖浆杯再 +¥12。","spec":{"syrup_cup_mult":0.28,"first_syrup_price":12},"stat_info":{"syrup_cup_mult":{"label":"糖浆杯杯价加成","base":0,"mode":"add","unit":"%"},"first_syrup_price":{"label":"首杯糖浆杯额外杯价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"syrup_cup_mult","label":"糖浆杯杯价加成","before":0,"after":0.28,"text":"糖浆杯杯价加成：0% → 28%","mode":"add","unit":"%"},{"key":"first_syrup_price","label":"首杯糖浆杯额外杯价","before":0,"after":12,"text":"首杯糖浆杯额外杯价：¥0 → ¥12","mode":"add","unit":"¥"}],"keystone":true}],"line":"奶茶","seconds":4,"name":"三熬黑糖","stat_info":{"syrup_price":{"label":"每3杯后的杯价加成","unit":"¥","base":3,"mode":"add"},"syrup_charge":{"label":"奖励杯开做充能","unit":"秒","base":0,"mode":"add"},"nonsyrup_price":{"label":"非奖励杯加价","unit":"¥","base":0,"mode":"add"},"open_sugar_progress":{"label":"开张出杯积累","unit":"次","base":0,"mode":"add"},"syrup_haste":{"label":"奖励杯开做加速","unit":"秒","base":0,"mode":"add"},"first_syrup_price":{"label":"首次奖励杯额外加价","unit":"¥","base":0,"mode":"add"}},"purchase_price":26,"ordinary_growth":[11,12.5,14.5,16.5,18.5,20.5,22.5,24.5,26.5],"ordinary_attribute":"每杯基础售价（¥）","primary_trigger":"每完成三杯","primary_reward":"下一杯加价","curve_status":"测试提案；与关键等级能力分开累计","sale":11,"original_name":"黑糖奶茶","flavor":"火候归师傅管，锅底归实习生刷。","art_brief":"明显黑糖挂壁的高杯，三颗方糖与小铜勺；三杯积累，下一杯兑现糖浆。","art_path":"art/brown-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["开张","出杯","充能","加速"],"basic_topics":["orders","growth","types"]},{"id":"grape","kind":"饮品","base":"满料时，每杯杯价 +25%（至少 +¥4）。","summary":"果料备满，出杯又快又贵。","role":"果料备满，出杯又快又贵。","example":"开做一杯前有 3 份备料，本杯杯价 +25%（至少 +¥4）；做完才补到 3 份，则从下一杯生效。","weakness":"需要先补足备料；刚开门时较慢。","partners":["prep","linkage","shaker"],"upgrades":[{"id":"grape_3_1","level":3,"status":"重构测试稿","name":"满杯果香","text":"满料时，每杯杯价再 +¥2。","spec":{"full_prep_price":2},"stat_info":{"full_prep_price":{"label":"满料额外杯价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"full_prep_price","label":"满料额外杯价","before":0,"after":2,"text":"满料额外杯价：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"grape_3_2","level":3,"status":"重构测试稿","name":"交单快做","text":"交单：自身充能 0.4 秒。","spec":{"order_charge":0.4},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":0.4,"text":"交单充能：0秒 → 0.4秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"grape_3_3","level":3,"status":"重构测试稿","name":"果篮先备","text":"开张：自身备料 +1 份。","spec":{"open_prep":1},"stat_info":{"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"open_prep","label":"开张备料","before":0,"after":1,"text":"开张备料：0份 → 1份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"grape_3_4","level":3,"status":"重构测试稿","name":"满篮快泡","text":"出杯：若已满料，自身充能 0.2 秒。","spec":{"full_prep_cup_charge":0.2},"stat_info":{"full_prep_cup_charge":{"label":"满料出杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"full_prep_cup_charge","label":"满料出杯充能","before":0,"after":0.2,"text":"满料出杯充能：0秒 → 0.2秒","mode":"add","unit":"秒"}]},{"id":"grape_3_5","level":3,"status":"重构测试稿","name":"细切果料","text":"每份备料额外减少基础制作时间的 2%。","spec":{"prep_reduction":0.02},"stat_info":{"prep_reduction":{"label":"每份备料减时","unit":"%","base":0.1,"mode":"add"}},"changes":[{"key":"prep_reduction","label":"每份备料减时","before":0.1,"after":0.12000000000000001,"text":"每份备料减时：10% → 12%","mode":"add","unit":"%"}]},{"id":"grape_3_6","level":3,"status":"重构测试稿","name":"满篮收账","text":"交单：若已满料，额外 +¥2。","spec":{"full_prep_order_cash":2},"stat_info":{"full_prep_order_cash":{"label":"满料交单收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"full_prep_order_cash","label":"满料交单收入","before":0,"after":2,"text":"满料交单收入：¥0 → ¥2","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"grape_6_1","level":6,"status":"重构测试稿","name":"鲜果满溢","text":"满料时，每杯杯价额外 +16%。","spec":{"full_prep_mult":0.16},"stat_info":{"full_prep_mult":{"label":"满料杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"full_prep_mult","label":"满料杯价加成","before":0,"after":0.16,"text":"满料杯价加成：0% → 16%","mode":"add","unit":"%"}],"keystone":true},{"id":"grape_6_2","level":6,"status":"重构测试稿","name":"交单熟做","text":"交单：自身充能 0.7 秒。","spec":{"order_charge":0.7},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":0.7,"text":"交单充能：0秒 → 0.7秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"grape_6_3","level":6,"status":"重构测试稿","name":"果篮早备","text":"开张：自身备料 +2 份。","spec":{"open_prep":2},"stat_info":{"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"open_prep","label":"开张备料","before":0,"after":2,"text":"开张备料：0份 → 2份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"grape_6_4","level":6,"status":"重构测试稿","name":"满篮熟泡","text":"出杯：若已满料，自身充能 0.35 秒。","spec":{"full_prep_cup_charge":0.35},"stat_info":{"full_prep_cup_charge":{"label":"满料出杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"full_prep_cup_charge","label":"满料出杯充能","before":0,"after":0.35,"text":"满料出杯充能：0秒 → 0.35秒","mode":"add","unit":"秒"}]},{"id":"grape_6_5","level":6,"status":"重构测试稿","name":"巧切果料","text":"每份备料额外减少基础制作时间的 3%。","spec":{"prep_reduction":0.03},"stat_info":{"prep_reduction":{"label":"每份备料减时","unit":"%","base":0.1,"mode":"add"}},"changes":[{"key":"prep_reduction","label":"每份备料减时","before":0.1,"after":0.13,"text":"每份备料减时：10% → 13%","mode":"add","unit":"%"}]},{"id":"grape_6_6","level":6,"status":"重构测试稿","name":"满篮盈账","text":"交单：若已满料，额外 +¥3。","spec":{"full_prep_order_cash":3},"stat_info":{"full_prep_order_cash":{"label":"满料交单收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"full_prep_order_cash","label":"满料交单收入","before":0,"after":3,"text":"满料交单收入：¥0 → ¥3","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"grape_9_1","level":9,"status":"重构测试稿","name":"爆浆葡萄","text":"满料时，每杯杯价额外 +32%。","spec":{"full_prep_mult":0.32},"stat_info":{"full_prep_mult":{"label":"满料杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"full_prep_mult","label":"满料杯价加成","before":0,"after":0.32,"text":"满料杯价加成：0% → 32%","mode":"add","unit":"%"}],"keystone":true},{"id":"grape_9_2","level":9,"status":"重构测试稿","name":"交单畅做","text":"交单：自身充能 1 秒。","spec":{"order_charge":1},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":1,"text":"交单充能：0秒 → 1秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"grape_9_3","level":9,"status":"重构测试稿","name":"果篮齐备","text":"开张：自身备料 +3 份。","spec":{"open_prep":3},"stat_info":{"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"open_prep","label":"开张备料","before":0,"after":3,"text":"开张备料：0份 → 3份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"grape_9_4","level":9,"status":"重构测试稿","name":"满篮飞泡","text":"出杯：若已满料，自身充能 0.5 秒。","spec":{"full_prep_cup_charge":0.5},"stat_info":{"full_prep_cup_charge":{"label":"满料出杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"full_prep_cup_charge","label":"满料出杯充能","before":0,"after":0.5,"text":"满料出杯充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"grape_9_5","level":9,"status":"重构测试稿","name":"精切果料","text":"每份备料额外减少基础制作时间的 4%。","spec":{"prep_reduction":0.04},"stat_info":{"prep_reduction":{"label":"每份备料减时","unit":"%","base":0.1,"mode":"add"}},"changes":[{"key":"prep_reduction","label":"每份备料减时","before":0.1,"after":0.14,"text":"每份备料减时：10% → 14%","mode":"add","unit":"%"}]},{"id":"grape_9_6","level":9,"status":"重构测试稿","name":"满篮狂赚","text":"满料交单额外 +¥10；满料时每杯杯价额外 +18%。","spec":{"full_prep_order_cash":10,"full_prep_mult":0.18},"stat_info":{"full_prep_order_cash":{"label":"满料交单收入","unit":"¥","base":0,"mode":"add"},"full_prep_mult":{"label":"满料杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"full_prep_order_cash","label":"满料交单收入","before":0,"after":10,"text":"满料交单收入：¥0 → ¥10","mode":"add","unit":"¥"},{"key":"full_prep_mult","label":"满料杯价加成","before":0,"after":0.18,"text":"满料杯价加成：0% → 18%","mode":"add","unit":"%"}],"shared_family":"共用触发与直接效果（有意复用）","keystone":true}],"line":"果茶","seconds":4.7,"name":"满仓葡萄","stat_info":{"full_prep_price":{"label":"满料杯价加成","unit":"¥","base":1,"mode":"add"},"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"},"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"},"full_prep_cup_charge":{"label":"满料出杯充能","unit":"秒","base":0,"mode":"add"},"prep_reduction":{"label":"每份备料减时","unit":"%","base":0.1,"mode":"add"},"full_prep_order_cash":{"label":"满料交单收入","unit":"¥","base":0,"mode":"add"}},"purchase_price":24,"ordinary_growth":[13,14.5,16,17.5,19,21,23,25,27],"ordinary_attribute":"每杯基础售价（¥）","primary_trigger":"逐杯备料","primary_reward":"自身持续热机","curve_status":"测试提案；与关键等级能力分开累计","sale":13,"original_name":"葡萄果茶","flavor":"葡萄来面试，带了一整串亲友。","art_brief":"紫葡萄果茶配整齐满料小果盒；满层更快，并兑现售价。","art_path":"art/grape-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["开张","出杯","交单","充能","备料"],"basic_topics":["orders","growth","types"]},{"id":"lemon","kind":"饮品","base":"满 3 份备料开做消耗 2 份：充能 1.5 秒且本杯杯价 +25%。","summary":"消耗备料，换来这一杯的爆发。","role":"花备料，换来这一杯的爆发。","example":"开做任一杯前有 3 份备料，会先花 2 份充能 1.5 秒，并按剩余 1 份备料计算本杯制作时间。","weakness":"消耗备料会暂时损失备料提速。","partners":["prep","cooler","orange"],"upgrades":[{"id":"lemon_3_1","level":3,"status":"重构测试稿","name":"柠檬猛榨","text":"消耗备料的杯，额外充能 0.5 秒。","spec":{"spend_charge":0.5},"stat_info":{"spend_charge":{"label":"消耗备料充能","unit":"秒","base":1.5,"mode":"add"}},"changes":[{"key":"spend_charge","label":"消耗备料充能","before":1.5,"after":2.0,"text":"消耗备料充能：1.5秒 → 2秒","mode":"add","unit":"秒"}]},{"id":"lemon_3_2","level":3,"status":"重构测试稿","name":"第一口鲜","text":"消耗备料的杯，杯价 +¥3。","spec":{"spend_cup_price":3},"stat_info":{"spend_cup_price":{"label":"消耗备料单杯加价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"spend_cup_price","label":"消耗备料单杯加价","before":0,"after":3,"text":"消耗备料单杯加价：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"lemon_3_3","level":3,"status":"重构测试稿","name":"鲜果回篮","text":"交单：若本单消耗过备料，自身备料 +1 份。","spec":{"spend_order_refund":1},"stat_info":{"spend_order_refund":{"label":"消耗备料后交单补料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"spend_order_refund","label":"消耗备料后交单补料","before":0,"after":1,"text":"消耗备料后交单补料：0份 → 1份","mode":"add","unit":"份"}]},{"id":"lemon_3_4","level":3,"status":"重构测试稿","name":"鲜榨先备","text":"开张：自身备料 +1 份。","spec":{"open_prep":1},"stat_info":{"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"open_prep","label":"开张备料","before":0,"after":1,"text":"开张备料：0份 → 1份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"lemon_3_5","level":3,"status":"重构测试稿","name":"榨后轻摇","text":"消耗备料的杯，额外加速 0.8 秒。","spec":{"spend_haste":0.8},"stat_info":{"spend_haste":{"label":"消耗备料单杯加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"spend_haste","label":"消耗备料单杯加速","before":0,"after":0.8,"text":"消耗备料单杯加速：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"lemon_3_6","level":3,"status":"重构测试稿","name":"鲜榨传力","text":"消耗备料时，其他饮品各充能 0.2 秒。","spec":{"spend_other_charge":0.2},"stat_info":{"spend_other_charge":{"label":"消耗备料支援充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"spend_other_charge","label":"消耗备料支援充能","before":0,"after":0.2,"text":"消耗备料支援充能：0秒 → 0.2秒","mode":"add","unit":"秒"}]},{"id":"lemon_6_1","level":6,"status":"重构测试稿","name":"柠檬强榨","text":"消耗备料的杯，额外充能 0.8 秒。","spec":{"spend_charge":0.8},"stat_info":{"spend_charge":{"label":"消耗备料充能","unit":"秒","base":1.5,"mode":"add"}},"changes":[{"key":"spend_charge","label":"消耗备料充能","before":1.5,"after":2.3,"text":"消耗备料充能：1.5秒 → 2.3秒","mode":"add","unit":"秒"}]},{"id":"lemon_6_2","level":6,"status":"重构测试稿","name":"猛榨暴击","text":"消耗备料的杯，杯价再 +22%。","spec":{"spend_cup_mult":0.22},"stat_info":{"spend_cup_mult":{"label":"榨料杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"spend_cup_mult","label":"榨料杯价加成","before":0,"after":0.22,"text":"榨料杯价加成：0% → 22%","mode":"add","unit":"%"}],"keystone":true},{"id":"lemon_6_3","level":6,"status":"重构测试稿","name":"鲜果归篮","text":"交单：若本单消耗过备料，自身备料 +2 份。","spec":{"spend_order_refund":2},"stat_info":{"spend_order_refund":{"label":"消耗备料后交单补料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"spend_order_refund","label":"消耗备料后交单补料","before":0,"after":2,"text":"消耗备料后交单补料：0份 → 2份","mode":"add","unit":"份"}]},{"id":"lemon_6_4","level":6,"status":"重构测试稿","name":"鲜榨早备","text":"开张：自身备料 +2 份。","spec":{"open_prep":2},"stat_info":{"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"open_prep","label":"开张备料","before":0,"after":2,"text":"开张备料：0份 → 2份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"lemon_6_5","level":6,"status":"重构测试稿","name":"榨后快摇","text":"消耗备料的杯，额外加速 1.2 秒。","spec":{"spend_haste":1.2},"stat_info":{"spend_haste":{"label":"消耗备料单杯加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"spend_haste","label":"消耗备料单杯加速","before":0,"after":1.2,"text":"消耗备料单杯加速：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"lemon_6_6","level":6,"status":"重构测试稿","name":"鲜榨接力","text":"消耗备料时，其他饮品各充能 0.35 秒。","spec":{"spend_other_charge":0.35},"stat_info":{"spend_other_charge":{"label":"消耗备料支援充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"spend_other_charge","label":"消耗备料支援充能","before":0,"after":0.35,"text":"消耗备料支援充能：0秒 → 0.35秒","mode":"add","unit":"秒"}]},{"id":"lemon_9_1","level":9,"status":"重构测试稿","name":"极速连榨","text":"消耗备料额外充能 1.6 秒且杯价 +25%。","spec":{"spend_charge":1.6,"spend_cup_mult":0.25},"stat_info":{"spend_charge":{"label":"消耗备料充能","unit":"秒","base":1.5,"mode":"add"},"spend_cup_mult":{"label":"榨料杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"spend_charge","label":"消耗备料充能","before":1.5,"after":3.1,"text":"消耗备料充能：1.5秒 → 3.1秒","mode":"add","unit":"秒"},{"key":"spend_cup_mult","label":"榨料杯价加成","before":0,"after":0.25,"text":"榨料杯价加成：0% → 25%","mode":"add","unit":"%"}],"keystone":true},{"id":"lemon_9_2","level":9,"status":"重构测试稿","name":"极萃鲜榨","text":"消耗备料的杯，杯价再 +45%。","spec":{"spend_cup_mult":0.45},"stat_info":{"spend_cup_mult":{"label":"榨料杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"spend_cup_mult","label":"榨料杯价加成","before":0,"after":0.45,"text":"榨料杯价加成：0% → 45%","mode":"add","unit":"%"}],"keystone":true},{"id":"lemon_9_3","level":9,"status":"重构测试稿","name":"鲜果满篮","text":"交单：若本单消耗过备料，自身备料 +3 份。","spec":{"spend_order_refund":3},"stat_info":{"spend_order_refund":{"label":"消耗备料后交单补料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"spend_order_refund","label":"消耗备料后交单补料","before":0,"after":3,"text":"消耗备料后交单补料：0份 → 3份","mode":"add","unit":"份"}]},{"id":"lemon_9_4","level":9,"status":"重构测试稿","name":"鲜榨齐备","text":"开张：自身备料 +3 份。","spec":{"open_prep":3},"stat_info":{"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"open_prep","label":"开张备料","before":0,"after":3,"text":"开张备料：0份 → 3份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"lemon_9_5","level":9,"status":"重构测试稿","name":"榨后长摇","text":"消耗备料的杯，额外加速 2 秒。","spec":{"spend_haste":2},"stat_info":{"spend_haste":{"label":"消耗备料单杯加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"spend_haste","label":"消耗备料单杯加速","before":0,"after":2,"text":"消耗备料单杯加速：0秒 → 2秒","mode":"add","unit":"秒"}]},{"id":"lemon_9_6","level":9,"status":"重构测试稿","name":"鲜榨合力","text":"消耗备料时，其他饮品各充能 0.5 秒。","spec":{"spend_other_charge":0.5},"stat_info":{"spend_other_charge":{"label":"消耗备料支援充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"spend_other_charge","label":"消耗备料支援充能","before":0,"after":0.5,"text":"消耗备料支援充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]}],"line":"果茶","seconds":4.5,"name":"爆榨柠檬","stat_info":{"spend_charge":{"label":"消耗备料单杯充能","unit":"秒","base":1.2,"mode":"add"},"spend_cup_price":{"label":"消耗备料单杯加价","unit":"¥","base":0,"mode":"add"},"spend_order_refund":{"label":"消耗备料后交单补料","unit":"份","base":0,"mode":"add"},"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"},"spend_haste":{"label":"消耗备料单杯加速","unit":"秒","base":0,"mode":"add"},"spend_other_charge":{"label":"消耗备料支援充能","unit":"秒","base":0,"mode":"add"}},"purchase_price":22,"ordinary_growth":[12.5,14,15.5,17,18.5,20,22,24,26],"ordinary_attribute":"每杯基础售价（¥）","primary_trigger":"每杯满料","primary_reward":"消耗备料爆发","curve_status":"测试提案；与关键等级能力分开累计","sale":12.5,"original_name":"柠檬果茶","flavor":"柠檬没说话。榨汁机替它喊了出来。","art_brief":"柠檬半果向杯中爆榨，果汁集中向内；消耗备料换开工爆发。","art_path":"art/lemon-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["开张","交单","充能","加速","备料"],"basic_topics":["orders","growth","types"]},{"id":"orange","kind":"饮品","base":"交单：自身备料 +1 份；单杯交单额外充能 0.5 秒。","summary":"订单交得勤，果料补得快。","role":"订单交得勤，果料补得快。","example":"完成一张单杯订单，出杯补 1 份、交单再补 1 份，共补 2 份备料。","weakness":"长订单交单次数少；备料满了后不能继续囤。","partners":["promoter","starter","prep"],"upgrades":[{"id":"orange_3_1","level":3,"status":"重构测试稿","name":"鲜橙轻装","text":"单杯订单，杯价 +¥2。","spec":{"single_price":2},"stat_info":{"single_price":{"label":"单杯订单杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"single_price","label":"单杯订单杯价加成","before":0,"after":2,"text":"单杯订单杯价加成：¥0 → ¥2","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"orange_3_2","level":3,"status":"重构测试稿","name":"鲜切先备","text":"开张：自身备料 +1 份。","spec":{"open_prep":1},"stat_info":{"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"open_prep","label":"开张备料","before":0,"after":1,"text":"开张备料：0份 → 1份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"orange_3_3","level":3,"status":"重构测试稿","name":"双料快做","text":"有至少 2 份备料时，每单第一杯开做充能 0.3 秒。","spec":{"two_prep_first_charge":0.3},"stat_info":{"two_prep_first_charge":{"label":"双料首杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"two_prep_first_charge","label":"双料首杯充能","before":0,"after":0.3,"text":"双料首杯充能：0秒 → 0.3秒","mode":"add","unit":"秒"}]},{"id":"orange_3_4","level":3,"status":"重构测试稿","name":"橙香熟客","text":"交单：从自身当天第 3 单起，额外 +¥2。","spec":{"third_order_cash":2},"stat_info":{"third_order_cash":{"label":"第 3 单起收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"third_order_cash","label":"第 3 单起收入","before":0,"after":2,"text":"第 3 单起收入：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"orange_3_5","level":3,"status":"重构测试稿","name":"鲜切接泡","text":"交单：自身充能 0.3 秒。","spec":{"order_charge":0.3},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":0.3,"text":"交单充能：0秒 → 0.3秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"orange_3_6","level":3,"status":"重构测试稿","name":"鲜橙满账","text":"交单：若已满料，额外 +¥2。","spec":{"full_prep_order_cash":2},"stat_info":{"full_prep_order_cash":{"label":"满料交单收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"full_prep_order_cash","label":"满料交单收入","before":0,"after":2,"text":"满料交单收入：¥0 → ¥2","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"orange_6_1","level":6,"status":"重构测试稿","name":"鲜橙独享","text":"单杯订单，杯价额外 +16%。","spec":{"single_cup_mult":0.16},"stat_info":{"single_cup_mult":{"label":"单杯订单杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"single_cup_mult","label":"单杯订单杯价加成","before":0,"after":0.16,"text":"单杯订单杯价加成：0% → 16%","mode":"add","unit":"%"}],"shared_family":"共用触发与直接效果（有意复用）","keystone":true},{"id":"orange_6_2","level":6,"status":"重构测试稿","name":"鲜切早备","text":"开张：自身备料 +2 份。","spec":{"open_prep":2},"stat_info":{"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"open_prep","label":"开张备料","before":0,"after":2,"text":"开张备料：0份 → 2份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"orange_6_3","level":6,"status":"重构测试稿","name":"双料熟做","text":"有至少 2 份备料时，每单第一杯开做充能 0.5 秒。","spec":{"two_prep_first_charge":0.5},"stat_info":{"two_prep_first_charge":{"label":"双料首杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"two_prep_first_charge","label":"双料首杯充能","before":0,"after":0.5,"text":"双料首杯充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"orange_6_4","level":6,"status":"重构测试稿","name":"橙香常客","text":"交单：从自身当天第 3 单起，额外 +¥3。","spec":{"third_order_cash":3},"stat_info":{"third_order_cash":{"label":"第 3 单起收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"third_order_cash","label":"第 3 单起收入","before":0,"after":3,"text":"第 3 单起收入：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"orange_6_5","level":6,"status":"重构测试稿","name":"鲜切快泡","text":"交单：自身充能 0.6 秒。","spec":{"order_charge":0.6},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":0.6,"text":"交单充能：0秒 → 0.6秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"orange_6_6","level":6,"status":"重构测试稿","name":"鲜橙盈账","text":"交单：若已满料，额外 +¥3。","spec":{"full_prep_order_cash":3},"stat_info":{"full_prep_order_cash":{"label":"满料交单收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"full_prep_order_cash","label":"满料交单收入","before":0,"after":3,"text":"满料交单收入：¥0 → ¥3","mode":"add","unit":"¥"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"orange_9_1","level":9,"status":"重构测试稿","name":"金橙招牌","text":"单杯订单，杯价额外 +30%。","spec":{"single_cup_mult":0.3},"stat_info":{"single_cup_mult":{"label":"单杯订单杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"single_cup_mult","label":"单杯订单杯价加成","before":0,"after":0.3,"text":"单杯订单杯价加成：0% → 30%","mode":"add","unit":"%"}],"shared_family":"共用触发与直接效果（有意复用）","keystone":true},{"id":"orange_9_2","level":9,"status":"重构测试稿","name":"鲜切齐备","text":"开张：自身备料 +3 份。","spec":{"open_prep":3},"stat_info":{"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"open_prep","label":"开张备料","before":0,"after":3,"text":"开张备料：0份 → 3份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"orange_9_3","level":9,"status":"重构测试稿","name":"双料畅做","text":"有至少 2 份备料时，每单第一杯开做充能 0.8 秒。","spec":{"two_prep_first_charge":0.8},"stat_info":{"two_prep_first_charge":{"label":"双料首杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"two_prep_first_charge","label":"双料首杯充能","before":0,"after":0.8,"text":"双料首杯充能：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"orange_9_4","level":9,"status":"重构测试稿","name":"橙香老客","text":"交单：从自身当天第 3 单起，额外 +¥5。","spec":{"third_order_cash":5},"stat_info":{"third_order_cash":{"label":"第 3 单起收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"third_order_cash","label":"第 3 单起收入","before":0,"after":5,"text":"第 3 单起收入：¥0 → ¥5","mode":"add","unit":"¥"}]},{"id":"orange_9_5","level":9,"status":"重构测试稿","name":"鲜切飞泡","text":"交单：自身充能 1 秒。","spec":{"order_charge":1},"stat_info":{"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_charge","label":"交单充能","before":0,"after":1,"text":"交单充能：0秒 → 1秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"orange_9_6","level":9,"status":"重构测试稿","name":"满橙狂潮","text":"满料交单额外 +¥10；单杯订单杯价额外 +18%。","spec":{"full_prep_order_cash":10,"single_cup_mult":0.18},"stat_info":{"full_prep_order_cash":{"label":"满料交单收入","unit":"¥","base":0,"mode":"add"},"single_cup_mult":{"label":"单杯订单杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"full_prep_order_cash","label":"满料交单收入","before":0,"after":10,"text":"满料交单收入：¥0 → ¥10","mode":"add","unit":"¥"},{"key":"single_cup_mult","label":"单杯订单杯价加成","before":0,"after":0.18,"text":"单杯订单杯价加成：0% → 18%","mode":"add","unit":"%"}],"shared_family":"共用触发与直接效果（有意复用）","keystone":true}],"line":"果茶","seconds":4.8,"name":"单单鲜橙","stat_info":{"single_price":{"label":"单杯单加价","unit":"¥","base":0,"mode":"add"},"open_prep":{"label":"开张备料","unit":"份","base":0,"mode":"add"},"two_prep_first_charge":{"label":"双料首杯充能","unit":"秒","base":0,"mode":"add"},"third_order_cash":{"label":"第3单起收入","unit":"¥","base":0,"mode":"add"},"order_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"},"full_prep_order_cash":{"label":"满料交单收入","unit":"¥","base":0,"mode":"add"}},"purchase_price":25,"ordinary_growth":[13,14.5,16,17.5,19,20.5,22.5,24.5,26.5],"ordinary_attribute":"每杯基础售价（¥）","primary_trigger":"交单补料","primary_reward":"多单热机","curve_status":"测试提案；与关键等级能力分开累计","sale":13,"original_name":"鲜橙果茶","flavor":"“鲜榨”两个字，橙子每次都亲自到场。","art_brief":"鲜橙杯与切片果篮、交清的小票；订单越多，补料越快。","art_path":"art/orange-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["开张","交单","充能","备料"],"basic_topics":["orders","growth","types"]},{"id":"veteran","kind":"员工","base":"打烊加班 +2 秒；加班期间交单整单收入 +20%。","summary":"打烊后，把手上的订单再做一会儿。","role":"打烊后，把手上的单再做一会儿。","example":"倒计时归零后不再接客，已接订单还能继续制作 2 秒，期间交单整单收入 +20%。","weakness":"加班不接新客，也不能保继承到明天。","partners":["jasmine","starter","tangerine"],"upgrades":[{"id":"veteran_3_1","level":3,"status":"重构测试稿","name":"早来一会","text":"开张：营业时间增加 1.5 秒。","spec":{"normal_time":1.5},"stat_info":{"normal_time":{"label":"额外营业时间","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"normal_time","label":"额外营业时间","before":0,"after":1.5,"text":"额外营业时间：0秒 → 1.5秒","mode":"add","unit":"秒"}]},{"id":"veteran_3_2","level":3,"status":"重构测试稿","name":"晚班加把劲","text":"打烊加班时长增加 1 秒。","spec":{"overtime":1},"stat_info":{"overtime":{"label":"打烊加班时长","unit":"秒","base":2,"mode":"add"}},"changes":[{"key":"overtime","label":"打烊加班时长","before":2,"after":3,"text":"打烊加班时长：2秒 → 3秒","mode":"add","unit":"秒"}]},{"id":"veteran_3_3","level":3,"status":"重构测试稿","name":"交接留时","text":"提前清场时，剩余正常时间的 65% 继承到明天（上限 +10 秒）。","spec":{"carry_ratio":0.65},"stat_info":{"carry_ratio":{"label":"剩余时间保留比例","unit":"%","base":0.5,"mode":"max"}},"changes":[{"key":"carry_ratio","label":"剩余时间保留比例","before":0.5,"after":0.65,"text":"剩余时间保留比例：50% → 65%","mode":"max","unit":"%"}]},{"id":"veteran_3_4","level":3,"status":"重构测试稿","name":"末班轻摇","text":"正常营业还剩 5 秒时，所有饮品加速 0.8 秒。","spec":{"late_all_haste":0.8},"stat_info":{"late_all_haste":{"label":"末 5 秒全店加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"late_all_haste","label":"末 5 秒全店加速","before":0,"after":0.8,"text":"末 5 秒全店加速：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"veteran_3_5","level":3,"status":"重构测试稿","name":"加班帮手","text":"进入加班时，所有饮品充能 0.5 秒。","spec":{"overtime_charge":0.5},"stat_info":{"overtime_charge":{"label":"加班开始全店充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"overtime_charge","label":"加班开始全店充能","before":0,"after":0.5,"text":"加班开始全店充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"veteran_3_6","level":3,"status":"重构测试稿","name":"收工茶钱","text":"正常营业最后 5 秒及加班期间交单，额外 +¥2。","spec":{"late_order_cash":2},"stat_info":{"late_order_cash":{"label":"末段交单收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"late_order_cash","label":"末段交单收入","before":0,"after":2,"text":"末段交单收入：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"veteran_6_1","level":6,"status":"重构测试稿","name":"多守一会","text":"开张：营业时间增加 2.5 秒。","spec":{"normal_time":2.5},"stat_info":{"normal_time":{"label":"额外营业时间","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"normal_time","label":"额外营业时间","before":0,"after":2.5,"text":"额外营业时间：0秒 → 2.5秒","mode":"add","unit":"秒"}]},{"id":"veteran_6_2","level":6,"status":"重构测试稿","name":"深夜黄金档","text":"加班期间交单整单收入额外 +20%。","spec":{"overtime_order_mult":0.2},"stat_info":{"overtime_order_mult":{"label":"加班整单收入加成","base":0.2,"mode":"add","unit":"%"}},"changes":[{"key":"overtime_order_mult","label":"加班整单收入加成","before":0.2,"after":0.4,"text":"加班整单收入加成：20% → 40%","mode":"add","unit":"%"}],"keystone":true},{"id":"veteran_6_3","level":6,"status":"重构测试稿","name":"交接长时","text":"提前清场时，剩余正常时间的 75% 继承到明天（上限 +10 秒）。","spec":{"carry_ratio":0.75},"stat_info":{"carry_ratio":{"label":"剩余时间保留比例","unit":"%","base":0.5,"mode":"max"}},"changes":[{"key":"carry_ratio","label":"剩余时间保留比例","before":0.5,"after":0.75,"text":"剩余时间保留比例：50% → 75%","mode":"max","unit":"%"}]},{"id":"veteran_6_4","level":6,"status":"重构测试稿","name":"末班快摇","text":"正常营业还剩 5 秒时，所有饮品加速 1.2 秒。","spec":{"late_all_haste":1.2},"stat_info":{"late_all_haste":{"label":"末 5 秒全店加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"late_all_haste","label":"末 5 秒全店加速","before":0,"after":1.2,"text":"末 5 秒全店加速：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"veteran_6_5","level":6,"status":"重构测试稿","name":"加班熟手","text":"进入加班时，所有饮品充能 0.8 秒。","spec":{"overtime_charge":0.8},"stat_info":{"overtime_charge":{"label":"加班开始全店充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"overtime_charge","label":"加班开始全店充能","before":0,"after":0.8,"text":"加班开始全店充能：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"veteran_6_6","level":6,"status":"重构测试稿","name":"收工赏钱","text":"正常营业最后 5 秒及加班期间交单，额外 +¥4。","spec":{"late_order_cash":4},"stat_info":{"late_order_cash":{"label":"末段交单收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"late_order_cash","label":"末段交单收入","before":0,"after":4,"text":"末段交单收入：¥0 → ¥4","mode":"add","unit":"¥"}]},{"id":"veteran_9_1","level":9,"status":"重构测试稿","name":"全天值守","text":"开张：营业时间增加 3.5 秒。","spec":{"normal_time":3.5},"stat_info":{"normal_time":{"label":"额外营业时间","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"normal_time","label":"额外营业时间","before":0,"after":3.5,"text":"额外营业时间：0秒 → 3.5秒","mode":"add","unit":"秒"}]},{"id":"veteran_9_2","level":9,"status":"重构测试稿","name":"午夜暴赚","text":"打烊加班时长 +3 秒；加班期间交单整单收入再 +40%。","spec":{"overtime":3,"overtime_order_mult":0.4},"stat_info":{"overtime":{"label":"打烊加班时长","unit":"秒","base":2,"mode":"add"},"overtime_order_mult":{"label":"加班整单收入加成","base":0.2,"mode":"add","unit":"%"}},"changes":[{"key":"overtime","label":"打烊加班时长","before":2,"after":5,"text":"打烊加班时长：2秒 → 5秒","mode":"add","unit":"秒"},{"key":"overtime_order_mult","label":"加班整单收入加成","before":0.2,"after":0.6000000000000001,"text":"加班整单收入加成：20% → 60%","mode":"add","unit":"%"}],"keystone":true},{"id":"veteran_9_3","level":9,"status":"重构测试稿","name":"交接余裕","text":"提前清场时，剩余正常时间的 85% 继承到明天（上限 +10 秒）。","spec":{"carry_ratio":0.85},"stat_info":{"carry_ratio":{"label":"剩余时间保留比例","unit":"%","base":0.5,"mode":"max"}},"changes":[{"key":"carry_ratio","label":"剩余时间保留比例","before":0.5,"after":0.85,"text":"剩余时间保留比例：50% → 85%","mode":"max","unit":"%"}]},{"id":"veteran_9_4","level":9,"status":"重构测试稿","name":"末班长摇","text":"正常营业还剩 5 秒时，所有饮品加速 2 秒。","spec":{"late_all_haste":2},"stat_info":{"late_all_haste":{"label":"末 5 秒全店加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"late_all_haste","label":"末 5 秒全店加速","before":0,"after":2,"text":"末 5 秒全店加速：0秒 → 2秒","mode":"add","unit":"秒"}]},{"id":"veteran_9_5","level":9,"status":"重构测试稿","name":"加班能手","text":"进入加班时，所有饮品充能 1.2 秒。","spec":{"overtime_charge":1.2},"stat_info":{"overtime_charge":{"label":"加班开始全店充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"overtime_charge","label":"加班开始全店充能","before":0,"after":1.2,"text":"加班开始全店充能：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"veteran_9_6","level":9,"status":"重构测试稿","name":"收工狂欢","text":"正常营业最后 5 秒及加班期间交单额外 +¥10；加班期间交单整单收入再 +28%。","spec":{"late_order_cash":10,"overtime_order_mult":0.28},"stat_info":{"late_order_cash":{"label":"末段交单收入","unit":"¥","base":0,"mode":"add"},"overtime_order_mult":{"label":"加班整单收入加成","base":0.2,"mode":"add","unit":"%"}},"changes":[{"key":"late_order_cash","label":"末段交单收入","before":0,"after":10,"text":"末段交单收入：¥0 → ¥10","mode":"add","unit":"¥"},{"key":"overtime_order_mult","label":"加班整单收入加成","before":0.2,"after":0.48000000000000004,"text":"加班整单收入加成：20% → 48%","mode":"add","unit":"%"}],"keystone":true}],"name":"晚班老手","stat_info":{"normal_time":{"label":"额外营业时间","unit":"秒","base":0,"mode":"add"},"overtime":{"label":"打烊后制作时间","unit":"秒","base":1,"mode":"add"},"carry_ratio":{"label":"剩余时间保留比例","unit":"%","base":0.5,"mode":"max"},"late_all_haste":{"label":"末5秒全店加速","unit":"秒","base":0,"mode":"add"},"overtime_charge":{"label":"加班开始全店充能","unit":"秒","base":0,"mode":"add"},"late_order_cash":{"label":"末段交单收入","unit":"¥","base":0,"mode":"add"}},"purchase_price":34,"ordinary_growth":[2.0,2.3,2.6,3.0,3.4,3.8,4.2,4.6,5.0],"ordinary_attribute":"营业时间贡献（秒）","primary_trigger":"正常时间与打烊","primary_reward":"时间管理","curve_status":"测试提案；与关键等级能力分开累计","original_name":"老练店员","flavor":"她没看钟。钟先看了看她。","art_brief":"沉稳中年女性、卷袖围裙、钟表排班簿与最后一杯；自带加班、管理余时。","art_path":"art/veteran-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["开张","交单","充能","加速"],"basic_topics":["orders","growth","time"]},{"id":"student","kind":"员工","base":"学生评价等级 +1；学生杯开做充能 0.7 秒。","summary":"熟悉同学的订单，做起来更顺手。","role":"熟悉同学的订单，做起来更顺手。","example":"学生买 2 杯，两杯开做时各充能 0.7 秒；其他顾客不触发。","weakness":"没有学生时，只提供普通成长的营业时间。","partners":["pearl","batch","promoter"],"upgrades":[{"id":"student_3_1","level":3,"status":"重构测试稿","name":"课间快做","text":"给学生制作的杯，开做时额外充能 0.2 秒。","spec":{"student_charge":0.2},"stat_info":{"student_charge":{"label":"学生杯开做充能","unit":"秒","base":0.7,"mode":"add"}},"changes":[{"key":"student_charge","label":"学生杯开做充能","before":0.7,"after":0.8999999999999999,"text":"学生杯开做充能：0.7秒 → 0.9秒","mode":"add","unit":"秒"}]},{"id":"student_3_2","level":3,"status":"重构测试稿","name":"熟悉口味","text":"学生评价时，饮品等级提高 1 级。","spec":{"student_quality":1},"stat_info":{"student_quality":{"label":"学生评价等级加成","unit":"级","base":1,"mode":"add"}},"changes":[{"key":"student_quality","label":"学生评价等级加成","before":1,"after":2,"text":"学生评价等级加成：1级 → 2级","mode":"add","unit":"级"}]},{"id":"student_3_3","level":3,"status":"重构测试稿","name":"同学推荐","text":"学生交单获「满意 / 完美」评价时，40% 概率招来 1 位学生；每天最多 2 位。","spec":{"student_refer":0.4,"student_refer_cap":2},"stat_info":{"student_refer":{"label":"学生带客概率","unit":"%","base":0,"mode":"max"},"student_refer_cap":{"label":"每日学生带客上限","unit":"位","base":0,"mode":"max"}},"changes":[{"key":"student_refer","label":"学生带客概率","before":0,"after":0.4,"text":"学生带客概率：0% → 40%","mode":"max","unit":"%"},{"key":"student_refer_cap","label":"每日学生带客上限","before":0,"after":2,"text":"每日学生带客上限：0位 → 2位","mode":"max","unit":"位"}]},{"id":"student_3_4","level":3,"status":"重构测试稿","name":"同桌分享","text":"学生下单时，25% 概率加买 1 杯（加购杯开做充能 0.4 秒）；每单最多加买 1 杯。","spec":{"student_addon":0.25},"stat_info":{"student_addon":{"label":"学生加购概率","unit":"%","base":0,"mode":"max"}},"changes":[{"key":"student_addon","label":"学生加购概率","before":0,"after":0.25,"text":"学生加购概率：0% → 25%","mode":"max","unit":"%"}]},{"id":"student_3_5","level":3,"status":"重构测试稿","name":"学生赏钱","text":"学生交单：若获得「完美」评价，额外 +¥3。","spec":{"student_perfect_cash":3},"stat_info":{"student_perfect_cash":{"label":"学生完美收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"student_perfect_cash","label":"学生完美收入","before":0,"after":3,"text":"学生完美收入：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"student_3_6","level":3,"status":"重构测试稿","name":"同学快摇","text":"学生交单：该饮品加速 0.6 秒。","spec":{"event_student_order_self_haste":0.6},"stat_info":{"event_student_order_self_haste":{"label":"学生交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_student_order_self_haste","label":"学生交单加速","before":0,"after":0.6,"text":"学生交单加速：0秒 → 0.6秒","mode":"add","unit":"秒"}]},{"id":"student_6_1","level":6,"status":"重构测试稿","name":"课间熟做","text":"给学生制作的杯，开做时额外充能 0.3 秒。","spec":{"student_charge":0.3},"stat_info":{"student_charge":{"label":"学生杯开做充能","unit":"秒","base":0.7,"mode":"add"}},"changes":[{"key":"student_charge","label":"学生杯开做充能","before":0.7,"after":1.0,"text":"学生杯开做充能：0.7秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"student_6_2","level":6,"status":"重构测试稿","name":"熟悉同学","text":"学生评价时，饮品等级提高 2 级。","spec":{"student_quality":2},"stat_info":{"student_quality":{"label":"学生评价等级加成","unit":"级","base":1,"mode":"add"}},"changes":[{"key":"student_quality","label":"学生评价等级加成","before":1,"after":3,"text":"学生评价等级加成：1级 → 3级","mode":"add","unit":"级"}]},{"id":"student_6_3","level":6,"status":"重构测试稿","name":"班级推荐","text":"学生交单获「满意 / 完美」评价时，60% 概率招来 1 位学生；每天最多 3 位。","spec":{"student_refer":0.6,"student_refer_cap":3},"stat_info":{"student_refer":{"label":"学生带客概率","unit":"%","base":0,"mode":"max"},"student_refer_cap":{"label":"每日学生带客上限","unit":"位","base":0,"mode":"max"}},"changes":[{"key":"student_refer","label":"学生带客概率","before":0,"after":0.6,"text":"学生带客概率：0% → 60%","mode":"max","unit":"%"},{"key":"student_refer_cap","label":"每日学生带客上限","before":0,"after":3,"text":"每日学生带客上限：0位 → 3位","mode":"max","unit":"位"}]},{"id":"student_6_4","level":6,"status":"重构测试稿","name":"同组分享","text":"学生下单时，40% 概率加买 1 杯（加购杯开做充能 0.4 秒）；每单最多加买 1 杯。","spec":{"student_addon":0.4},"stat_info":{"student_addon":{"label":"学生加购概率","unit":"%","base":0,"mode":"max"}},"changes":[{"key":"student_addon","label":"学生加购概率","before":0,"after":0.4,"text":"学生加购概率：0% → 40%","mode":"max","unit":"%"}]},{"id":"student_6_5","level":6,"status":"重构测试稿","name":"校园红利","text":"学生获得「完美」评价时，整单收入额外 +18%。","spec":{"student_perfect_mult":0.18},"stat_info":{"student_perfect_mult":{"label":"学生完美整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"student_perfect_mult","label":"学生完美整单收入加成","before":0,"after":0.18,"text":"学生完美整单收入加成：0% → 18%","mode":"add","unit":"%"}],"keystone":true},{"id":"student_6_6","level":6,"status":"重构测试稿","name":"同学畅摇","text":"学生交单：该饮品加速 1 秒。","spec":{"event_student_order_self_haste":1},"stat_info":{"event_student_order_self_haste":{"label":"学生交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_student_order_self_haste","label":"学生交单加速","before":0,"after":1,"text":"学生交单加速：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"student_9_1","level":9,"status":"重构测试稿","name":"课间畅做","text":"给学生制作的杯，开做时额外充能 0.5 秒。","spec":{"student_charge":0.5},"stat_info":{"student_charge":{"label":"学生杯开做充能","unit":"秒","base":0.7,"mode":"add"}},"changes":[{"key":"student_charge","label":"学生杯开做充能","before":0.7,"after":1.2,"text":"学生杯开做充能：0.7秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"student_9_2","level":9,"status":"重构测试稿","name":"班长推荐","text":"学生评价等级再 +3；学生获得「完美」评价时整单收入额外 +20%。","spec":{"student_quality":3,"student_perfect_mult":0.2},"stat_info":{"student_quality":{"label":"学生评价等级加成","unit":"级","base":1,"mode":"add"},"student_perfect_mult":{"label":"学生完美整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"student_quality","label":"学生评价等级加成","before":1,"after":4,"text":"学生评价等级加成：1级 → 4级","mode":"add","unit":"级"},{"key":"student_perfect_mult","label":"学生完美整单收入加成","before":0,"after":0.2,"text":"学生完美整单收入加成：0% → 20%","mode":"add","unit":"%"}],"keystone":true},{"id":"student_9_3","level":9,"status":"重构测试稿","name":"全班推荐","text":"学生交单获「满意 / 完美」评价时，80% 概率招来 1 位学生；每天最多 4 位。","spec":{"student_refer":0.8,"student_refer_cap":4},"stat_info":{"student_refer":{"label":"学生带客概率","unit":"%","base":0,"mode":"max"},"student_refer_cap":{"label":"每日学生带客上限","unit":"位","base":0,"mode":"max"}},"changes":[{"key":"student_refer","label":"学生带客概率","before":0,"after":0.8,"text":"学生带客概率：0% → 80%","mode":"max","unit":"%"},{"key":"student_refer_cap","label":"每日学生带客上限","before":0,"after":4,"text":"每日学生带客上限：0位 → 4位","mode":"max","unit":"位"}]},{"id":"student_9_4","level":9,"status":"重构测试稿","name":"同班分享","text":"学生下单时，60% 概率加买 1 杯（加购杯开做充能 0.4 秒）；每单最多加买 1 杯。","spec":{"student_addon":0.6},"stat_info":{"student_addon":{"label":"学生加购概率","unit":"%","base":0,"mode":"max"}},"changes":[{"key":"student_addon","label":"学生加购概率","before":0,"after":0.6,"text":"学生加购概率：0% → 60%","mode":"max","unit":"%"}]},{"id":"student_9_5","level":9,"status":"重构测试稿","name":"全校爆单","text":"学生完美整单收入额外 +35%。","spec":{"student_perfect_mult":0.35},"stat_info":{"student_perfect_mult":{"label":"学生完美整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"student_perfect_mult","label":"学生完美整单收入加成","before":0,"after":0.35,"text":"学生完美整单收入加成：0% → 35%","mode":"add","unit":"%"}],"keystone":true},{"id":"student_9_6","level":9,"status":"重构测试稿","name":"同学长摇","text":"学生交单：该饮品加速 1.5 秒。","spec":{"event_student_order_self_haste":1.5},"stat_info":{"event_student_order_self_haste":{"label":"学生交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_student_order_self_haste","label":"学生交单加速","before":0,"after":1.5,"text":"学生交单加速：0秒 → 1.5秒","mode":"add","unit":"秒"}]}],"name":"学生兼职","stat_info":{"student_charge":{"label":"学生每杯充能","unit":"秒","base":0.5,"mode":"add"},"student_quality":{"label":"学生评价等级","unit":"级","base":0,"mode":"add"},"student_refer":{"label":"学生带客概率","unit":"%","base":0,"mode":"max"},"student_refer_cap":{"label":"每日学生带客上限","unit":"位","base":0,"mode":"max"},"student_addon":{"label":"学生加购概率","unit":"%","base":0,"mode":"max"},"student_perfect_cash":{"label":"学生完美收入","unit":"¥","base":0,"mode":"add"},"event_student_order_self_haste":{"label":"学生交单加速","unit":"秒","base":0,"mode":"add"}},"purchase_price":30,"ordinary_growth":[2.0,2.4,2.8,3.2,3.6,4.0,4.4,4.8,5.2],"ordinary_attribute":"营业时间贡献（秒）","primary_trigger":"学生订单","primary_reward":"特定客群处理","curve_status":"测试提案；与关键等级能力分开累计","original_name":"学生兼职","flavor":"考试重点背不住，谁要去冰倒是记得。","art_brief":"成年大学生短发书包、运动外套与夹着的课本；熟悉学生客群。","art_path":"art/student-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["交单","充能","加速"],"basic_topics":["orders","growth","customers","rating","addon"]},{"id":"mixer","kind":"员工","base":"每累计出杯 3 次，全店充能 0.2 秒并加速 1.0 秒。","summary":"全店每做完 3 杯，一起加快节奏。","role":"全店每做完三杯，一起加快节奏。","example":"茉莉、珍珠、葡萄各做好 1 杯，累计 3 杯，所有制作中的饮品充能 0.2 秒并加速 1.0 秒。","weakness":"杯数少时难以触发；触发时空闲的饮品得不到加速。","partners":["shaker","batch","linkage"],"upgrades":[{"id":"mixer_3_1","level":3,"status":"重构测试稿","name":"三杯合摇","text":"每累计出杯 3 次的加速，额外延长 0.3 秒。","spec":{"rhythm_haste":0.3},"stat_info":{"rhythm_haste":{"label":"每 3 杯全店加速","unit":"秒","base":1.0,"mode":"add"}},"changes":[{"key":"rhythm_haste","label":"每 3 杯全店加速","before":1.0,"after":1.3,"text":"每 3 杯全店加速：1秒 → 1.3秒","mode":"add","unit":"秒"}]},{"id":"mixer_3_2","level":3,"status":"重构测试稿","name":"三杯快调","text":"每累计出杯 3 次，所有饮品再充能 0.1 秒。","spec":{"rhythm_charge":0.1},"stat_info":{"rhythm_charge":{"label":"每 3 杯全店充能","unit":"秒","base":0.2,"mode":"add"}},"changes":[{"key":"rhythm_charge","label":"每 3 杯全店充能","before":0.2,"after":0.30000000000000004,"text":"每 3 杯全店充能：0.2秒 → 0.3秒","mode":"add","unit":"秒"}]},{"id":"mixer_3_3","level":3,"status":"重构测试稿","name":"三杯添香","text":"每累计出杯 3 次，当杯杯价 +¥2。","spec":{"rhythm_cup_cash":2},"stat_info":{"rhythm_cup_cash":{"label":"每 3 杯当杯加价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"rhythm_cup_cash","label":"每 3 杯当杯加价","before":0,"after":2,"text":"每 3 杯当杯加价：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"mixer_3_4","level":3,"status":"重构测试稿","name":"清茶顺泡","text":"每累计出杯 3 次，所有纯茶额外充能 0.2 秒。","spec":{"rhythm_tea_charge":0.2},"stat_info":{"rhythm_tea_charge":{"label":"每 3 杯纯茶额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"rhythm_tea_charge","label":"每 3 杯纯茶额外充能","before":0,"after":0.2,"text":"每 3 杯纯茶额外充能：0秒 → 0.2秒","mode":"add","unit":"秒"}]},{"id":"mixer_3_5","level":3,"status":"重构测试稿","name":"奶茶合拍","text":"每累计出杯 3 次，所有奶茶额外加速 0.3 秒。","spec":{"rhythm_milk_haste":0.3},"stat_info":{"rhythm_milk_haste":{"label":"每 3 杯奶茶额外加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"rhythm_milk_haste","label":"每 3 杯奶茶额外加速","before":0,"after":0.3,"text":"每 3 杯奶茶额外加速：0秒 → 0.3秒","mode":"add","unit":"秒"}]},{"id":"mixer_3_6","level":3,"status":"重构测试稿","name":"果盘接力","text":"每累计出杯 3 次，所有果茶各获得 1 份备料。","spec":{"rhythm_fruit_prep":1},"stat_info":{"rhythm_fruit_prep":{"label":"每 3 杯果茶备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"rhythm_fruit_prep","label":"每 3 杯果茶备料","before":0,"after":1,"text":"每 3 杯果茶备料：0份 → 1份","mode":"add","unit":"份"}]},{"id":"mixer_6_1","level":6,"status":"重构测试稿","name":"三杯同摇","text":"每累计出杯 3 次的加速，额外延长 0.5 秒。","spec":{"rhythm_haste":0.5},"stat_info":{"rhythm_haste":{"label":"每 3 杯全店加速","unit":"秒","base":1.0,"mode":"add"}},"changes":[{"key":"rhythm_haste","label":"每 3 杯全店加速","before":1.0,"after":1.5,"text":"每 3 杯全店加速：1秒 → 1.5秒","mode":"add","unit":"秒"}]},{"id":"mixer_6_2","level":6,"status":"重构测试稿","name":"三杯精调","text":"每累计出杯 3 次，所有饮品再充能 0.2 秒。","spec":{"rhythm_charge":0.2},"stat_info":{"rhythm_charge":{"label":"每 3 杯全店充能","unit":"秒","base":0.2,"mode":"add"}},"changes":[{"key":"rhythm_charge","label":"每 3 杯全店充能","before":0.2,"after":0.4,"text":"每 3 杯全店充能：0.2秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"mixer_6_3","level":6,"status":"重构测试稿","name":"三杯赏金","text":"每累计出杯 3 次，当杯杯价 +¥8。","spec":{"rhythm_cup_cash":8},"stat_info":{"rhythm_cup_cash":{"label":"每 3 杯当杯加价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"rhythm_cup_cash","label":"每 3 杯当杯加价","before":0,"after":8,"text":"每 3 杯当杯加价：¥0 → ¥8","mode":"add","unit":"¥"}],"keystone":true},{"id":"mixer_6_4","level":6,"status":"重构测试稿","name":"清茶快泡","text":"每累计出杯 3 次，所有纯茶额外充能 0.35 秒。","spec":{"rhythm_tea_charge":0.35},"stat_info":{"rhythm_tea_charge":{"label":"每 3 杯纯茶额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"rhythm_tea_charge","label":"每 3 杯纯茶额外充能","before":0,"after":0.35,"text":"每 3 杯纯茶额外充能：0秒 → 0.35秒","mode":"add","unit":"秒"}]},{"id":"mixer_6_5","level":6,"status":"重构测试稿","name":"奶茶同拍","text":"每累计出杯 3 次，所有奶茶额外加速 0.5 秒。","spec":{"rhythm_milk_haste":0.5},"stat_info":{"rhythm_milk_haste":{"label":"每 3 杯奶茶额外加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"rhythm_milk_haste","label":"每 3 杯奶茶额外加速","before":0,"after":0.5,"text":"每 3 杯奶茶额外加速：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"mixer_6_6","level":6,"status":"重构测试稿","name":"果盘互补","text":"每累计出杯 3 次，所有果茶各获得 2 份备料。","spec":{"rhythm_fruit_prep":2},"stat_info":{"rhythm_fruit_prep":{"label":"每 3 杯果茶备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"rhythm_fruit_prep","label":"每 3 杯果茶备料","before":0,"after":2,"text":"每 3 杯果茶备料：0份 → 2份","mode":"add","unit":"份"}]},{"id":"mixer_9_1","level":9,"status":"重构测试稿","name":"全店律动","text":"每累计出杯 3 次的全店加速再 +1.0 秒；常驻：全店每笔交单整单收入 +12%。","spec":{"rhythm_haste":1.0,"all_order_mult":0.12},"stat_info":{"rhythm_haste":{"label":"每 3 杯全店加速","unit":"秒","base":1.0,"mode":"add"},"all_order_mult":{"label":"全店整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"rhythm_haste","label":"每 3 杯全店加速","before":1.0,"after":2.0,"text":"每 3 杯全店加速：1秒 → 2秒","mode":"add","unit":"秒"},{"key":"all_order_mult","label":"全店整单收入加成","before":0,"after":0.12,"text":"全店整单收入加成：0% → 12%","mode":"add","unit":"%"}],"keystone":true},{"id":"mixer_9_2","level":9,"status":"重构测试稿","name":"三杯巧调","text":"每累计出杯 3 次，所有饮品再充能 0.35 秒。","spec":{"rhythm_charge":0.35},"stat_info":{"rhythm_charge":{"label":"每 3 杯全店充能","unit":"秒","base":0.2,"mode":"add"}},"changes":[{"key":"rhythm_charge","label":"每 3 杯全店充能","before":0.2,"after":0.55,"text":"每 3 杯全店充能：0.2秒 → 0.55秒","mode":"add","unit":"秒"}]},{"id":"mixer_9_3","level":9,"status":"重构测试稿","name":"节拍风暴","text":"每累计出杯 3 次，当杯杯价 +¥14 且全店再充能 0.3 秒。","spec":{"rhythm_cup_cash":14,"rhythm_charge":0.3},"stat_info":{"rhythm_cup_cash":{"label":"每 3 杯当杯加价","unit":"¥","base":0,"mode":"add"},"rhythm_charge":{"label":"每 3 杯全店充能","unit":"秒","base":0.2,"mode":"add"}},"changes":[{"key":"rhythm_cup_cash","label":"每 3 杯当杯加价","before":0,"after":14,"text":"每 3 杯当杯加价：¥0 → ¥14","mode":"add","unit":"¥"},{"key":"rhythm_charge","label":"每 3 杯全店充能","before":0.2,"after":0.5,"text":"每 3 杯全店充能：0.2秒 → 0.5秒","mode":"add","unit":"秒"}],"keystone":true},{"id":"mixer_9_4","level":9,"status":"重构测试稿","name":"清茶飞泡","text":"每累计出杯 3 次，所有纯茶额外充能 0.5 秒。","spec":{"rhythm_tea_charge":0.5},"stat_info":{"rhythm_tea_charge":{"label":"每 3 杯纯茶额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"rhythm_tea_charge","label":"每 3 杯纯茶额外充能","before":0,"after":0.5,"text":"每 3 杯纯茶额外充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"mixer_9_5","level":9,"status":"重构测试稿","name":"奶茶齐拍","text":"每累计出杯 3 次，所有奶茶额外加速 0.8 秒。","spec":{"rhythm_milk_haste":0.8},"stat_info":{"rhythm_milk_haste":{"label":"每 3 杯奶茶额外加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"rhythm_milk_haste","label":"每 3 杯奶茶额外加速","before":0,"after":0.8,"text":"每 3 杯奶茶额外加速：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"mixer_9_6","level":9,"status":"重构测试稿","name":"果盘满备","text":"每累计出杯 3 次，所有果茶各获得 3 份备料。","spec":{"rhythm_fruit_prep":3},"stat_info":{"rhythm_fruit_prep":{"label":"每 3 杯果茶备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"rhythm_fruit_prep","label":"每 3 杯果茶备料","before":0,"after":3,"text":"每 3 杯果茶备料：0份 → 3份","mode":"add","unit":"份"}]}],"name":"调饮能手","stat_info":{"rhythm_haste":{"label":"每3杯全店加速","unit":"秒","base":0.6,"mode":"add"},"rhythm_charge":{"label":"每3杯全店充能","unit":"秒","base":0,"mode":"add"},"rhythm_cup_cash":{"label":"每3杯当杯加价","unit":"¥","base":0,"mode":"add"},"rhythm_tea_charge":{"label":"每3杯纯茶额外充能","unit":"秒","base":0,"mode":"add"},"rhythm_milk_haste":{"label":"每3杯奶茶额外加速","unit":"秒","base":0,"mode":"add"},"rhythm_fruit_prep":{"label":"每3杯果茶备料","unit":"份","base":0,"mode":"add"}},"purchase_price":36,"ordinary_growth":[1.8,2.1,2.4,2.7,3.0,3.3,3.6,3.9,4.2],"ordinary_attribute":"营业时间贡献（秒）","primary_trigger":"全店每 3 杯","primary_reward":"全店加速","curve_status":"测试提案；与关键等级能力分开累计","original_name":"调饮能手","flavor":"“一、二、三——”隔壁以为我们在练合唱。","art_brief":"卷发调饮师、量匙与节拍拨盘；用三杯计数带动全店制作节奏。","art_path":"art/mixer-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["出杯","充能","加速","备料"],"basic_topics":["orders","growth","types"]},{"id":"prep","kind":"员工","base":"开张：所有果茶 +2 份备料；常驻：满料果茶杯价 +10%。","summary":"让果茶带着备料开门。","role":"让果茶带着备料开门。","example":"上阵葡萄和柠檬时，开张各带 2 份备料；纯茶和奶茶不获得备料。","weakness":"没有果茶时，基础能力没有收益。","partners":["grape","lemon","orange"],"upgrades":[{"id":"prep_3_1","level":3,"status":"重构测试稿","name":"多备一份","text":"开张：所有果茶各额外获得 1 份备料。","spec":{"fruit_open_prep":1},"stat_info":{"fruit_open_prep":{"label":"果茶开张备料","unit":"份","base":2,"mode":"add"}},"changes":[{"key":"fruit_open_prep","label":"果茶开张备料","before":2,"after":3,"text":"果茶开张备料：2份 → 3份","mode":"add","unit":"份"}]},{"id":"prep_3_2","level":3,"status":"重构测试稿","name":"单单补果","text":"果茶交单：该果茶备料 +1 份。","spec":{"event_fruit_order_self_prep":1},"stat_info":{"event_fruit_order_self_prep":{"label":"果茶交单补料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"event_fruit_order_self_prep","label":"果茶交单补料","before":0,"after":1,"text":"果茶交单补料：0份 → 1份","mode":"add","unit":"份"}]},{"id":"prep_3_3","level":3,"status":"重构测试稿","name":"满篮助力","text":"每款果茶首次用满料做完一杯时，其他饮品充能 0.3 秒。","spec":{"first_full_other_charge":0.3},"stat_info":{"first_full_other_charge":{"label":"每果茶首个满料杯支援","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"first_full_other_charge","label":"每果茶首个满料杯支援","before":0,"after":0.3,"text":"每果茶首个满料杯支援：0秒 → 0.3秒","mode":"add","unit":"秒"}]},{"id":"prep_3_4","level":3,"status":"重构测试稿","name":"鲜果轻摇","text":"果茶交单：其他饮品加速 0.4 秒。","spec":{"event_fruit_order_other_haste":0.4},"stat_info":{"event_fruit_order_other_haste":{"label":"果茶交单支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_fruit_order_other_haste","label":"果茶交单支援加速","before":0,"after":0.4,"text":"果茶交单支援加速：0秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"prep_3_5","level":3,"status":"重构测试稿","name":"满果添甜","text":"满料果茶每杯杯价 +¥2。","spec":{"fruit_full_cup_price":2},"stat_info":{"fruit_full_cup_price":{"label":"果茶满料杯价加成","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"fruit_full_cup_price","label":"果茶满料杯价加成","before":0,"after":2,"text":"果茶满料杯价加成：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"prep_3_6","level":3,"status":"重构测试稿","name":"果篮互助","text":"出杯：其他果茶各获得 1 份备料。","spec":{"event_cup_other_fruit_prep":1},"stat_info":{"event_cup_other_fruit_prep":{"label":"出杯支援其他果茶备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"event_cup_other_fruit_prep","label":"出杯支援其他果茶备料","before":0,"after":1,"text":"出杯支援其他果茶备料：0份 → 1份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"prep_6_1","level":6,"status":"重构测试稿","name":"备果更早","text":"开张：所有果茶各额外获得 2 份备料。","spec":{"fruit_open_prep":2},"stat_info":{"fruit_open_prep":{"label":"果茶开张备料","unit":"份","base":2,"mode":"add"}},"changes":[{"key":"fruit_open_prep","label":"果茶开张备料","before":2,"after":4,"text":"果茶开张备料：2份 → 4份","mode":"add","unit":"份"}]},{"id":"prep_6_2","level":6,"status":"重构测试稿","name":"交单补篮","text":"果茶交单：该果茶备料 +2 份。","spec":{"event_fruit_order_self_prep":2},"stat_info":{"event_fruit_order_self_prep":{"label":"果茶交单补料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"event_fruit_order_self_prep","label":"果茶交单补料","before":0,"after":2,"text":"果茶交单补料：0份 → 2份","mode":"add","unit":"份"}]},{"id":"prep_6_3","level":6,"status":"重构测试稿","name":"满篮接力","text":"每款果茶首次用满料做完一杯时，其他饮品充能 0.5 秒。","spec":{"first_full_other_charge":0.5},"stat_info":{"first_full_other_charge":{"label":"每果茶首个满料杯支援","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"first_full_other_charge","label":"每果茶首个满料杯支援","before":0,"after":0.5,"text":"每果茶首个满料杯支援：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"prep_6_4","level":6,"status":"重构测试稿","name":"鲜果快摇","text":"果茶交单：其他饮品加速 0.7 秒。","spec":{"event_fruit_order_other_haste":0.7},"stat_info":{"event_fruit_order_other_haste":{"label":"果茶交单支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_fruit_order_other_haste","label":"果茶交单支援加速","before":0,"after":0.7,"text":"果茶交单支援加速：0秒 → 0.7秒","mode":"add","unit":"秒"}]},{"id":"prep_6_5","level":6,"status":"重构测试稿","name":"满果提价","text":"满料果茶的杯价额外 +12%。","spec":{"fruit_full_mult":0.12},"stat_info":{"fruit_full_mult":{"label":"满料果茶杯价加成","base":0.1,"mode":"add","unit":"%"}},"changes":[{"key":"fruit_full_mult","label":"满料果茶杯价加成","before":0.1,"after":0.22,"text":"满料果茶杯价加成：10% → 22%","mode":"add","unit":"%"}],"keystone":true},{"id":"prep_6_6","level":6,"status":"重构测试稿","name":"果篮互补","text":"出杯：其他果茶各获得 2 份备料。","spec":{"event_cup_other_fruit_prep":2},"stat_info":{"event_cup_other_fruit_prep":{"label":"出杯支援其他果茶备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"event_cup_other_fruit_prep","label":"出杯支援其他果茶备料","before":0,"after":2,"text":"出杯支援其他果茶备料：0份 → 2份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"prep_9_1","level":9,"status":"重构测试稿","name":"冷链爆仓","text":"开张所有果茶再 +3 份备料；常驻：满料果茶杯价额外 +15%。","spec":{"fruit_open_prep":3,"fruit_full_mult":0.15},"stat_info":{"fruit_open_prep":{"label":"果茶开张备料","unit":"份","base":2,"mode":"add"},"fruit_full_mult":{"label":"满料果茶杯价加成","base":0.1,"mode":"add","unit":"%"}},"changes":[{"key":"fruit_open_prep","label":"果茶开张备料","before":2,"after":5,"text":"果茶开张备料：2份 → 5份","mode":"add","unit":"份"},{"key":"fruit_full_mult","label":"满料果茶杯价加成","before":0.1,"after":0.25,"text":"满料果茶杯价加成：10% → 25%","mode":"add","unit":"%"}],"keystone":true},{"id":"prep_9_2","level":9,"status":"重构测试稿","name":"交单满篮","text":"果茶交单：该果茶备料 +3 份。","spec":{"event_fruit_order_self_prep":3},"stat_info":{"event_fruit_order_self_prep":{"label":"果茶交单补料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"event_fruit_order_self_prep","label":"果茶交单补料","before":0,"after":3,"text":"果茶交单补料：0份 → 3份","mode":"add","unit":"份"}]},{"id":"prep_9_3","level":9,"status":"重构测试稿","name":"满篮合力","text":"每款果茶首次用满料做完一杯时，其他饮品充能 0.8 秒。","spec":{"first_full_other_charge":0.8},"stat_info":{"first_full_other_charge":{"label":"每果茶首个满料杯支援","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"first_full_other_charge","label":"每果茶首个满料杯支援","before":0,"after":0.8,"text":"每果茶首个满料杯支援：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"prep_9_4","level":9,"status":"重构测试稿","name":"鲜果长摇","text":"果茶交单：其他饮品加速 1 秒。","spec":{"event_fruit_order_other_haste":1},"stat_info":{"event_fruit_order_other_haste":{"label":"果茶交单支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_fruit_order_other_haste","label":"果茶交单支援加速","before":0,"after":1,"text":"果茶交单支援加速：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"prep_9_5","level":9,"status":"重构测试稿","name":"果园盛宴","text":"满料果茶的杯价额外 +25%。","spec":{"fruit_full_mult":0.25},"stat_info":{"fruit_full_mult":{"label":"满料果茶杯价加成","base":0.1,"mode":"add","unit":"%"}},"changes":[{"key":"fruit_full_mult","label":"满料果茶杯价加成","before":0.1,"after":0.35,"text":"满料果茶杯价加成：10% → 35%","mode":"add","unit":"%"}],"keystone":true},{"id":"prep_9_6","level":9,"status":"重构测试稿","name":"果篮互通","text":"出杯：其他果茶各获得 3 份备料。","spec":{"event_cup_other_fruit_prep":3},"stat_info":{"event_cup_other_fruit_prep":{"label":"出杯支援其他果茶备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"event_cup_other_fruit_prep","label":"出杯支援其他果茶备料","before":0,"after":3,"text":"出杯支援其他果茶备料：0份 → 3份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"}],"name":"果料管家","stat_info":{"fruit_open_prep":{"label":"果茶开张备料","unit":"份","base":1,"mode":"add"},"event_fruit_order_self_prep":{"label":"果茶交单补料","unit":"份","base":0,"mode":"add"},"first_full_other_charge":{"label":"每果茶首个满料杯支援","unit":"秒","base":0,"mode":"add"},"event_fruit_order_other_haste":{"label":"果茶交单支援加速","unit":"秒","base":0,"mode":"add"},"fruit_full_cup_price":{"label":"果茶满料杯价加成","unit":"¥","base":0,"mode":"add"},"event_cup_other_fruit_prep":{"label":"出杯支援其他果茶备料","unit":"份","base":0,"mode":"add"}},"purchase_price":32,"ordinary_growth":[2.2,2.6,3.0,3.4,3.8,4.2,4.6,5.0,5.4],"ordinary_attribute":"营业时间贡献（秒）","primary_trigger":"开张与果茶制作","primary_reward":"果茶供料","curve_status":"测试提案；与关键等级能力分开累计","original_name":"备料能手","flavor":"她的果盘有编号，店长的文件夹没有。","art_brief":"壮实女性头巾、分格果篮，葡萄柠檬鲜橙三种果料；供料而非提高层数上限。","art_path":"art/prep-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["开张","出杯","交单","充能","加速","备料"],"basic_topics":["orders","growth","types"]},{"id":"enthusiast","kind":"员工","base":"交单：该饮品加速 1.2 秒，并收随等级成长小费（¥2～¥6）。","summary":"送走这一单，顺手帮下一单。","role":"送走这一单，顺手帮下一单。","example":"茉莉交单时，若还有订单排队，茉莉加速 1.2 秒；进入空闲会清除剩余加速。","weakness":"零散订单容易中断，进入空闲就清除加速。","partners":["jasmine","orange","shaker"],"upgrades":[{"id":"enthusiast_3_1","level":3,"status":"重构测试稿","name":"招呼利落","text":"交单加速额外延长 0.3 秒。","spec":{"event_order_self_haste":0.3},"stat_info":{"event_order_self_haste":{"label":"交单加速","unit":"秒","base":1.2,"mode":"add"}},"changes":[{"key":"event_order_self_haste","label":"交单加速","before":1.2,"after":1.5,"text":"交单加速：1.2秒 → 1.5秒","mode":"add","unit":"秒"}]},{"id":"enthusiast_3_2","level":3,"status":"重构测试稿","name":"顺手帮泡","text":"交单：该饮品充能 0.15 秒。","spec":{"event_order_self_charge":0.15},"stat_info":{"event_order_self_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_self_charge","label":"交单充能","before":0,"after":0.15,"text":"交单充能：0秒 → 0.15秒","mode":"add","unit":"秒"}]},{"id":"enthusiast_3_3","level":3,"status":"重构测试稿","name":"热心回礼","text":"交单：额外收 ¥1 小费。","spec":{"all_order_tip":1},"stat_info":{"all_order_tip":{"label":"每单额外小费","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"all_order_tip","label":"每单额外小费","before":0,"after":1,"text":"每单额外小费：¥0 → ¥1","mode":"add","unit":"¥"}]},{"id":"enthusiast_3_4","level":3,"status":"重构测试稿","name":"邻台递茶","text":"交单：其他饮品各加速 0.25 秒。","spec":{"event_order_other_haste":0.25},"stat_info":{"event_order_other_haste":{"label":"交单支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_other_haste","label":"交单支援加速","before":0,"after":0.25,"text":"交单支援加速：0秒 → 0.25秒","mode":"add","unit":"秒"}]},{"id":"enthusiast_3_5","level":3,"status":"重构测试稿","name":"顺手递杯","text":"交单：其他饮品各充能 0.1 秒。","spec":{"event_order_other_charge":0.1},"stat_info":{"event_order_other_charge":{"label":"交单支援充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_other_charge","label":"交单支援充能","before":0,"after":0.1,"text":"交单支援充能：0秒 → 0.1秒","mode":"add","unit":"秒"}]},{"id":"enthusiast_3_6","level":3,"status":"重构测试稿","name":"小单轻送","text":"交单：若为单杯订单，该饮品再加速 0.3 秒。","spec":{"event_single_order_self_haste":0.3},"stat_info":{"event_single_order_self_haste":{"label":"单杯交单额外加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_single_order_self_haste","label":"单杯交单额外加速","before":0,"after":0.3,"text":"单杯交单额外加速：0秒 → 0.3秒","mode":"add","unit":"秒"}]},{"id":"enthusiast_6_1","level":6,"status":"重构测试稿","name":"招呼麻利","text":"交单加速额外延长 0.5 秒。","spec":{"event_order_self_haste":0.5},"stat_info":{"event_order_self_haste":{"label":"交单加速","unit":"秒","base":1.2,"mode":"add"}},"changes":[{"key":"event_order_self_haste","label":"交单加速","before":1.2,"after":1.7,"text":"交单加速：1.2秒 → 1.7秒","mode":"add","unit":"秒"}]},{"id":"enthusiast_6_2","level":6,"status":"重构测试稿","name":"顺手快泡","text":"交单：该饮品充能 0.25 秒。","spec":{"event_order_self_charge":0.25},"stat_info":{"event_order_self_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_self_charge","label":"交单充能","before":0,"after":0.25,"text":"交单充能：0秒 → 0.25秒","mode":"add","unit":"秒"}]},{"id":"enthusiast_6_3","level":6,"status":"重构测试稿","name":"金牌服务","text":"常驻：全店每笔交单整单收入 +8%。","spec":{"all_order_mult":0.08},"stat_info":{"all_order_mult":{"label":"全店整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"all_order_mult","label":"全店整单收入加成","before":0,"after":0.08,"text":"全店整单收入加成：0% → 8%","mode":"add","unit":"%"}],"keystone":true},{"id":"enthusiast_6_4","level":6,"status":"重构测试稿","name":"邻台合摇","text":"交单：其他饮品各加速 0.45 秒。","spec":{"event_order_other_haste":0.45},"stat_info":{"event_order_other_haste":{"label":"交单支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_other_haste","label":"交单支援加速","before":0,"after":0.45,"text":"交单支援加速：0秒 → 0.45秒","mode":"add","unit":"秒"}]},{"id":"enthusiast_6_5","level":6,"status":"重构测试稿","name":"顺手接杯","text":"交单：其他饮品各充能 0.2 秒。","spec":{"event_order_other_charge":0.2},"stat_info":{"event_order_other_charge":{"label":"交单支援充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_other_charge","label":"交单支援充能","before":0,"after":0.2,"text":"交单支援充能：0秒 → 0.2秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"enthusiast_6_6","level":6,"status":"重构测试稿","name":"小单快送","text":"交单：若为单杯订单，该饮品再加速 0.5 秒。","spec":{"event_single_order_self_haste":0.5},"stat_info":{"event_single_order_self_haste":{"label":"单杯交单额外加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_single_order_self_haste","label":"单杯交单额外加速","before":0,"after":0.5,"text":"单杯交单额外加速：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"enthusiast_9_1","level":9,"status":"重构测试稿","name":"疾风待客","text":"交单加速再 +1.0 秒；常驻：全店每笔交单整单收入 +10%。","spec":{"event_order_self_haste":1.0,"all_order_mult":0.1},"stat_info":{"event_order_self_haste":{"label":"交单加速","unit":"秒","base":1.2,"mode":"add"},"all_order_mult":{"label":"全店整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"event_order_self_haste","label":"交单加速","before":1.2,"after":2.2,"text":"交单加速：1.2秒 → 2.2秒","mode":"add","unit":"秒"},{"key":"all_order_mult","label":"全店整单收入加成","before":0,"after":0.1,"text":"全店整单收入加成：0% → 10%","mode":"add","unit":"%"}],"keystone":true},{"id":"enthusiast_9_2","level":9,"status":"重构测试稿","name":"顺手飞泡","text":"交单：该饮品充能 0.4 秒。","spec":{"event_order_self_charge":0.4},"stat_info":{"event_order_self_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_self_charge","label":"交单充能","before":0,"after":0.4,"text":"交单充能：0秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"enthusiast_9_3","level":9,"status":"重构测试稿","name":"满场欢呼","text":"常驻：全店每笔交单整单收入 +18%。","spec":{"all_order_mult":0.18},"stat_info":{"all_order_mult":{"label":"全店整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"all_order_mult","label":"全店整单收入加成","before":0,"after":0.18,"text":"全店整单收入加成：0% → 18%","mode":"add","unit":"%"}],"keystone":true},{"id":"enthusiast_9_4","level":9,"status":"重构测试稿","name":"邻台齐摇","text":"交单：其他饮品各加速 0.65 秒。","spec":{"event_order_other_haste":0.65},"stat_info":{"event_order_other_haste":{"label":"交单支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_other_haste","label":"交单支援加速","before":0,"after":0.65,"text":"交单支援加速：0秒 → 0.65秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"enthusiast_9_5","level":9,"status":"重构测试稿","name":"顺手传杯","text":"交单：其他饮品各充能 0.3 秒。","spec":{"event_order_other_charge":0.3},"stat_info":{"event_order_other_charge":{"label":"交单支援充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_other_charge","label":"交单支援充能","before":0,"after":0.3,"text":"交单支援充能：0秒 → 0.3秒","mode":"add","unit":"秒"}]},{"id":"enthusiast_9_6","level":9,"status":"重构测试稿","name":"小单飞送","text":"交单：若为单杯订单，该饮品再加速 0.8 秒。","spec":{"event_single_order_self_haste":0.8},"stat_info":{"event_single_order_self_haste":{"label":"单杯交单额外加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_single_order_self_haste","label":"单杯交单额外加速","before":0,"after":0.8,"text":"单杯交单额外加速：0秒 → 0.8秒","mode":"add","unit":"秒"}]}],"name":"热情店员","stat_info":{"event_order_self_haste":{"label":"交单加速","unit":"秒","base":0.8,"mode":"add"},"event_order_self_charge":{"label":"交单充能","unit":"秒","base":0,"mode":"add"},"all_order_tip":{"label":"每单额外小费","unit":"¥","base":0,"mode":"add"},"event_order_other_haste":{"label":"交单支援加速","unit":"秒","base":0,"mode":"add"},"event_order_other_charge":{"label":"交单支援充能","unit":"秒","base":0,"mode":"add"},"event_single_order_self_haste":{"label":"单杯单额外交单加速","unit":"秒","base":0,"mode":"add"}},"purchase_price":34,"ordinary_growth":[2.0,2.4,2.8,3.2,3.6,4.0,4.4,4.8,5.2],"ordinary_attribute":"营业时间贡献（秒）","primary_trigger":"交单","primary_reward":"同线继续加速","curve_status":"测试提案；与关键等级能力分开累计","original_name":"热情店员","flavor":"“慢走！”他说完，手已经伸向下一只杯子。","art_brief":"开放迎送手势与取餐菜单；送走完成订单后，转身协助下一单。","art_path":"art/enthusiast-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["交单","充能","加速"],"basic_topics":["orders","growth"]},{"id":"service","kind":"员工","base":"交单：若获得「完美」评价，额外收整单 18% 小费（至少 +¥3）。","summary":"把顾客的好评变成小费。","role":"把顾客的好评变成小费。","example":"一单获得「完美」评价时，按整单收入收 18% 小费（至少 +¥3）；买 3 杯也是一单，只收一次。","weakness":"评价低时没有小费，不能靠多杯重复收小费。","partners":["osmanthus","cream","enthusiast"],"upgrades":[{"id":"service_3_1","level":3,"status":"重构测试稿","name":"完美招待","text":"「完美」订单的小费额外 +¥2。","spec":{"perfect_tip":2},"stat_info":{"perfect_tip":{"label":"完美额外小费","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"perfect_tip","label":"完美额外小费","before":0,"after":2,"text":"完美额外小费：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"service_3_2","level":3,"status":"重构测试稿","name":"满意也赏","text":"交单：若获得「满意」评价，额外收 ¥1 小费。","spec":{"satisfied_tip":1},"stat_info":{"satisfied_tip":{"label":"每单满意小费","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"satisfied_tip","label":"每单满意小费","before":0,"after":1,"text":"每单满意小费：¥0 → ¥1","mode":"add","unit":"¥"}]},{"id":"service_3_3","level":3,"status":"重构测试稿","name":"好评快摇","text":"交单：若获得「完美」评价，该饮品加速 0.8 秒。","spec":{"event_perfect_order_self_haste":0.8},"stat_info":{"event_perfect_order_self_haste":{"label":"完美交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_perfect_order_self_haste","label":"完美交单加速","before":0,"after":0.8,"text":"完美交单加速：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"service_3_4","level":3,"status":"重构测试稿","name":"好评快泡","text":"交单：若获得「完美」评价，该饮品充能 0.3 秒。","spec":{"event_perfect_order_self_charge":0.3},"stat_info":{"event_perfect_order_self_charge":{"label":"完美交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_perfect_order_self_charge","label":"完美交单充能","before":0,"after":0.3,"text":"完美交单充能：0秒 → 0.3秒","mode":"add","unit":"秒"}]},{"id":"service_3_5","level":3,"status":"重构测试稿","name":"第一份赞","text":"每天第一单「完美」评价，额外收 ¥3 小费。","spec":{"first_perfect_tip":3},"stat_info":{"first_perfect_tip":{"label":"首个完美订单额外小费","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"first_perfect_tip","label":"首个完美订单额外小费","before":0,"after":3,"text":"首个完美订单额外小费：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"service_3_6","level":3,"status":"重构测试稿","name":"分享服务","text":"交单：若为多杯订单且获得「完美」评价，额外收 ¥2 小费。","spec":{"perfect_multi_tip":2},"stat_info":{"perfect_multi_tip":{"label":"完美多杯订单额外小费","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"perfect_multi_tip","label":"完美多杯订单额外小费","before":0,"after":2,"text":"完美多杯订单额外小费：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"service_6_1","level":6,"status":"重构测试稿","name":"尊享小费","text":"「完美」评价的整单小费比例再 +10%。","spec":{"service_perfect_mult":0.1},"stat_info":{"service_perfect_mult":{"label":"完美整单小费比例","base":0.18,"mode":"add","unit":"%"}},"changes":[{"key":"service_perfect_mult","label":"完美整单小费比例","before":0.18,"after":0.28,"text":"完美整单小费比例：18% → 28%","mode":"add","unit":"%"}],"keystone":true},{"id":"service_6_2","level":6,"status":"重构测试稿","name":"满意有礼","text":"交单：若获得「满意」评价，额外收 ¥2 小费。","spec":{"satisfied_tip":2},"stat_info":{"satisfied_tip":{"label":"每单满意小费","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"satisfied_tip","label":"每单满意小费","before":0,"after":2,"text":"每单满意小费：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"service_6_3","level":6,"status":"重构测试稿","name":"好评畅摇","text":"交单：若获得「完美」评价，该饮品加速 1.2 秒。","spec":{"event_perfect_order_self_haste":1.2},"stat_info":{"event_perfect_order_self_haste":{"label":"完美交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_perfect_order_self_haste","label":"完美交单加速","before":0,"after":1.2,"text":"完美交单加速：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"service_6_4","level":6,"status":"重构测试稿","name":"好评熟泡","text":"交单：若获得「完美」评价，该饮品充能 0.5 秒。","spec":{"event_perfect_order_self_charge":0.5},"stat_info":{"event_perfect_order_self_charge":{"label":"完美交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_perfect_order_self_charge","label":"完美交单充能","before":0,"after":0.5,"text":"完美交单充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"service_6_5","level":6,"status":"重构测试稿","name":"第一份礼","text":"每天第一单「完美」评价，额外收 ¥5 小费。","spec":{"first_perfect_tip":5},"stat_info":{"first_perfect_tip":{"label":"首个完美订单额外小费","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"first_perfect_tip","label":"首个完美订单额外小费","before":0,"after":5,"text":"首个完美订单额外小费：¥0 → ¥5","mode":"add","unit":"¥"}]},{"id":"service_6_6","level":6,"status":"重构测试稿","name":"分享礼遇","text":"交单：若为多杯订单且获得「完美」评价，额外收 ¥3 小费。","spec":{"perfect_multi_tip":3},"stat_info":{"perfect_multi_tip":{"label":"完美多杯订单额外小费","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"perfect_multi_tip","label":"完美多杯订单额外小费","before":0,"after":3,"text":"完美多杯订单额外小费：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"service_9_1","level":9,"status":"重构测试稿","name":"顶流好评","text":"「完美」评价的整单小费比例再 +22%。","spec":{"service_perfect_mult":0.22},"stat_info":{"service_perfect_mult":{"label":"完美整单小费比例","base":0.18,"mode":"add","unit":"%"}},"changes":[{"key":"service_perfect_mult","label":"完美整单小费比例","before":0.18,"after":0.4,"text":"完美整单小费比例：18% → 40%","mode":"add","unit":"%"}],"keystone":true},{"id":"service_9_2","level":9,"status":"重构测试稿","name":"满意厚礼","text":"交单：若获得「满意」评价，额外收 ¥3 小费。","spec":{"satisfied_tip":3},"stat_info":{"satisfied_tip":{"label":"每单满意小费","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"satisfied_tip","label":"每单满意小费","before":0,"after":3,"text":"每单满意小费：¥0 → ¥3","mode":"add","unit":"¥"}]},{"id":"service_9_3","level":9,"status":"重构测试稿","name":"好评长摇","text":"交单：若获得「完美」评价，该饮品加速 2 秒。","spec":{"event_perfect_order_self_haste":2},"stat_info":{"event_perfect_order_self_haste":{"label":"完美交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_perfect_order_self_haste","label":"完美交单加速","before":0,"after":2,"text":"完美交单加速：0秒 → 2秒","mode":"add","unit":"秒"}]},{"id":"service_9_4","level":9,"status":"重构测试稿","name":"好评飞泡","text":"交单：若获得「完美」评价，该饮品充能 0.8 秒。","spec":{"event_perfect_order_self_charge":0.8},"stat_info":{"event_perfect_order_self_charge":{"label":"完美交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_perfect_order_self_charge","label":"完美交单充能","before":0,"after":0.8,"text":"完美交单充能：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"service_9_5","level":9,"status":"重构测试稿","name":"第一份厚礼","text":"每天第一单「完美」评价，额外收 ¥8 小费。","spec":{"first_perfect_tip":8},"stat_info":{"first_perfect_tip":{"label":"首个完美订单额外小费","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"first_perfect_tip","label":"首个完美订单额外小费","before":0,"after":8,"text":"首个完美订单额外小费：¥0 → ¥8","mode":"add","unit":"¥"}]},{"id":"service_9_6","level":9,"status":"重构测试稿","name":"团单盛赞","text":"多杯订单获「完美」评价额外收 ¥10 小费；「完美」整单小费比例再 +12%。","spec":{"perfect_multi_tip":10,"service_perfect_mult":0.12},"stat_info":{"perfect_multi_tip":{"label":"完美多杯订单额外小费","unit":"¥","base":0,"mode":"add"},"service_perfect_mult":{"label":"完美整单小费比例","base":0.18,"mode":"add","unit":"%"}},"changes":[{"key":"perfect_multi_tip","label":"完美多杯订单额外小费","before":0,"after":10,"text":"完美多杯订单额外小费：¥0 → ¥10","mode":"add","unit":"¥"},{"key":"service_perfect_mult","label":"完美整单小费比例","before":0.18,"after":0.3,"text":"完美整单小费比例：18% → 30%","mode":"add","unit":"%"}],"keystone":true}],"name":"贴心招待","stat_info":{"perfect_tip":{"label":"每单完美小费","unit":"¥","base":2,"mode":"add"},"satisfied_tip":{"label":"每单满意小费","unit":"¥","base":0,"mode":"add"},"event_perfect_order_self_haste":{"label":"完美交单加速","unit":"秒","base":0,"mode":"add"},"event_perfect_order_self_charge":{"label":"完美交单充能","unit":"秒","base":0,"mode":"add"},"first_perfect_tip":{"label":"首个完美订单额外小费","unit":"¥","base":0,"mode":"add"},"perfect_multi_tip":{"label":"完美多杯单额外小费","unit":"¥","base":0,"mode":"add"}},"purchase_price":36,"ordinary_growth":[2.0,2.4,2.8,3.2,3.6,4.0,4.4,4.8,5.2],"ordinary_attribute":"营业时间贡献（秒）","primary_trigger":"高评价结算","primary_reward":"服务小费","curve_status":"测试提案；与关键等级能力分开累计","original_name":"服务达人","flavor":"小费盘一响，她的标准微笑就多了半颗牙。","art_brief":"短发女性、整洁领结、双手稳托茶盘与小费碟；把好评变服务价值。","art_path":"art/service-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["交单","充能","加速"],"basic_topics":["orders","growth","customers","rating"]},{"id":"promoter","kind":"员工","base":"开张多招来 2～5 位顾客（随等级每 3 级 +1）。","summary":"有产能接客时，多招来生意。","role":"有产能接客时，多带来生意。","example":"Lv.1 开张多招来 2 位顾客，Lv.9 可多招来 5 位；仍需菜单合适、做得完才有收入。","weakness":"客多不保证卖得多；菜单和产能不足时会浪费客流。","partners":["jasmine","orange","starter"],"upgrades":[{"id":"promoter_3_1","level":3,"status":"重构测试稿","name":"门口招手","text":"开张：再多招来 1 位顾客。","spec":{"open_guests":1},"stat_info":{"open_guests":{"label":"开张额外招客","unit":"位","base":0,"mode":"add"}},"changes":[{"key":"open_guests","label":"开张额外招客","before":0,"after":1,"text":"开张额外招客：0位 → 1位","mode":"add","unit":"位"}]},{"id":"promoter_3_2","level":3,"status":"重构测试稿","name":"口碑招客","text":"交单：若为「完美」评价，40% 概率招来 1 位顾客；每天最多 2 位。","spec":{"guest_refer":0.4,"guest_refer_cap":2},"stat_info":{"guest_refer":{"label":"完美带客概率","unit":"%","base":0,"mode":"max"},"guest_refer_cap":{"label":"每日完美带客上限","unit":"位","base":0,"mode":"max"}},"changes":[{"key":"guest_refer","label":"完美带客概率","before":0,"after":0.4,"text":"完美带客概率：0% → 40%","mode":"max","unit":"%"},{"key":"guest_refer_cap","label":"每日完美带客上限","before":0,"after":2,"text":"每日完美带客上限：0位 → 2位","mode":"max","unit":"位"}]},{"id":"promoter_3_3","level":3,"status":"重构测试稿","name":"四单一客","text":"每交 4 单，招来 1 位顾客；每天最多 1 位。","spec":{"completed_guest_step":4,"completed_guest_cap":1},"stat_info":{"completed_guest_step":{"label":"交单带客间隔","unit":"单","base":999,"mode":"min"},"completed_guest_cap":{"label":"每日交单带客上限","unit":"位","base":0,"mode":"max"}},"changes":[{"key":"completed_guest_step","label":"交单带客间隔","before":999,"after":4,"text":"交单带客间隔：未获得 → 4单","mode":"min","unit":"单"},{"key":"completed_guest_cap","label":"每日交单带客上限","before":0,"after":1,"text":"每日交单带客上限：0位 → 1位","mode":"max","unit":"位"}]},{"id":"promoter_3_4","level":3,"status":"重构测试稿","name":"新客茶礼","text":"红人招来的顾客交单时，额外 +¥2。","spec":{"guest_order_cash":2},"stat_info":{"guest_order_cash":{"label":"红人顾客收入","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"guest_order_cash","label":"红人顾客收入","before":0,"after":2,"text":"红人顾客收入：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"promoter_3_5","level":3,"status":"重构测试稿","name":"新客快泡","text":"红人招来的顾客，第一杯开做时充能 0.4 秒。","spec":{"guest_first_charge":0.4},"stat_info":{"guest_first_charge":{"label":"红人顾客首杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"guest_first_charge","label":"红人顾客首杯充能","before":0,"after":0.4,"text":"红人顾客首杯充能：0秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"promoter_3_6","level":3,"status":"重构测试稿","name":"新客慢选","text":"红人招来的顾客，饮品等级要求降低 1 级。","spec":{"guest_grade_reduce":1},"stat_info":{"guest_grade_reduce":{"label":"红人顾客等级要求降低","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"guest_grade_reduce","label":"红人顾客等级要求降低","before":0,"after":1,"text":"红人顾客等级要求降低：0级 → 1级","mode":"add","unit":"级"}]},{"id":"promoter_6_1","level":6,"status":"重构测试稿","name":"门口热闹","text":"开张：再多招来 2 位顾客。","spec":{"open_guests":2},"stat_info":{"open_guests":{"label":"开张额外招客","unit":"位","base":0,"mode":"add"}},"changes":[{"key":"open_guests","label":"开张额外招客","before":0,"after":2,"text":"开张额外招客：0位 → 2位","mode":"add","unit":"位"}]},{"id":"promoter_6_2","level":6,"status":"重构测试稿","name":"口碑传客","text":"交单：若为「完美」评价，60% 概率招来 1 位顾客；每天最多 3 位。","spec":{"guest_refer":0.6,"guest_refer_cap":3},"stat_info":{"guest_refer":{"label":"完美带客概率","unit":"%","base":0,"mode":"max"},"guest_refer_cap":{"label":"每日完美带客上限","unit":"位","base":0,"mode":"max"}},"changes":[{"key":"guest_refer","label":"完美带客概率","before":0,"after":0.6,"text":"完美带客概率：0% → 60%","mode":"max","unit":"%"},{"key":"guest_refer_cap","label":"每日完美带客上限","before":0,"after":3,"text":"每日完美带客上限：0位 → 3位","mode":"max","unit":"位"}]},{"id":"promoter_6_3","level":6,"status":"重构测试稿","name":"四单两客","text":"每交 4 单，招来 1 位顾客；每天最多 2 位。","spec":{"completed_guest_step":4,"completed_guest_cap":2},"stat_info":{"completed_guest_step":{"label":"交单带客间隔","unit":"单","base":999,"mode":"min"},"completed_guest_cap":{"label":"每日交单带客上限","unit":"位","base":0,"mode":"max"}},"changes":[{"key":"completed_guest_step","label":"交单带客间隔","before":999,"after":4,"text":"交单带客间隔：未获得 → 4单","mode":"min","unit":"单"},{"key":"completed_guest_cap","label":"每日交单带客上限","before":0,"after":2,"text":"每日交单带客上限：0位 → 2位","mode":"max","unit":"位"}]},{"id":"promoter_6_4","level":6,"status":"重构测试稿","name":"熟客溢价","text":"红人招来的顾客交单时，整单收入 +16%。","spec":{"guest_order_mult":0.16},"stat_info":{"guest_order_mult":{"label":"招来新客整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"guest_order_mult","label":"招来新客整单收入加成","before":0,"after":0.16,"text":"招来新客整单收入加成：0% → 16%","mode":"add","unit":"%"}],"keystone":true},{"id":"promoter_6_5","level":6,"status":"重构测试稿","name":"新客熟泡","text":"红人招来的顾客，第一杯开做时充能 0.7 秒。","spec":{"guest_first_charge":0.7},"stat_info":{"guest_first_charge":{"label":"红人顾客首杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"guest_first_charge","label":"红人顾客首杯充能","before":0,"after":0.7,"text":"红人顾客首杯充能：0秒 → 0.7秒","mode":"add","unit":"秒"}]},{"id":"promoter_6_6","level":6,"status":"重构测试稿","name":"新客好选","text":"红人招来的顾客，饮品等级要求降低 2 级。","spec":{"guest_grade_reduce":2},"stat_info":{"guest_grade_reduce":{"label":"红人顾客等级要求降低","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"guest_grade_reduce","label":"红人顾客等级要求降低","before":0,"after":2,"text":"红人顾客等级要求降低：0级 → 2级","mode":"add","unit":"级"}]},{"id":"promoter_9_1","level":9,"status":"重构测试稿","name":"全街排爆","text":"开张再多招来 4 位顾客；常驻：红人招来的顾客交单时整单收入 +18%。","spec":{"open_guests":4,"guest_order_mult":0.18},"stat_info":{"open_guests":{"label":"开张额外招客","unit":"位","base":0,"mode":"add"},"guest_order_mult":{"label":"招来新客整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"open_guests","label":"开张额外招客","before":0,"after":4,"text":"开张额外招客：0位 → 4位","mode":"add","unit":"位"},{"key":"guest_order_mult","label":"招来新客整单收入加成","before":0,"after":0.18,"text":"招来新客整单收入加成：0% → 18%","mode":"add","unit":"%"}],"keystone":true},{"id":"promoter_9_2","level":9,"status":"重构测试稿","name":"口碑满街","text":"交单：若为「完美」评价，80% 概率招来 1 位顾客；每天最多 4 位。","spec":{"guest_refer":0.8,"guest_refer_cap":4},"stat_info":{"guest_refer":{"label":"完美带客概率","unit":"%","base":0,"mode":"max"},"guest_refer_cap":{"label":"每日完美带客上限","unit":"位","base":0,"mode":"max"}},"changes":[{"key":"guest_refer","label":"完美带客概率","before":0,"after":0.8,"text":"完美带客概率：0% → 80%","mode":"max","unit":"%"},{"key":"guest_refer_cap","label":"每日完美带客上限","before":0,"after":4,"text":"每日完美带客上限：0位 → 4位","mode":"max","unit":"位"}]},{"id":"promoter_9_3","level":9,"status":"重构测试稿","name":"四单三客","text":"每交 4 单，招来 1 位顾客；每天最多 3 位。","spec":{"completed_guest_step":4,"completed_guest_cap":3},"stat_info":{"completed_guest_step":{"label":"交单带客间隔","unit":"单","base":999,"mode":"min"},"completed_guest_cap":{"label":"每日交单带客上限","unit":"位","base":0,"mode":"max"}},"changes":[{"key":"completed_guest_step","label":"交单带客间隔","before":999,"after":4,"text":"交单带客间隔：未获得 → 4单","mode":"min","unit":"单"},{"key":"completed_guest_cap","label":"每日交单带客上限","before":0,"after":3,"text":"每日交单带客上限：0位 → 3位","mode":"max","unit":"位"}]},{"id":"promoter_9_4","level":9,"status":"重构测试稿","name":"顶流网红","text":"红人招来的顾客交单时，整单收入 +35%。","spec":{"guest_order_mult":0.35},"stat_info":{"guest_order_mult":{"label":"招来新客整单收入加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"guest_order_mult","label":"招来新客整单收入加成","before":0,"after":0.35,"text":"招来新客整单收入加成：0% → 35%","mode":"add","unit":"%"}],"keystone":true},{"id":"promoter_9_5","level":9,"status":"重构测试稿","name":"新客飞泡","text":"红人招来的顾客，第一杯开做时充能 1 秒。","spec":{"guest_first_charge":1},"stat_info":{"guest_first_charge":{"label":"红人顾客首杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"guest_first_charge","label":"红人顾客首杯充能","before":0,"after":1,"text":"红人顾客首杯充能：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"promoter_9_6","level":9,"status":"重构测试稿","name":"新客乐选","text":"红人招来的顾客，饮品等级要求降低 3 级。","spec":{"guest_grade_reduce":3},"stat_info":{"guest_grade_reduce":{"label":"红人顾客等级要求降低","unit":"级","base":0,"mode":"add"}},"changes":[{"key":"guest_grade_reduce","label":"红人顾客等级要求降低","before":0,"after":3,"text":"红人顾客等级要求降低：0级 → 3级","mode":"add","unit":"级"}]}],"name":"门口红人","stat_info":{"open_guests":{"label":"开张新增顾客","unit":"位","base":1,"mode":"add"},"guest_refer":{"label":"完美带客概率","unit":"%","base":0,"mode":"max"},"guest_refer_cap":{"label":"每日完美带客上限","unit":"位","base":0,"mode":"max"},"completed_guest_step":{"label":"交单带客间隔","unit":"单","base":999,"mode":"min"},"completed_guest_cap":{"label":"每日交单带客上限","unit":"位","base":0,"mode":"max"},"guest_order_cash":{"label":"红人顾客收入","unit":"¥","base":0,"mode":"add"},"guest_first_charge":{"label":"红人顾客首杯充能","unit":"秒","base":0,"mode":"add"},"guest_grade_reduce":{"label":"红人顾客等级要求降低","unit":"级","base":0,"mode":"add"}},"purchase_price":32,"ordinary_growth":[1.8,2.3,2.8,3.3,3.8,4.3,4.8,5.3,5.8],"ordinary_attribute":"营业时间贡献（秒）","primary_trigger":"新增潜在顾客","primary_reward":"扩张客流","curve_status":"测试提案；与关键等级能力分开累计","original_name":"引流达人","flavor":"上一份工作是叫醒室友，业绩很差。","art_brief":"瘦高招客人、棒球帽、小喇叭与招手动作；吸引新客，不保证产能。","art_path":"art/promoter-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["开张","交单","充能"],"basic_topics":["orders","growth","customers","rating"]},{"id":"sales","kind":"员工","base":"顾客下单 25% 概率加买 1 杯（加购杯开做充能 0.8 秒且杯价 +20%）。","summary":"让下单的顾客再多买 1 杯。","role":"让下单的顾客再多买一杯。","example":"原本 1 杯的单加购成功会变成 2 杯，加购杯自带 0.8 秒充能并享杯价 +20%。","weakness":"加杯仍会占制作时间；每人最多加买 1 杯，一单最多 4 杯。","partners":["pearl","brown","batch"],"upgrades":[{"id":"sales_3_1","level":3,"status":"重构测试稿","name":"多说一句","text":"加买 1 杯的概率 +15%。","spec":{"addon_chance":0.15},"stat_info":{"addon_chance":{"label":"加购概率","unit":"%","base":0.25,"mode":"add"}},"changes":[{"key":"addon_chance","label":"加购概率","before":0.25,"after":0.4,"text":"加购概率：25% → 40%","mode":"add","unit":"%"}]},{"id":"sales_3_2","level":3,"status":"重构测试稿","name":"一杯说动","text":"单杯订单时，加买概率再 +10%。","spec":{"single_addon_chance":0.1},"stat_info":{"single_addon_chance":{"label":"原单杯加购额外概率","unit":"%","base":0,"mode":"add"}},"changes":[{"key":"single_addon_chance","label":"原单杯加购额外概率","before":0,"after":0.1,"text":"原单杯加购额外概率：0% → 10%","mode":"add","unit":"%"}]},{"id":"sales_3_3","level":3,"status":"重构测试稿","name":"加杯添料","text":"加杯高手促成的加购杯，杯价 +¥2。","spec":{"addon_price":2},"stat_info":{"addon_price":{"label":"加购杯加价","unit":"¥","base":0,"mode":"add"}},"changes":[{"key":"addon_price","label":"加购杯加价","before":0,"after":2,"text":"加购杯加价：¥0 → ¥2","mode":"add","unit":"¥"}]},{"id":"sales_3_4","level":3,"status":"重构测试稿","name":"加杯快做","text":"加杯高手促成的加购杯，开做时额外充能 0.5 秒。","spec":{"addon_charge":0.5},"stat_info":{"addon_charge":{"label":"加购杯开做充能","unit":"秒","base":0.8,"mode":"add"}},"changes":[{"key":"addon_charge","label":"加购杯开做充能","before":0.8,"after":1.3,"text":"加购杯开做充能：0.8秒 → 1.3秒","mode":"add","unit":"秒"}]},{"id":"sales_3_5","level":3,"status":"重构测试稿","name":"四单加杯","text":"每交 4 单，下次下单必定加买 1 杯。","spec":{"sales_guarantee_step":4},"stat_info":{"sales_guarantee_step":{"label":"保底加购交单间隔","unit":"单","base":999,"mode":"min"}},"changes":[{"key":"sales_guarantee_step","label":"保底加购交单间隔","before":999,"after":4,"text":"保底加购交单间隔：未获得 → 4单","mode":"min","unit":"单"}]},{"id":"sales_3_6","level":3,"status":"重构测试稿","name":"加杯续摇","text":"交单：若由加杯高手促成加买，该饮品加速 0.6 秒。","spec":{"event_addon_order_self_haste":0.6},"stat_info":{"event_addon_order_self_haste":{"label":"加购交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_addon_order_self_haste","label":"加购交单加速","before":0,"after":0.6,"text":"加购交单加速：0秒 → 0.6秒","mode":"add","unit":"秒"}]},{"id":"sales_6_1","level":6,"status":"重构测试稿","name":"巧说一句","text":"加买 1 杯的概率 +20%。","spec":{"addon_chance":0.2},"stat_info":{"addon_chance":{"label":"加购概率","unit":"%","base":0.25,"mode":"add"}},"changes":[{"key":"addon_chance","label":"加购概率","before":0.25,"after":0.45,"text":"加购概率：25% → 45%","mode":"add","unit":"%"}]},{"id":"sales_6_2","level":6,"status":"重构测试稿","name":"一杯劝动","text":"单杯订单时，加买概率再 +15%。","spec":{"single_addon_chance":0.15},"stat_info":{"single_addon_chance":{"label":"原单杯加购额外概率","unit":"%","base":0,"mode":"add"}},"changes":[{"key":"single_addon_chance","label":"原单杯加购额外概率","before":0,"after":0.15,"text":"原单杯加购额外概率：0% → 15%","mode":"add","unit":"%"}]},{"id":"sales_6_3","level":6,"status":"重构测试稿","name":"超值加购","text":"加杯高手促成的加购杯，杯价再 +20%。","spec":{"sales_bonus_mult":0.2},"stat_info":{"sales_bonus_mult":{"label":"加购杯杯价加成","base":0.2,"mode":"add","unit":"%"}},"changes":[{"key":"sales_bonus_mult","label":"加购杯杯价加成","before":0.2,"after":0.4,"text":"加购杯杯价加成：20% → 40%","mode":"add","unit":"%"}],"keystone":true},{"id":"sales_6_4","level":6,"status":"重构测试稿","name":"加杯熟做","text":"加杯高手促成的加购杯，开做时额外充能 0.8 秒。","spec":{"addon_charge":0.8},"stat_info":{"addon_charge":{"label":"加购杯开做充能","unit":"秒","base":0.8,"mode":"add"}},"changes":[{"key":"addon_charge","label":"加购杯开做充能","before":0.8,"after":1.6,"text":"加购杯开做充能：0.8秒 → 1.6秒","mode":"add","unit":"秒"}]},{"id":"sales_6_5","level":6,"status":"重构测试稿","name":"三单加杯","text":"每交 3 单，下次下单必定加买 1 杯。","spec":{"sales_guarantee_step":3},"stat_info":{"sales_guarantee_step":{"label":"保底加购交单间隔","unit":"单","base":999,"mode":"min"}},"changes":[{"key":"sales_guarantee_step","label":"保底加购交单间隔","before":999,"after":3,"text":"保底加购交单间隔：未获得 → 3单","mode":"min","unit":"单"}]},{"id":"sales_6_6","level":6,"status":"重构测试稿","name":"加杯快摇","text":"交单：若由加杯高手促成加买，该饮品加速 1 秒。","spec":{"event_addon_order_self_haste":1},"stat_info":{"event_addon_order_self_haste":{"label":"加购交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_addon_order_self_haste","label":"加购交单加速","before":0,"after":1,"text":"加购交单加速：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"sales_9_1","level":9,"status":"重构测试稿","name":"说到心里","text":"加买 1 杯的概率 +25%。","spec":{"addon_chance":0.25},"stat_info":{"addon_chance":{"label":"加购概率","unit":"%","base":0.25,"mode":"add"}},"changes":[{"key":"addon_chance","label":"加购概率","before":0.25,"after":0.5,"text":"加购概率：25% → 50%","mode":"add","unit":"%"}]},{"id":"sales_9_2","level":9,"status":"重构测试稿","name":"一杯打动","text":"单杯订单时，加买概率再 +20%。","spec":{"single_addon_chance":0.2},"stat_info":{"single_addon_chance":{"label":"原单杯加购额外概率","unit":"%","base":0,"mode":"add"}},"changes":[{"key":"single_addon_chance","label":"原单杯加购额外概率","before":0,"after":0.2,"text":"原单杯加购额外概率：0% → 20%","mode":"add","unit":"%"}]},{"id":"sales_9_3","level":9,"status":"重构测试稿","name":"王牌推销","text":"加杯高手促成的加购杯，杯价再 +45%。","spec":{"sales_bonus_mult":0.45},"stat_info":{"sales_bonus_mult":{"label":"加购杯杯价加成","base":0.2,"mode":"add","unit":"%"}},"changes":[{"key":"sales_bonus_mult","label":"加购杯杯价加成","before":0.2,"after":0.65,"text":"加购杯杯价加成：20% → 65%","mode":"add","unit":"%"}],"keystone":true},{"id":"sales_9_4","level":9,"status":"重构测试稿","name":"加杯畅做","text":"加杯高手促成的加购杯，开做时额外充能 1.2 秒。","spec":{"addon_charge":1.2},"stat_info":{"addon_charge":{"label":"加购杯开做充能","unit":"秒","base":0.8,"mode":"add"}},"changes":[{"key":"addon_charge","label":"加购杯开做充能","before":0.8,"after":2.0,"text":"加购杯开做充能：0.8秒 → 2秒","mode":"add","unit":"秒"}]},{"id":"sales_9_5","level":9,"status":"重构测试稿","name":"必成推销","text":"每交 2 单下次必加买 1 杯；加购杯杯价再 +25%。","spec":{"sales_guarantee_step":2,"sales_bonus_mult":0.25},"stat_info":{"sales_guarantee_step":{"label":"保底加购交单间隔","unit":"单","base":999,"mode":"min"},"sales_bonus_mult":{"label":"加购杯杯价加成","base":0.2,"mode":"add","unit":"%"}},"changes":[{"key":"sales_guarantee_step","label":"保底加购交单间隔","before":999,"after":2,"text":"保底加购交单间隔：未获得 → 2单","mode":"min","unit":"单"},{"key":"sales_bonus_mult","label":"加购杯杯价加成","before":0.2,"after":0.45,"text":"加购杯杯价加成：20% → 45%","mode":"add","unit":"%"}],"keystone":true},{"id":"sales_9_6","level":9,"status":"重构测试稿","name":"加杯长摇","text":"交单：若由加杯高手促成加买，该饮品加速 1.5 秒。","spec":{"event_addon_order_self_haste":1.5},"stat_info":{"event_addon_order_self_haste":{"label":"加购交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_addon_order_self_haste","label":"加购交单加速","before":0,"after":1.5,"text":"加购交单加速：0秒 → 1.5秒","mode":"add","unit":"秒"}]}],"name":"加杯高手","stat_info":{"addon_chance":{"label":"加购概率","unit":"%","base":0.2,"mode":"add"},"single_addon_chance":{"label":"原单杯加购额外概率","unit":"%","base":0,"mode":"add"},"addon_price":{"label":"加购杯加价","unit":"¥","base":0,"mode":"add"},"addon_charge":{"label":"加购杯开做充能","unit":"秒","base":0.75,"mode":"add"},"sales_guarantee_step":{"label":"保底加购交单间隔","unit":"单","base":999,"mode":"min"},"event_addon_order_self_haste":{"label":"加购交单加速","unit":"秒","base":0,"mode":"add"}},"purchase_price":34,"ordinary_growth":[2.0,2.4,2.8,3.2,3.6,4.0,4.4,4.8,5.2],"ordinary_attribute":"营业时间贡献（秒）","primary_trigger":"已成功下单","primary_reward":"额外加购杯","curve_status":"测试提案；与关键等级能力分开累计","original_name":"销售达人","flavor":"他只问了一句：“你确定朋友不渴？”","art_brief":"圆脸销售拿单杯托，另一手加上一杯；只增加真实订单杯数。","art_path":"art/sales-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["交单","充能","加速"],"basic_topics":["orders","growth","addon"]},{"id":"shaker","kind":"设备","base":"出杯该饮品加速 0.65 秒；加速中连续出杯叠加「热机」：每层杯价 +¥1（上限 5 层，空闲清零）。","summary":"出杯不断加速，热机叠加杯价加成。","role":"出杯不断加速，热机叠加杯价加成。","example":"加速状态下每连续出杯 1 次叠 1 层「热机」，基础最高 5 层（+¥5）；进入空闲或非加速出杯则清零。","weakness":"只有零散订单时，很难把加速用完。","partners":["jasmine","pearl","sales"],"upgrades":[{"id":"shaker_3_1","level":3,"status":"重构测试稿","name":"摇得更顺","text":"出杯加速额外延长 0.4 秒。","spec":{"cup_haste":0.4},"stat_info":{"cup_haste":{"label":"出杯加速","unit":"秒","base":0.65,"mode":"add"}},"changes":[{"key":"cup_haste","label":"出杯加速","before":0.65,"after":1.05,"text":"出杯加速：0.65秒 → 1.05秒","mode":"add","unit":"秒"}]},{"id":"shaker_3_2","level":3,"status":"重构测试稿","name":"顺手补摇","text":"出杯：该饮品充能 0.2 秒。","spec":{"event_cup_self_charge":0.2},"stat_info":{"event_cup_self_charge":{"label":"每次出杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_cup_self_charge","label":"每次出杯充能","before":0,"after":0.2,"text":"每次出杯充能：0秒 → 0.2秒","mode":"add","unit":"秒"}]},{"id":"shaker_3_3","level":3,"status":"重构测试稿","name":"交单续摇","text":"交单：该饮品加速 1 秒。","spec":{"event_order_self_haste":1},"stat_info":{"event_order_self_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_self_haste","label":"交单加速","before":0,"after":1,"text":"交单加速：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"shaker_3_4","level":3,"status":"重构测试稿","name":"热杯轻摇","text":"加速中出杯，再加速 0.3 秒。","spec":{"hasted_cup_haste":0.3},"stat_info":{"hasted_cup_haste":{"label":"加速中出杯额外加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"hasted_cup_haste","label":"加速中出杯额外加速","before":0,"after":0.3,"text":"加速中出杯额外加速：0秒 → 0.3秒","mode":"add","unit":"秒"}]},{"id":"shaker_3_5","level":3,"status":"重构测试稿","name":"接客补摇","text":"新单排进忙着的饮品时，该饮品充能 0.2 秒。","spec":{"arrival_charge":0.2},"stat_info":{"arrival_charge":{"label":"忙线新单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"arrival_charge","label":"忙线新单充能","before":0,"after":0.2,"text":"忙线新单充能：0秒 → 0.2秒","mode":"add","unit":"秒"}]},{"id":"shaker_3_6","level":3,"status":"重构测试稿","name":"开单轻摇","text":"每单第一杯开做时，该饮品加速 0.4 秒。","spec":{"event_start_order_self_haste":0.4},"stat_info":{"event_start_order_self_haste":{"label":"每单首杯加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_start_order_self_haste","label":"每单首杯加速","before":0,"after":0.4,"text":"每单首杯加速：0秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"shaker_6_1","level":6,"status":"重构测试稿","name":"超频热机","text":"「热机」层数上限 +2 层。","spec":{"shaker_cap_add":2},"stat_info":{"shaker_cap_add":{"label":"热机层数上限","base":5,"mode":"add","unit":"层"}},"changes":[{"key":"shaker_cap_add","label":"热机层数上限","before":5,"after":7,"text":"热机层数上限：5层 → 7层","mode":"add","unit":"层"}],"keystone":true},{"id":"shaker_6_2","level":6,"status":"重构测试稿","name":"熟手补摇","text":"出杯：该饮品充能 0.35 秒。","spec":{"event_cup_self_charge":0.35},"stat_info":{"event_cup_self_charge":{"label":"每次出杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_cup_self_charge","label":"每次出杯充能","before":0,"after":0.35,"text":"每次出杯充能：0秒 → 0.35秒","mode":"add","unit":"秒"}]},{"id":"shaker_6_3","level":6,"status":"重构测试稿","name":"交单快摇","text":"交单：该饮品加速 1.5 秒。","spec":{"event_order_self_haste":1.5},"stat_info":{"event_order_self_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_self_haste","label":"交单加速","before":0,"after":1.5,"text":"交单加速：0秒 → 1.5秒","mode":"add","unit":"秒"}]},{"id":"shaker_6_4","level":6,"status":"重构测试稿","name":"热杯快摇","text":"加速中出杯，再加速 0.5 秒。","spec":{"hasted_cup_haste":0.5},"stat_info":{"hasted_cup_haste":{"label":"加速中出杯额外加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"hasted_cup_haste","label":"加速中出杯额外加速","before":0,"after":0.5,"text":"加速中出杯额外加速：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"shaker_6_5","level":6,"status":"重构测试稿","name":"接客快摇","text":"新单排进忙着的饮品时，该饮品充能 0.35 秒。","spec":{"arrival_charge":0.35},"stat_info":{"arrival_charge":{"label":"忙线新单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"arrival_charge","label":"忙线新单充能","before":0,"after":0.35,"text":"忙线新单充能：0秒 → 0.35秒","mode":"add","unit":"秒"}]},{"id":"shaker_6_6","level":6,"status":"重构测试稿","name":"开单快摇","text":"每单第一杯开做时，该饮品加速 0.7 秒。","spec":{"event_start_order_self_haste":0.7},"stat_info":{"event_start_order_self_haste":{"label":"每单首杯加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_start_order_self_haste","label":"每单首杯加速","before":0,"after":0.7,"text":"每单首杯加速：0秒 → 0.7秒","mode":"add","unit":"秒"}]},{"id":"shaker_9_1","level":9,"status":"重构测试稿","name":"无限狂摇","text":"「热机」层数上限 +3 层；加速中出杯，本杯杯价额外 +8%。","spec":{"shaker_cap_add":3,"shaker_hasted_mult":0.08},"stat_info":{"shaker_cap_add":{"label":"热机层数上限","base":5,"mode":"add","unit":"层"},"shaker_hasted_mult":{"label":"加速出杯杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"shaker_cap_add","label":"热机层数上限","before":5,"after":8,"text":"热机层数上限：5层 → 8层","mode":"add","unit":"层"},{"key":"shaker_hasted_mult","label":"加速出杯杯价加成","before":0,"after":0.08,"text":"加速出杯杯价加成：0% → 8%","mode":"add","unit":"%"}],"keystone":true},{"id":"shaker_9_2","level":9,"status":"重构测试稿","name":"巧手补摇","text":"出杯：该饮品充能 0.5 秒。","spec":{"event_cup_self_charge":0.5},"stat_info":{"event_cup_self_charge":{"label":"每次出杯充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_cup_self_charge","label":"每次出杯充能","before":0,"after":0.5,"text":"每次出杯充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"shaker_9_3","level":9,"status":"重构测试稿","name":"交单长摇","text":"交单：该饮品加速 2 秒。","spec":{"event_order_self_haste":2},"stat_info":{"event_order_self_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_order_self_haste","label":"交单加速","before":0,"after":2,"text":"交单加速：0秒 → 2秒","mode":"add","unit":"秒"}]},{"id":"shaker_9_4","level":9,"status":"重构测试稿","name":"热杯狂飙","text":"加速中出杯，本杯杯价额外 +22%。","spec":{"shaker_hasted_mult":0.22},"stat_info":{"shaker_hasted_mult":{"label":"加速出杯杯价加成","base":0,"mode":"add","unit":"%"}},"changes":[{"key":"shaker_hasted_mult","label":"加速出杯杯价加成","before":0,"after":0.22,"text":"加速出杯杯价加成：0% → 22%","mode":"add","unit":"%"}],"keystone":true},{"id":"shaker_9_5","level":9,"status":"重构测试稿","name":"接客畅摇","text":"新单排进忙着的饮品时，该饮品充能 0.5 秒。","spec":{"arrival_charge":0.5},"stat_info":{"arrival_charge":{"label":"忙线新单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"arrival_charge","label":"忙线新单充能","before":0,"after":0.5,"text":"忙线新单充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"shaker_9_6","level":9,"status":"重构测试稿","name":"开单长摇","text":"每单第一杯开做时，该饮品加速 1 秒。","spec":{"event_start_order_self_haste":1},"stat_info":{"event_start_order_self_haste":{"label":"每单首杯加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_start_order_self_haste","label":"每单首杯加速","before":0,"after":1,"text":"每单首杯加速：0秒 → 1秒","mode":"add","unit":"秒"}]}],"name":"高速摇茶机","stat_info":{"cup_haste":{"label":"每次出杯加速","unit":"秒","base":0.8,"mode":"add"},"event_cup_self_charge":{"label":"每次出杯充能","unit":"秒","base":0,"mode":"add"},"event_order_self_haste":{"label":"交单加速","unit":"秒","base":0,"mode":"add"},"hasted_cup_haste":{"label":"加速中出杯额外加速","unit":"秒","base":0,"mode":"add"},"arrival_charge":{"label":"忙线新单充能","unit":"秒","base":0,"mode":"add"},"event_start_order_self_haste":{"label":"每单首杯加速","unit":"秒","base":0,"mode":"add"}},"purchase_price":42,"ordinary_growth":[0.04,0.05,0.06,0.07,0.08,0.09,0.1,0.11,0.12],"ordinary_attribute":"全店制作效率（比例）","primary_trigger":"连续出杯","primary_reward":"同线加速","curve_status":"测试提案；与关键等级能力分开累计","original_name":"高速摇茶机","flavor":"保修单上特意写了：请勿用来摇匀老板。","art_brief":"窄高双摇臂，持续进杯短轨与震动节拍；忙线连续出杯才续速。","art_path":"art/shaker-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["出杯","交单","充能","加速"],"basic_topics":["orders","growth"]},{"id":"cooler","kind":"设备","base":"开张各蓄冷 1 层；空闲 1 秒、仅排 1 单时缓慢蓄冷、或每交 3 单推进蓄冷进度。新单首杯消耗 1 层蓄冷：充能 1 秒、首杯杯价 +35%，且本单必得「完美」评价。","summary":"用空闲或交单蓄冷，打出必完美高价特调。","role":"用空闲或交单蓄冷，打出必完美高价特调。","example":"开张时每款饮品自带 1 层蓄冷；空闲 1 秒蓄满 1 层，仅排 1 单时按 70% 速度蓄冷，每交 3 单推进 60% 进度。","weakness":"连续排队时蓄冷节奏变慢。","partners":["cream","lemon","osmanthus"],"upgrades":[{"id":"cooler_3_1","level":3,"status":"重构测试稿","name":"冷备加厚","text":"消耗蓄冷的充能增加 0.5 秒。","spec":{"ready_charge":0.5},"stat_info":{"ready_charge":{"label":"消耗蓄冷充能","unit":"秒","base":1,"mode":"add"}},"changes":[{"key":"ready_charge","label":"消耗蓄冷充能","before":1,"after":1.5,"text":"消耗蓄冷充能：1秒 → 1.5秒","mode":"add","unit":"秒"}]},{"id":"cooler_3_2","level":3,"status":"重构测试稿","name":"冷后轻摇","text":"消耗蓄冷开做时，该饮品额外加速 0.8 秒。","spec":{"ready_haste":0.8},"stat_info":{"ready_haste":{"label":"消耗蓄冷加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"ready_haste","label":"消耗蓄冷加速","before":0,"after":0.8,"text":"消耗蓄冷加速：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"cooler_3_3","level":3,"status":"重构测试稿","name":"开门先冷","text":"每款饮品每天第一次开做时，额外充能 0.5 秒。","spec":{"first_idle_start_charge":0.5},"stat_info":{"first_idle_start_charge":{"label":"每饮品首次开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"first_idle_start_charge","label":"每饮品首次开做充能","before":0,"after":0.5,"text":"每饮品首次开做充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"cooler_3_4","level":3,"status":"重构测试稿","name":"静候熟做","text":"饮品从空闲重新开做时，充能 0.2 秒。","spec":{"idle_start_charge":0.2},"stat_info":{"idle_start_charge":{"label":"每次空闲开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"idle_start_charge","label":"每次空闲开做充能","before":0,"after":0.2,"text":"每次空闲开做充能：0秒 → 0.2秒","mode":"add","unit":"秒"}]},{"id":"cooler_3_5","level":3,"status":"重构测试稿","name":"深冷轻备","text":"满蓄冷后再空闲 1.5 秒进入「深冷」，下次消耗蓄冷额外充能 0.5 秒。","spec":{"deep_cold_charge":0.5},"stat_info":{"deep_cold_charge":{"label":"深冷额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"deep_cold_charge","label":"深冷额外充能","before":0,"after":0.5,"text":"深冷额外充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"cooler_3_6","level":3,"status":"重构测试稿","name":"静候轻摇","text":"饮品从空闲重新开做时，加速 0.4 秒。","spec":{"event_idle_start_self_haste":0.4},"stat_info":{"event_idle_start_self_haste":{"label":"每次空闲开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_idle_start_self_haste","label":"每次空闲开做加速","before":0,"after":0.4,"text":"每次空闲开做加速：0秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"cooler_6_1","level":6,"status":"重构测试稿","name":"极冻冷萃","text":"消耗蓄冷的杯，杯价加成再 +18%。","spec":{"cold_brew_bonus":0.18},"stat_info":{"cold_brew_bonus":{"label":"蓄冷杯价加成","base":0.35,"mode":"add","unit":"%"}},"changes":[{"key":"cold_brew_bonus","label":"蓄冷杯价加成","before":0.35,"after":0.53,"text":"蓄冷杯价加成：35% → 53%","mode":"add","unit":"%"}],"keystone":true},{"id":"cooler_6_2","level":6,"status":"重构测试稿","name":"冷后快摇","text":"消耗蓄冷开做时，该饮品额外加速 1.2 秒。","spec":{"ready_haste":1.2},"stat_info":{"ready_haste":{"label":"消耗蓄冷加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"ready_haste","label":"消耗蓄冷加速","before":0,"after":1.2,"text":"消耗蓄冷加速：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"cooler_6_3","level":6,"status":"重构测试稿","name":"开门早冷","text":"每款饮品每天第一次开做时，额外充能 0.8 秒。","spec":{"first_idle_start_charge":0.8},"stat_info":{"first_idle_start_charge":{"label":"每饮品首次开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"first_idle_start_charge","label":"每饮品首次开做充能","before":0,"after":0.8,"text":"每饮品首次开做充能：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"cooler_6_4","level":6,"status":"重构测试稿","name":"静候巧做","text":"饮品从空闲重新开做时，充能 0.35 秒。","spec":{"idle_start_charge":0.35},"stat_info":{"idle_start_charge":{"label":"每次空闲开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"idle_start_charge","label":"每次空闲开做充能","before":0,"after":0.35,"text":"每次空闲开做充能：0秒 → 0.35秒","mode":"add","unit":"秒"}]},{"id":"cooler_6_5","level":6,"status":"重构测试稿","name":"深冷细备","text":"满蓄冷后再空闲 1.5 秒进入「深冷」，下次消耗蓄冷额外充能 0.8 秒。","spec":{"deep_cold_charge":0.8},"stat_info":{"deep_cold_charge":{"label":"深冷额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"deep_cold_charge","label":"深冷额外充能","before":0,"after":0.8,"text":"深冷额外充能：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"cooler_6_6","level":6,"status":"重构测试稿","name":"静候快摇","text":"饮品从空闲重新开做时，加速 0.7 秒。","spec":{"event_idle_start_self_haste":0.7},"stat_info":{"event_idle_start_self_haste":{"label":"每次空闲开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_idle_start_self_haste","label":"每次空闲开做加速","before":0,"after":0.7,"text":"每次空闲开做加速：0秒 → 0.7秒","mode":"add","unit":"秒"}]},{"id":"cooler_9_1","level":9,"status":"重构测试稿","name":"冰川绝酿","text":"消耗蓄冷的杯，杯价加成再 +35%。","spec":{"cold_brew_bonus":0.35},"stat_info":{"cold_brew_bonus":{"label":"蓄冷杯价加成","base":0.35,"mode":"add","unit":"%"}},"changes":[{"key":"cold_brew_bonus","label":"蓄冷杯价加成","before":0.35,"after":0.7,"text":"蓄冷杯价加成：35% → 70%","mode":"add","unit":"%"}],"keystone":true},{"id":"cooler_9_2","level":9,"status":"重构测试稿","name":"冷后长摇","text":"消耗蓄冷开做时，该饮品额外加速 2 秒。","spec":{"ready_haste":2},"stat_info":{"ready_haste":{"label":"消耗蓄冷加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"ready_haste","label":"消耗蓄冷加速","before":0,"after":2,"text":"消耗蓄冷加速：0秒 → 2秒","mode":"add","unit":"秒"}]},{"id":"cooler_9_3","level":9,"status":"重构测试稿","name":"开门齐冷","text":"每款饮品每天第一次开做时，额外充能 1.2 秒。","spec":{"first_idle_start_charge":1.2},"stat_info":{"first_idle_start_charge":{"label":"每饮品首次开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"first_idle_start_charge","label":"每饮品首次开做充能","before":0,"after":1.2,"text":"每饮品首次开做充能：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"cooler_9_4","level":9,"status":"重构测试稿","name":"静候精做","text":"饮品从空闲重新开做时，充能 0.5 秒。","spec":{"idle_start_charge":0.5},"stat_info":{"idle_start_charge":{"label":"每次空闲开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"idle_start_charge","label":"每次空闲开做充能","before":0,"after":0.5,"text":"每次空闲开做充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"cooler_9_5","level":9,"status":"重构测试稿","name":"深冷蓄爆","text":"「深冷」充能额外 +1.2 秒；消耗蓄冷的杯杯价加成再 +20%。","spec":{"deep_cold_charge":1.2,"cold_brew_bonus":0.2},"stat_info":{"deep_cold_charge":{"label":"深冷额外充能","unit":"秒","base":0,"mode":"add"},"cold_brew_bonus":{"label":"蓄冷杯价加成","base":0.35,"mode":"add","unit":"%"}},"changes":[{"key":"deep_cold_charge","label":"深冷额外充能","before":0,"after":1.2,"text":"深冷额外充能：0秒 → 1.2秒","mode":"add","unit":"秒"},{"key":"cold_brew_bonus","label":"蓄冷杯价加成","before":0.35,"after":0.55,"text":"蓄冷杯价加成：35% → 55%","mode":"add","unit":"%"}],"keystone":true},{"id":"cooler_9_6","level":9,"status":"重构测试稿","name":"静候长摇","text":"饮品从空闲重新开做时，加速 1 秒。","spec":{"event_idle_start_self_haste":1},"stat_info":{"event_idle_start_self_haste":{"label":"每次空闲开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"event_idle_start_self_haste","label":"每次空闲开做加速","before":0,"after":1,"text":"每次空闲开做加速：0秒 → 1秒","mode":"add","unit":"秒"}]}],"name":"蓄冷待机柜","stat_info":{"ready_charge":{"label":"空闲准备充能","unit":"秒","base":1,"mode":"add"},"ready_haste":{"label":"空闲准备加速","unit":"秒","base":0,"mode":"add"},"first_idle_start_charge":{"label":"每饮品首次开做充能","unit":"秒","base":0,"mode":"add"},"idle_start_charge":{"label":"每次空闲开工充能","unit":"秒","base":0,"mode":"add"},"deep_cold_charge":{"label":"深冷额外充能","unit":"秒","base":0,"mode":"add"},"event_idle_start_self_haste":{"label":"每次空闲开工加速","unit":"秒","base":0,"mode":"add"}},"purchase_price":40,"ordinary_growth":[0.04,0.055,0.07,0.085,0.1,0.115,0.13,0.145,0.16],"ordinary_attribute":"全店制作效率（比例）","primary_trigger":"空闲满时","primary_reward":"储存下次开工","curve_status":"测试提案；与关键等级能力分开累计","original_name":"预冷备料柜","flavor":"全店唯一把摸鱼写进岗位职责的。","art_brief":"矮宽保温柜、单个冷媒储槽与沙漏；把空闲存成下一次开工优势。","art_path":"art/cooler-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["开张","空闲","充能","加速"],"basic_topics":["orders","growth"]},{"id":"linkage","kind":"设备","base":"出杯给其他饮品充能 0.2 秒；3 秒内全店连出 4 杯触发「连击」：全店充能 0.35 秒并奖赏 +¥6。","summary":"多线联动出杯，触发全店充能与连击赏金。","role":"多线联动出杯，触发全店充能与连击赏金。","example":"珍珠出杯时，制作中的乌龙和葡萄各充能 0.2 秒；3 秒内全店连出 4 杯额外奖赏 +¥6。","weakness":"只有一款饮品在做时，没有基础收益。","partners":["tangerine","orange","pulse"],"upgrades":[{"id":"linkage_3_1","level":3,"status":"重构测试稿","name":"接力更快","text":"出杯帮助其他饮品的充能增加 0.15 秒。","spec":{"link_charge":0.15},"stat_info":{"link_charge":{"label":"出杯支援充能","unit":"秒","base":0.2,"mode":"add"}},"changes":[{"key":"link_charge","label":"出杯支援充能","before":0.2,"after":0.35,"text":"出杯支援充能：0.2秒 → 0.35秒","mode":"add","unit":"秒"}]},{"id":"linkage_3_2","level":3,"status":"重构测试稿","name":"交单助摇","text":"交单：其他饮品各加速 0.4 秒。","spec":{"order_other_haste":0.4},"stat_info":{"order_other_haste":{"label":"交单支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_other_haste","label":"交单支援加速","before":0,"after":0.4,"text":"交单支援加速：0秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"linkage_3_3","level":3,"status":"重构测试稿","name":"顺手备果","text":"出杯：其他果茶各获得 1 份备料。","spec":{"event_cup_other_fruit_prep":1},"stat_info":{"event_cup_other_fruit_prep":{"label":"出杯支援其他果茶备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"event_cup_other_fruit_prep","label":"出杯支援其他果茶备料","before":0,"after":1,"text":"出杯支援其他果茶备料：0份 → 1份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"linkage_3_4","level":3,"status":"重构测试稿","name":"出杯轻摇","text":"出杯：其他饮品各加速 0.15 秒。","spec":{"link_haste":0.15},"stat_info":{"link_haste":{"label":"出杯支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"link_haste","label":"出杯支援加速","before":0,"after":0.15,"text":"出杯支援加速：0秒 → 0.15秒","mode":"add","unit":"秒"}]},{"id":"linkage_3_5","level":3,"status":"重构测试稿","name":"交单快推","text":"交单：其他饮品各充能 0.2 秒。","spec":{"order_other_charge":0.2},"stat_info":{"order_other_charge":{"label":"交单支援充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_other_charge","label":"交单支援充能","before":0,"after":0.2,"text":"交单支援充能：0秒 → 0.2秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"linkage_3_6","level":3,"status":"重构测试稿","name":"开做轻传","text":"饮品从空闲重新开做时，其他饮品各充能 0.2 秒。","spec":{"idle_start_other_charge":0.2},"stat_info":{"idle_start_other_charge":{"label":"空闲开做支援充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"idle_start_other_charge","label":"空闲开做支援充能","before":0,"after":0.2,"text":"空闲开做支援充能：0秒 → 0.2秒","mode":"add","unit":"秒"}]},{"id":"linkage_6_1","level":6,"status":"重构测试稿","name":"狂热连击","text":"「连击」赏金额外 +¥4。","spec":{"combo_cash_add":4},"stat_info":{"combo_cash_add":{"label":"连击赏金","base":6,"mode":"add","unit":"¥"}},"changes":[{"key":"combo_cash_add","label":"连击赏金","before":6,"after":10,"text":"连击赏金：¥6 → ¥10","mode":"add","unit":"¥"}],"keystone":true},{"id":"linkage_6_2","level":6,"status":"重构测试稿","name":"交单合摇","text":"交单：其他饮品各加速 0.65 秒。","spec":{"order_other_haste":0.65},"stat_info":{"order_other_haste":{"label":"交单支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_other_haste","label":"交单支援加速","before":0,"after":0.65,"text":"交单支援加速：0秒 → 0.65秒","mode":"add","unit":"秒"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"linkage_6_3","level":6,"status":"重构测试稿","name":"接力备果","text":"出杯：其他果茶各获得 2 份备料。","spec":{"event_cup_other_fruit_prep":2},"stat_info":{"event_cup_other_fruit_prep":{"label":"出杯支援其他果茶备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"event_cup_other_fruit_prep","label":"出杯支援其他果茶备料","before":0,"after":2,"text":"出杯支援其他果茶备料：0份 → 2份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"linkage_6_4","level":6,"status":"重构测试稿","name":"出杯合摇","text":"出杯：其他饮品各加速 0.25 秒。","spec":{"link_haste":0.25},"stat_info":{"link_haste":{"label":"出杯支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"link_haste","label":"出杯支援加速","before":0,"after":0.25,"text":"出杯支援加速：0秒 → 0.25秒","mode":"add","unit":"秒"}]},{"id":"linkage_6_5","level":6,"status":"重构测试稿","name":"交单合推","text":"交单：其他饮品各充能 0.32 秒。","spec":{"order_other_charge":0.32},"stat_info":{"order_other_charge":{"label":"交单支援充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_other_charge","label":"交单支援充能","before":0,"after":0.32,"text":"交单支援充能：0秒 → 0.32秒","mode":"add","unit":"秒"}]},{"id":"linkage_6_6","level":6,"status":"重构测试稿","name":"开做接力","text":"饮品从空闲重新开做时，其他饮品各充能 0.35 秒。","spec":{"idle_start_other_charge":0.35},"stat_info":{"idle_start_other_charge":{"label":"空闲开做支援充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"idle_start_other_charge","label":"空闲开做支援充能","before":0,"after":0.35,"text":"空闲开做支援充能：0秒 → 0.35秒","mode":"add","unit":"秒"}]},{"id":"linkage_9_1","level":9,"status":"重构测试稿","name":"连锁狂潮","text":"「连击」赏金 +¥8，且连击充能 +0.25 秒。","spec":{"combo_cash_add":8,"combo_charge_add":0.25},"stat_info":{"combo_cash_add":{"label":"连击赏金","base":6,"mode":"add","unit":"¥"},"combo_charge_add":{"label":"连击全店充能","base":0.35,"mode":"add","unit":"秒"}},"changes":[{"key":"combo_cash_add","label":"连击赏金","before":6,"after":14,"text":"连击赏金：¥6 → ¥14","mode":"add","unit":"¥"},{"key":"combo_charge_add","label":"连击全店充能","before":0.35,"after":0.6,"text":"连击全店充能：0.35秒 → 0.6秒","mode":"add","unit":"秒"}],"keystone":true},{"id":"linkage_9_2","level":9,"status":"重构测试稿","name":"交单齐摇","text":"交单：其他饮品各加速 0.95 秒。","spec":{"order_other_haste":0.95},"stat_info":{"order_other_haste":{"label":"交单支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"order_other_haste","label":"交单支援加速","before":0,"after":0.95,"text":"交单支援加速：0秒 → 0.95秒","mode":"add","unit":"秒"}]},{"id":"linkage_9_3","level":9,"status":"重构测试稿","name":"齐心备果","text":"出杯：其他果茶各获得 3 份备料。","spec":{"event_cup_other_fruit_prep":3},"stat_info":{"event_cup_other_fruit_prep":{"label":"出杯支援其他果茶备料","unit":"份","base":0,"mode":"add"}},"changes":[{"key":"event_cup_other_fruit_prep","label":"出杯支援其他果茶备料","before":0,"after":3,"text":"出杯支援其他果茶备料：0份 → 3份","mode":"add","unit":"份"}],"shared_family":"共用触发与直接效果（有意复用）"},{"id":"linkage_9_4","level":9,"status":"重构测试稿","name":"出杯齐摇","text":"出杯：其他饮品各加速 0.4 秒。","spec":{"link_haste":0.4},"stat_info":{"link_haste":{"label":"出杯支援加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"link_haste","label":"出杯支援加速","before":0,"after":0.4,"text":"出杯支援加速：0秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"linkage_9_5","level":9,"status":"重构测试稿","name":"连锁轰炸","text":"交单时其他饮品各充能 0.48 秒；「连击」赏金再 +¥6。","spec":{"order_other_charge":0.48,"combo_cash_add":6},"stat_info":{"order_other_charge":{"label":"交单支援充能","unit":"秒","base":0,"mode":"add"},"combo_cash_add":{"label":"连击赏金","base":6,"mode":"add","unit":"¥"}},"changes":[{"key":"order_other_charge","label":"交单支援充能","before":0,"after":0.48,"text":"交单支援充能：0秒 → 0.48秒","mode":"add","unit":"秒"},{"key":"combo_cash_add","label":"连击赏金","before":6,"after":12,"text":"连击赏金：¥6 → ¥12","mode":"add","unit":"¥"}],"keystone":true},{"id":"linkage_9_6","level":9,"status":"重构测试稿","name":"开做合力","text":"饮品从空闲重新开做时，其他饮品各充能 0.5 秒。","spec":{"idle_start_other_charge":0.5},"stat_info":{"idle_start_other_charge":{"label":"空闲开做支援充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"idle_start_other_charge","label":"空闲开做支援充能","before":0,"after":0.5,"text":"空闲开做支援充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]}],"name":"联动操作台","stat_info":{"link_charge":{"label":"出杯支援充能","unit":"秒","base":0.2,"mode":"add"},"order_other_haste":{"label":"交单支援加速","unit":"秒","base":0,"mode":"add"},"event_cup_other_fruit_prep":{"label":"出杯支援其他果茶备料","unit":"份","base":0,"mode":"add"},"link_haste":{"label":"出杯支援加速","unit":"秒","base":0,"mode":"add"},"order_other_charge":{"label":"交单支援充能","unit":"秒","base":0,"mode":"add"},"idle_start_other_charge":{"label":"空闲开工支援充能","unit":"秒","base":0,"mode":"add"}},"purchase_price":48,"ordinary_growth":[0.03,0.042,0.054,0.066,0.078,0.09,0.102,0.115,0.13],"ordinary_attribute":"全店制作效率（比例）","primary_trigger":"其他线出杯","primary_reward":"跨线充能","curve_status":"测试提案；与关键等级能力分开累计","original_name":"联动操作台","flavor":"装好以后，店长再也不能偷偷做一杯了。","art_brief":"三分支Y型操作台，杯铃一响把能量传到其他支路；跨线而非同线加速。","art_path":"art/linkage-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["出杯","交单","空闲","充能","加速","备料"],"basic_topics":["orders","growth","types"]},{"id":"batch","kind":"设备","base":"同单第 2 杯起开做充能 0.8 秒，且杯价逐杯叠加 +20%。","summary":"多杯订单越往后越贵，拉高大单收入。","role":"多杯订单越往后越贵，拉高大单收入。","example":"一单买 3 杯时，第 1 杯照常，第 2、3 杯开做各充能 0.8 秒，并分别享受 +20%、+40% 杯价加成。","weakness":"单杯订单时，基础能力没有收益。","partners":["pearl","sales","student"],"upgrades":[{"id":"batch_3_1","level":3,"status":"重构测试稿","name":"分装熟练","text":"同单第 2 杯起的充能增加 0.2 秒。","spec":{"repeat_charge":0.2},"stat_info":{"repeat_charge":{"label":"第 2 杯起开做充能","unit":"秒","base":0.8,"mode":"add"}},"changes":[{"key":"repeat_charge","label":"第 2 杯起开做充能","before":0.8,"after":1.0,"text":"第 2 杯起开做充能：0.8秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"batch_3_2","level":3,"status":"重构测试稿","name":"三杯熟做","text":"同单第 3 杯起，开做时再充能 0.4 秒。","spec":{"third_charge":0.4},"stat_info":{"third_charge":{"label":"第 3 杯起额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"third_charge","label":"第 3 杯起额外充能","before":0,"after":0.4,"text":"第 3 杯起额外充能：0秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"batch_3_3","level":3,"status":"重构测试稿","name":"团单预热","text":"多杯订单时，第一杯开做加速 0.8 秒。","spec":{"multi_first_haste":0.8},"stat_info":{"multi_first_haste":{"label":"多杯订单首杯加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_first_haste","label":"多杯订单首杯加速","before":0,"after":0.8,"text":"多杯订单首杯加速：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"batch_3_4","level":3,"status":"重构测试稿","name":"批次收尾","text":"多杯订单时，最后一杯开做再充能 0.4 秒。","spec":{"multi_tail_charge":0.4},"stat_info":{"multi_tail_charge":{"label":"最后一杯额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_tail_charge","label":"最后一杯额外充能","before":0,"after":0.4,"text":"最后一杯额外充能：0秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"batch_3_5","level":3,"status":"重构测试稿","name":"批量轻摇","text":"同单第 2 杯起，开做时加速 0.5 秒。","spec":{"repeat_haste":0.5},"stat_info":{"repeat_haste":{"label":"第 2 杯起开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"repeat_haste","label":"第 2 杯起开做加速","before":0,"after":0.5,"text":"第 2 杯起开做加速：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"batch_3_6","level":3,"status":"重构测试稿","name":"团单接摇","text":"交单：若为多杯订单，该饮品加速 0.8 秒。","spec":{"multi_order_haste":0.8},"stat_info":{"multi_order_haste":{"label":"多杯订单交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_order_haste","label":"多杯订单交单加速","before":0,"after":0.8,"text":"多杯订单交单加速：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"batch_6_1","level":6,"status":"重构测试稿","name":"大单加码","text":"逐杯叠加的杯价加成再 +6%。","spec":{"batch_step_add":0.06},"stat_info":{"batch_step_add":{"label":"多杯递进杯价加成","base":0.2,"mode":"add","unit":"%"}},"changes":[{"key":"batch_step_add","label":"多杯递进杯价加成","before":0.2,"after":0.26,"text":"多杯递进杯价加成：20% → 26%","mode":"add","unit":"%"}],"keystone":true},{"id":"batch_6_2","level":6,"status":"重构测试稿","name":"三杯巧做","text":"同单第 3 杯起，开做时再充能 0.7 秒。","spec":{"third_charge":0.7},"stat_info":{"third_charge":{"label":"第 3 杯起额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"third_charge","label":"第 3 杯起额外充能","before":0,"after":0.7,"text":"第 3 杯起额外充能：0秒 → 0.7秒","mode":"add","unit":"秒"}]},{"id":"batch_6_3","level":6,"status":"重构测试稿","name":"团单暖机","text":"多杯订单时，第一杯开做加速 1.2 秒。","spec":{"multi_first_haste":1.2},"stat_info":{"multi_first_haste":{"label":"多杯订单首杯加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_first_haste","label":"多杯订单首杯加速","before":0,"after":1.2,"text":"多杯订单首杯加速：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"batch_6_4","level":6,"status":"重构测试稿","name":"批次快收","text":"多杯订单时，最后一杯开做再充能 0.7 秒。","spec":{"multi_tail_charge":0.7},"stat_info":{"multi_tail_charge":{"label":"最后一杯额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_tail_charge","label":"最后一杯额外充能","before":0,"after":0.7,"text":"最后一杯额外充能：0秒 → 0.7秒","mode":"add","unit":"秒"}]},{"id":"batch_6_5","level":6,"status":"重构测试稿","name":"批量快摇","text":"同单第 2 杯起，开做时加速 0.8 秒。","spec":{"repeat_haste":0.8},"stat_info":{"repeat_haste":{"label":"第 2 杯起开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"repeat_haste","label":"第 2 杯起开做加速","before":0,"after":0.8,"text":"第 2 杯起开做加速：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"batch_6_6","level":6,"status":"重构测试稿","name":"团单续摇","text":"交单：若为多杯订单，该饮品加速 1.2 秒。","spec":{"multi_order_haste":1.2},"stat_info":{"multi_order_haste":{"label":"多杯订单交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_order_haste","label":"多杯订单交单加速","before":0,"after":1.2,"text":"多杯订单交单加速：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"batch_9_1","level":9,"status":"重构测试稿","name":"大单满贯","text":"逐杯叠加的杯价加成再 +12%。","spec":{"batch_step_add":0.12},"stat_info":{"batch_step_add":{"label":"多杯递进杯价加成","base":0.2,"mode":"add","unit":"%"}},"changes":[{"key":"batch_step_add","label":"多杯递进杯价加成","before":0.2,"after":0.32,"text":"多杯递进杯价加成：20% → 32%","mode":"add","unit":"%"}],"keystone":true},{"id":"batch_9_2","level":9,"status":"重构测试稿","name":"巨单连爆","text":"同单第 3 杯起开做再充能 1 秒；逐杯叠加的杯价加成再 +8%。","spec":{"third_charge":1,"batch_step_add":0.08},"stat_info":{"third_charge":{"label":"第 3 杯起额外充能","unit":"秒","base":0,"mode":"add"},"batch_step_add":{"label":"多杯递进杯价加成","base":0.2,"mode":"add","unit":"%"}},"changes":[{"key":"third_charge","label":"第 3 杯起额外充能","before":0,"after":1,"text":"第 3 杯起额外充能：0秒 → 1秒","mode":"add","unit":"秒"},{"key":"batch_step_add","label":"多杯递进杯价加成","before":0.2,"after":0.28,"text":"多杯递进杯价加成：20% → 28%","mode":"add","unit":"%"}],"keystone":true},{"id":"batch_9_3","level":9,"status":"重构测试稿","name":"团单热机","text":"多杯订单时，第一杯开做加速 2 秒。","spec":{"multi_first_haste":2},"stat_info":{"multi_first_haste":{"label":"多杯订单首杯加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_first_haste","label":"多杯订单首杯加速","before":0,"after":2,"text":"多杯订单首杯加速：0秒 → 2秒","mode":"add","unit":"秒"}]},{"id":"batch_9_4","level":9,"status":"重构测试稿","name":"批次稳收","text":"多杯订单时，最后一杯开做再充能 1 秒。","spec":{"multi_tail_charge":1},"stat_info":{"multi_tail_charge":{"label":"最后一杯额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_tail_charge","label":"最后一杯额外充能","before":0,"after":1,"text":"最后一杯额外充能：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"batch_9_5","level":9,"status":"重构测试稿","name":"批量长摇","text":"同单第 2 杯起，开做时加速 1.2 秒。","spec":{"repeat_haste":1.2},"stat_info":{"repeat_haste":{"label":"第 2 杯起开做加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"repeat_haste","label":"第 2 杯起开做加速","before":0,"after":1.2,"text":"第 2 杯起开做加速：0秒 → 1.2秒","mode":"add","unit":"秒"}]},{"id":"batch_9_6","level":9,"status":"重构测试稿","name":"团单合摇","text":"交单：若为多杯订单，该饮品加速 2 秒。","spec":{"multi_order_haste":2},"stat_info":{"multi_order_haste":{"label":"多杯订单交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"multi_order_haste","label":"多杯订单交单加速","before":0,"after":2,"text":"多杯订单交单加速：0秒 → 2秒","mode":"add","unit":"秒"}]}],"name":"多杯分装台","stat_info":{"repeat_charge":{"label":"后续杯开做充能","unit":"秒","base":0.8,"mode":"add"},"third_charge":{"label":"第3杯起额外充能","unit":"秒","base":0,"mode":"add"},"multi_first_haste":{"label":"多杯单首杯加速","unit":"秒","base":0,"mode":"add"},"multi_tail_charge":{"label":"最后一杯额外充能","unit":"秒","base":0,"mode":"add"},"repeat_haste":{"label":"后续杯开做加速","unit":"秒","base":0,"mode":"add"},"multi_order_haste":{"label":"多杯单交单加速","unit":"秒","base":0,"mode":"add"}},"purchase_price":44,"ordinary_growth":[0.04,0.055,0.07,0.085,0.1,0.115,0.13,0.145,0.16],"ordinary_attribute":"全店制作效率（比例）","primary_trigger":"同单后续杯开做","primary_reward":"批量省工","curve_status":"测试提案；与关键等级能力分开累计","original_name":"批量备料台","flavor":"它不接散活——至少它自己这么认为。","art_brief":"宽横台同一张小票下排列三只杯，一根分装管；同单第二杯起省工。","art_path":"art/batch-concept-v2.png","art_status":"概念配图已生成，待用户审阅","keywords":["交单","充能","加速"],"basic_topics":["orders","growth","addon"]},{"id":"starter","kind":"设备","base":"单杯订单开做加速 0.8 秒；单杯交单时 35% 概率再招来 1 位单杯新客（每日上限 12 位）。","summary":"加快单杯订单节奏，并持续招来单杯新客。","role":"加快单杯订单节奏，并持续招来单杯新客。","example":"单杯订单开做就加速 0.8 秒；被加杯高手加买成 2 杯后不再属于单杯订单。","weakness":"团单或加购会让订单失去单杯条件。","partners":["tangerine","orange","promoter"],"upgrades":[{"id":"starter_3_1","level":3,"status":"重构测试稿","name":"单杯轻启","text":"单杯订单开做时的加速增加 0.5 秒。","spec":{"single_haste":0.5},"stat_info":{"single_haste":{"label":"单杯订单开做加速","unit":"秒","base":0.8,"mode":"add"}},"changes":[{"key":"single_haste","label":"单杯订单开做加速","before":0.8,"after":1.3,"text":"单杯订单开做加速：0.8秒 → 1.3秒","mode":"add","unit":"秒"}]},{"id":"starter_3_2","level":3,"status":"重构测试稿","name":"单杯快泡","text":"单杯订单，开做时充能 0.2 秒。","spec":{"single_charge":0.2},"stat_info":{"single_charge":{"label":"单杯订单开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"single_charge","label":"单杯订单开做充能","before":0,"after":0.2,"text":"单杯订单开做充能：0秒 → 0.2秒","mode":"add","unit":"秒"}]},{"id":"starter_3_3","level":3,"status":"重构测试稿","name":"歇后快启","text":"空闲后接到的单杯订单，开做时充能 0.3 秒。","spec":{"idle_single_charge":0.3},"stat_info":{"idle_single_charge":{"label":"空闲后单杯额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"idle_single_charge","label":"空闲后单杯额外充能","before":0,"after":0.3,"text":"空闲后单杯额外充能：0秒 → 0.3秒","mode":"add","unit":"秒"}]},{"id":"starter_3_4","level":3,"status":"重构测试稿","name":"单杯接摇","text":"交单：若为单杯订单，该饮品加速 0.6 秒。","spec":{"single_order_haste":0.6},"stat_info":{"single_order_haste":{"label":"单杯交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"single_order_haste","label":"单杯交单加速","before":0,"after":0.6,"text":"单杯交单加速：0秒 → 0.6秒","mode":"add","unit":"秒"}]},{"id":"starter_3_5","level":3,"status":"重构测试稿","name":"单杯接泡","text":"交单：若为单杯订单，该饮品充能 0.25 秒。","spec":{"single_order_charge":0.25},"stat_info":{"single_order_charge":{"label":"单杯交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"single_order_charge","label":"单杯交单充能","before":0,"after":0.25,"text":"单杯交单充能：0秒 → 0.25秒","mode":"add","unit":"秒"}]},{"id":"starter_3_6","level":3,"status":"重构测试稿","name":"头杯先启","text":"每款饮品每天首个单杯订单，开做时充能 0.5 秒。","spec":{"first_single_charge":0.5},"stat_info":{"first_single_charge":{"label":"首个单杯额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"first_single_charge","label":"首个单杯额外充能","before":0,"after":0.5,"text":"首个单杯额外充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"starter_6_1","level":6,"status":"重构测试稿","name":"爆量拉新","text":"单杯招客概率 +15%，每日招客上限 +4 位。","spec":{"summon_chance_add":0.15,"summon_cap_add":4},"stat_info":{"summon_chance_add":{"label":"单杯招客概率","base":0.35,"mode":"add","unit":"%"},"summon_cap_add":{"label":"每日招客上限","base":12,"mode":"add","unit":"位"}},"changes":[{"key":"summon_chance_add","label":"单杯招客概率","before":0.35,"after":0.5,"text":"单杯招客概率：35% → 50%","mode":"add","unit":"%"},{"key":"summon_cap_add","label":"每日招客上限","before":12,"after":16,"text":"每日招客上限：12位 → 16位","mode":"add","unit":"位"}],"keystone":true},{"id":"starter_6_2","level":6,"status":"重构测试稿","name":"单杯熟泡","text":"单杯订单，开做时充能 0.35 秒。","spec":{"single_charge":0.35},"stat_info":{"single_charge":{"label":"单杯订单开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"single_charge","label":"单杯订单开做充能","before":0,"after":0.35,"text":"单杯订单开做充能：0秒 → 0.35秒","mode":"add","unit":"秒"}]},{"id":"starter_6_3","level":6,"status":"重构测试稿","name":"歇后熟启","text":"空闲后接到的单杯订单，开做时充能 0.5 秒。","spec":{"idle_single_charge":0.5},"stat_info":{"idle_single_charge":{"label":"空闲后单杯额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"idle_single_charge","label":"空闲后单杯额外充能","before":0,"after":0.5,"text":"空闲后单杯额外充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"starter_6_4","level":6,"status":"重构测试稿","name":"单杯续摇","text":"交单：若为单杯订单，该饮品加速 1 秒。","spec":{"single_order_haste":1},"stat_info":{"single_order_haste":{"label":"单杯交单加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"single_order_haste","label":"单杯交单加速","before":0,"after":1,"text":"单杯交单加速：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"starter_6_5","level":6,"status":"重构测试稿","name":"单杯续泡","text":"交单：若为单杯订单，该饮品充能 0.45 秒。","spec":{"single_order_charge":0.45},"stat_info":{"single_order_charge":{"label":"单杯交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"single_order_charge","label":"单杯交单充能","before":0,"after":0.45,"text":"单杯交单充能：0秒 → 0.45秒","mode":"add","unit":"秒"}]},{"id":"starter_6_6","level":6,"status":"重构测试稿","name":"头杯抢启","text":"每款饮品每天首个单杯订单，开做时充能 0.8 秒。","spec":{"first_single_charge":0.8},"stat_info":{"first_single_charge":{"label":"首个单杯额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"first_single_charge","label":"首个单杯额外充能","before":0,"after":0.8,"text":"首个单杯额外充能：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"starter_9_1","level":9,"status":"重构测试稿","name":"人海狂潮","text":"单杯招客概率 +30%，每日招客上限 +8 位。","spec":{"summon_chance_add":0.3,"summon_cap_add":8},"stat_info":{"summon_chance_add":{"label":"单杯招客概率","base":0.35,"mode":"add","unit":"%"},"summon_cap_add":{"label":"每日招客上限","base":12,"mode":"add","unit":"位"}},"changes":[{"key":"summon_chance_add","label":"单杯招客概率","before":0.35,"after":0.6499999999999999,"text":"单杯招客概率：35% → 65%","mode":"add","unit":"%"},{"key":"summon_cap_add","label":"每日招客上限","before":12,"after":20,"text":"每日招客上限：12位 → 20位","mode":"add","unit":"位"}],"keystone":true},{"id":"starter_9_2","level":9,"status":"重构测试稿","name":"单杯飞泡","text":"单杯订单，开做时充能 0.55 秒。","spec":{"single_charge":0.55},"stat_info":{"single_charge":{"label":"单杯订单开做充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"single_charge","label":"单杯订单开做充能","before":0,"after":0.55,"text":"单杯订单开做充能：0秒 → 0.55秒","mode":"add","unit":"秒"}]},{"id":"starter_9_3","level":9,"status":"重构测试稿","name":"歇后畅启","text":"空闲后接到的单杯订单，开做时充能 0.8 秒。","spec":{"idle_single_charge":0.8},"stat_info":{"idle_single_charge":{"label":"空闲后单杯额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"idle_single_charge","label":"空闲后单杯额外充能","before":0,"after":0.8,"text":"空闲后单杯额外充能：0秒 → 0.8秒","mode":"add","unit":"秒"}]},{"id":"starter_9_4","level":9,"status":"重构测试稿","name":"秒出连招","text":"单杯交单加速 +1.5 秒，且每日招客上限 +6 位。","spec":{"single_order_haste":1.5,"summon_cap_add":6},"stat_info":{"single_order_haste":{"label":"单杯交单加速","unit":"秒","base":0,"mode":"add"},"summon_cap_add":{"label":"每日招客上限","base":12,"mode":"add","unit":"位"}},"changes":[{"key":"single_order_haste","label":"单杯交单加速","before":0,"after":1.5,"text":"单杯交单加速：0秒 → 1.5秒","mode":"add","unit":"秒"},{"key":"summon_cap_add","label":"每日招客上限","before":12,"after":18,"text":"每日招客上限：12位 → 18位","mode":"add","unit":"位"}],"keystone":true},{"id":"starter_9_5","level":9,"status":"重构测试稿","name":"单杯合泡","text":"交单：若为单杯订单，该饮品充能 0.7 秒。","spec":{"single_order_charge":0.7},"stat_info":{"single_order_charge":{"label":"单杯交单充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"single_order_charge","label":"单杯交单充能","before":0,"after":0.7,"text":"单杯交单充能：0秒 → 0.7秒","mode":"add","unit":"秒"}]},{"id":"starter_9_6","level":9,"status":"重构测试稿","name":"头杯飞启","text":"每款饮品每天首个单杯订单，开做时充能 1.2 秒。","spec":{"first_single_charge":1.2},"stat_info":{"first_single_charge":{"label":"首个单杯额外充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"first_single_charge","label":"首个单杯额外充能","before":0,"after":1.2,"text":"首个单杯额外充能：0秒 → 1.2秒","mode":"add","unit":"秒"}]}],"name":"单杯快启台","stat_info":{"single_haste":{"label":"单杯单开做加速","unit":"秒","base":0.8,"mode":"add"},"single_charge":{"label":"单杯单开做充能","unit":"秒","base":0,"mode":"add"},"idle_single_charge":{"label":"空闲后单杯单额外充能","unit":"秒","base":0,"mode":"add"},"single_order_haste":{"label":"单杯单交单加速","unit":"秒","base":0,"mode":"add"},"single_order_charge":{"label":"单杯单交单充能","unit":"秒","base":0,"mode":"add"},"first_single_charge":{"label":"首个单杯单额外充能","unit":"秒","base":0,"mode":"add"}},"purchase_price":40,"ordinary_growth":[0.05,0.065,0.08,0.095,0.11,0.125,0.14,0.155,0.17],"ordinary_attribute":"全店制作效率（比例）","primary_trigger":"单杯订单开做","primary_reward":"短单启动","curve_status":"测试提案；与关键等级能力分开累计","original_name":"快速启动台","flavor":"隔壁还在问“几杯”，它已经收工了。","art_brief":"只有一个杯位的小型快启台，弹起的杠杆与前冲线条；单杯订单专用。","art_path":"art/starter-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["交单","空闲","充能","加速"],"basic_topics":["orders","growth","addon"]},{"id":"pulse","kind":"设备","base":"每 6 秒全店加速 1 秒，果茶各 +1 备料；已满料或非果茶制作中各爆出 +¥4 增压赏金。","summary":"定时全店加速并补备料，满料直接发赏金。","role":"定时全店加速并补备料，满料直接发赏金。","example":"营业第 6 秒时，制作中的饮品一起加速 1 秒；果茶补备料，满料或非果茶直接获得 +¥4 增压赏金。","weakness":"发动时饮品空闲，就会错过这一轮帮助。","partners":["mixer","linkage","jasmine"],"upgrades":[{"id":"pulse_3_1","level":3,"status":"重构测试稿","name":"节拍延长","text":"每次定时增压加速额外延长 0.5 秒。","spec":{"pulse_haste":0.5},"stat_info":{"pulse_haste":{"label":"每次定时加速","unit":"秒","base":1,"mode":"add"}},"changes":[{"key":"pulse_haste","label":"每次定时加速","before":1,"after":1.5,"text":"每次定时加速：1秒 → 1.5秒","mode":"add","unit":"秒"}]},{"id":"pulse_3_2","level":3,"status":"重构测试稿","name":"节拍推进","text":"定时增压时，所有饮品再充能 0.15 秒。","spec":{"pulse_charge":0.15},"stat_info":{"pulse_charge":{"label":"每次定时充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"pulse_charge","label":"每次定时充能","before":0,"after":0.15,"text":"每次定时充能：0秒 → 0.15秒","mode":"add","unit":"秒"}]},{"id":"pulse_3_3","level":3,"status":"重构测试稿","name":"双线合拍","text":"同时至少 2 款饮品在做时，定时增压加速再延长 0.4 秒。","spec":{"two_line_pulse_haste":0.4},"stat_info":{"two_line_pulse_haste":{"label":"双忙线额外定时加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"two_line_pulse_haste","label":"双忙线额外定时加速","before":0,"after":0.4,"text":"双忙线额外定时加速：0秒 → 0.4秒","mode":"add","unit":"秒"}]},{"id":"pulse_3_4","level":3,"status":"重构测试稿","name":"三线接拍","text":"同时至少 3 款饮品在做时，定时增压再充能 0.2 秒。","spec":{"three_line_pulse_charge":0.2},"stat_info":{"three_line_pulse_charge":{"label":"三忙线额外定时充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"three_line_pulse_charge","label":"三忙线额外定时充能","before":0,"after":0.2,"text":"三忙线额外定时充能：0秒 → 0.2秒","mode":"add","unit":"秒"}]},{"id":"pulse_3_5","level":3,"status":"重构测试稿","name":"早响一拍","text":"每天首次定时增压提前到第 4 秒；之后仍每 6 秒一次。","spec":{"first_pulse_time":4},"stat_info":{"first_pulse_time":{"label":"首次定时增压","unit":"秒","base":6,"mode":"min"}},"changes":[{"key":"first_pulse_time","label":"首次定时增压","before":6,"after":4,"text":"首次定时增压：6秒 → 4秒","mode":"min","unit":"秒"}]},{"id":"pulse_3_6","level":3,"status":"重构测试稿","name":"末班一拍","text":"正常营业最后 6.5 秒及加班期间，定时增压再充能 0.3 秒。","spec":{"late_pulse_charge":0.3},"stat_info":{"late_pulse_charge":{"label":"末段额外定时充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"late_pulse_charge","label":"末段额外定时充能","before":0,"after":0.3,"text":"末段额外定时充能：0秒 → 0.3秒","mode":"add","unit":"秒"}]},{"id":"pulse_6_1","level":6,"status":"重构测试稿","name":"强力增压","text":"定时增压赏金额外 +¥3。","spec":{"pulse_cash_add":3},"stat_info":{"pulse_cash_add":{"label":"定时增压赏金","base":4,"mode":"add","unit":"¥"}},"changes":[{"key":"pulse_cash_add","label":"定时增压赏金","before":4,"after":7,"text":"定时增压赏金：¥4 → ¥7","mode":"add","unit":"¥"}],"keystone":true},{"id":"pulse_6_2","level":6,"status":"重构测试稿","name":"节拍快推","text":"定时增压时，所有饮品再充能 0.25 秒。","spec":{"pulse_charge":0.25},"stat_info":{"pulse_charge":{"label":"每次定时充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"pulse_charge","label":"每次定时充能","before":0,"after":0.25,"text":"每次定时充能：0秒 → 0.25秒","mode":"add","unit":"秒"}]},{"id":"pulse_6_3","level":6,"status":"重构测试稿","name":"双线同拍","text":"同时至少 2 款饮品在做时，定时增压加速再延长 0.7 秒。","spec":{"two_line_pulse_haste":0.7},"stat_info":{"two_line_pulse_haste":{"label":"双忙线额外定时加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"two_line_pulse_haste","label":"双忙线额外定时加速","before":0,"after":0.7,"text":"双忙线额外定时加速：0秒 → 0.7秒","mode":"add","unit":"秒"}]},{"id":"pulse_6_4","level":6,"status":"重构测试稿","name":"三线合拍","text":"同时至少 3 款饮品在做时，定时增压再充能 0.35 秒。","spec":{"three_line_pulse_charge":0.35},"stat_info":{"three_line_pulse_charge":{"label":"三忙线额外定时充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"three_line_pulse_charge","label":"三忙线额外定时充能","before":0,"after":0.35,"text":"三忙线额外定时充能：0秒 → 0.35秒","mode":"add","unit":"秒"}]},{"id":"pulse_6_5","level":6,"status":"重构测试稿","name":"早响两拍","text":"每天首次定时增压提前到第 3 秒；之后仍每 6 秒一次。","spec":{"first_pulse_time":3},"stat_info":{"first_pulse_time":{"label":"首次定时增压","unit":"秒","base":6,"mode":"min"}},"changes":[{"key":"first_pulse_time","label":"首次定时增压","before":6,"after":3,"text":"首次定时增压：6秒 → 3秒","mode":"min","unit":"秒"}]},{"id":"pulse_6_6","level":6,"status":"重构测试稿","name":"末班快拍","text":"正常营业最后 6.5 秒及加班期间，定时增压再充能 0.5 秒。","spec":{"late_pulse_charge":0.5},"stat_info":{"late_pulse_charge":{"label":"末段额外定时充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"late_pulse_charge","label":"末段额外定时充能","before":0,"after":0.5,"text":"末段额外定时充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"pulse_9_1","level":9,"status":"重构测试稿","name":"爆浆喷泉","text":"定时增压赏金额外 +¥6，且全店加速 +0.8 秒。","spec":{"pulse_cash_add":6,"pulse_haste":0.8},"stat_info":{"pulse_cash_add":{"label":"定时增压赏金","base":4,"mode":"add","unit":"¥"},"pulse_haste":{"label":"每次定时加速","unit":"秒","base":1,"mode":"add"}},"changes":[{"key":"pulse_cash_add","label":"定时增压赏金","before":4,"after":10,"text":"定时增压赏金：¥4 → ¥10","mode":"add","unit":"¥"},{"key":"pulse_haste","label":"每次定时加速","before":1,"after":1.8,"text":"每次定时加速：1秒 → 1.8秒","mode":"add","unit":"秒"}],"keystone":true},{"id":"pulse_9_2","level":9,"status":"重构测试稿","name":"全店超压","text":"定时增压时全店再充能 0.4 秒；增压赏金再 +¥4。","spec":{"pulse_charge":0.4,"pulse_cash_add":4},"stat_info":{"pulse_charge":{"label":"每次定时充能","unit":"秒","base":0,"mode":"add"},"pulse_cash_add":{"label":"定时增压赏金","base":4,"mode":"add","unit":"¥"}},"changes":[{"key":"pulse_charge","label":"每次定时充能","before":0,"after":0.4,"text":"每次定时充能：0秒 → 0.4秒","mode":"add","unit":"秒"},{"key":"pulse_cash_add","label":"定时增压赏金","before":4,"after":8,"text":"定时增压赏金：¥4 → ¥8","mode":"add","unit":"¥"}],"keystone":true},{"id":"pulse_9_3","level":9,"status":"重构测试稿","name":"双线齐拍","text":"同时至少 2 款饮品在做时，定时增压加速再延长 1 秒。","spec":{"two_line_pulse_haste":1},"stat_info":{"two_line_pulse_haste":{"label":"双忙线额外定时加速","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"two_line_pulse_haste","label":"双忙线额外定时加速","before":0,"after":1,"text":"双忙线额外定时加速：0秒 → 1秒","mode":"add","unit":"秒"}]},{"id":"pulse_9_4","level":9,"status":"重构测试稿","name":"三线齐拍","text":"同时至少 3 款饮品在做时，定时增压再充能 0.5 秒。","spec":{"three_line_pulse_charge":0.5},"stat_info":{"three_line_pulse_charge":{"label":"三忙线额外定时充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"three_line_pulse_charge","label":"三忙线额外定时充能","before":0,"after":0.5,"text":"三忙线额外定时充能：0秒 → 0.5秒","mode":"add","unit":"秒"}]},{"id":"pulse_9_5","level":9,"status":"重构测试稿","name":"早响提前","text":"每天首次定时增压提前到第 2 秒；之后仍每 6 秒一次。","spec":{"first_pulse_time":2},"stat_info":{"first_pulse_time":{"label":"首次定时增压","unit":"秒","base":6,"mode":"min"}},"changes":[{"key":"first_pulse_time","label":"首次定时增压","before":6,"after":2,"text":"首次定时增压：6秒 → 2秒","mode":"min","unit":"秒"}]},{"id":"pulse_9_6","level":9,"status":"重构测试稿","name":"末班强拍","text":"正常营业最后 6.5 秒及加班期间，定时增压再充能 0.8 秒。","spec":{"late_pulse_charge":0.8},"stat_info":{"late_pulse_charge":{"label":"末段额外定时充能","unit":"秒","base":0,"mode":"add"}},"changes":[{"key":"late_pulse_charge","label":"末段额外定时充能","before":0,"after":0.8,"text":"末段额外定时充能：0秒 → 0.8秒","mode":"add","unit":"秒"}]}],"name":"定时增压器","stat_info":{"pulse_haste":{"label":"每次定时加速","unit":"秒","base":1,"mode":"add"},"pulse_charge":{"label":"每次定时充能","unit":"秒","base":0,"mode":"add"},"two_line_pulse_haste":{"label":"双忙线额外定时加速","unit":"秒","base":0,"mode":"add"},"three_line_pulse_charge":{"label":"三忙线额外定时充能","unit":"秒","base":0,"mode":"add"},"first_pulse_time":{"label":"第一次定时帮助","unit":"秒","base":6,"mode":"min"},"late_pulse_charge":{"label":"末段额外定时充能","unit":"秒","base":0,"mode":"add"}},"purchase_price":44,"ordinary_growth":[0.05,0.065,0.08,0.095,0.11,0.125,0.14,0.16,0.18],"ordinary_attribute":"全店制作效率（比例）","primary_trigger":"固定营业节拍","primary_reward":"全店同步加速","curve_status":"测试提案；与关键等级能力分开累计","original_name":"定时增压器","flavor":"准点响一次，比店长的开会通知靠谱。","art_brief":"圆形无数字钟盘与中央压鼓，环状波纹向外扩散；按时同步爆发。","art_path":"art/pulse-concept.png","art_status":"概念配图已生成，待用户审阅","keywords":["充能","加速"],"basic_topics":["orders","growth"]}]}; global.MINITOOL_FINGERPRINT = "e651a47134d449ca7a0064331050903ec5cf3584a3778657236403588a9ec503"; }(typeof window !== 'undefined' ? window : globalThis));
(function (root) {
  'use strict';
  var catalog = root.MINITOOL_CATALOG, CAT = {}, upgrades = {}, INFO = {};
  catalog.cards.forEach(function (card) {
    CAT[card.id] = card; INFO[card.id] = {};
    card.upgrades.forEach(function (u) {
      upgrades[u.id] = {card: card.id, upgrade: u};
      Object.keys(u.stat_info).forEach(function (key) { INFO[card.id][key] = u.stat_info[key]; });
    });
  });
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function round_seconds(value) { return Math.floor(value + 0.5 + 1e-9); }
  // Explicit serializable RNG. Random tapes are solely for Python differential QA.
  function Rng(seed) { this.state = (Math.abs(Math.floor(Number(seed) || 1)) % 2147483646) + 1; this.tape = null; this.tapeIndex = 0; }
  Rng.prototype.random = function () {
    if (this.tape) {
      if (this.tapeIndex >= this.tape.length) throw Error('Differential random tape exhausted');
      return this.tape[this.tapeIndex++];
    }
    this.state = (this.state * 48271) % 2147483647;
    return this.state / 2147483647;
  };
  Rng.prototype.int = function (max) { return Math.floor(this.random() * max); };
  Rng.prototype.randrange = function (max) { return this.int(max); };
  Rng.prototype.randint = function (low, high) { return low + this.int(high - low + 1); };
  Rng.prototype.choice = function (values) { if (!values.length) throw Error('Empty random choice'); return values[this.int(values.length)]; };
  Rng.prototype.weighted = function (values, weights) {
    var sum = weights.reduce(function (n, w) { return n + w; }, 0), roll = this.random() * sum;
    for (var i = 0; i < weights.length; i += 1) { roll -= weights[i]; if (roll < 0) return values[i]; }
    return values[values.length - 1];
  };
  Rng.prototype.choices = function (values, weights, count) {
    var result = []; for (var i = 0; i < (count || 1); i += 1) result.push(this.weighted(values, weights)); return result;
  };
  Rng.prototype.sample = function (values, count) { var pool = values.slice(), out = []; while (pool.length && out.length < count) out.push(pool.splice(this.int(pool.length), 1)[0]); return out; };
  Rng.prototype.toJSON = function () { return {state: this.state, tape: this.tape, tapeIndex: this.tapeIndex}; };
  Rng.fromJSON = function (payload) { var rng = new Rng(1); rng.state = payload.state; rng.tape = payload.tape || null; rng.tapeIndex = payload.tapeIndex || 0; return rng; };
  function parameters(selected) {
    var grouped = {};
    selected.forEach(function(uid) { if (!upgrades[uid]) throw Error('Unknown upgrade: ' + uid); });
    selected.slice().sort(function (a, b) { return upgrades[a].upgrade.level - upgrades[b].upgrade.level; }).forEach(function (uid) {
      var entry = upgrades[uid]; if (!entry) throw Error('Unknown upgrade: ' + uid);
      var u = entry.upgrade, p = grouped[entry.card] || (grouped[entry.card] = {});
      Object.keys(u.spec).forEach(function (key) {
        var info = INFO[entry.card][key], base = Object.prototype.hasOwnProperty.call(p, key) ? p[key] : info.base;
        if (info.mode === 'min') p[key] = Math.min(base, u.spec[key]);
        else if (info.mode === 'max') p[key] = Math.max(base, u.spec[key]);
        else if (info.mode === 'mult') p[key] = (Object.prototype.hasOwnProperty.call(p, key) ? p[key] : info.base) * u.spec[key];
        else p[key] = (p[key] || 0) + u.spec[key];
      });
    });
    return grouped;
  }
  function effective_value(cid, key, params) {
    var info = INFO[cid][key], has = Object.prototype.hasOwnProperty.call(params, key);
    var value = info.mode === 'add' ? info.base + (params[key] || 0) : (has ? params[key] : info.base);
    if (key === 'time_mult') value = Math.max(0.5, value);
    if (key === 'open_prep' || key === 'fruit_open_prep') value = Math.min(5, value);
    if (info.unit === '%' && /chance|refer|addon/.test(key)) value = Math.min(1, value);
    return value;
  }
  function preview_changes(cid, selected, uid) {
    var entry = upgrades[uid]; if (!entry || entry.card !== cid) throw Error('Unknown upgrade');
    var lower = selected.filter(function (id) { return upgrades[id].card === cid && upgrades[id].upgrade.level < entry.upgrade.level; });
    var before = parameters(lower)[cid] || {}, after = parameters(lower.concat([uid]))[cid] || {};
    return Object.keys(entry.upgrade.spec).map(function (key) { var info = clone(INFO[cid][key]); info.key = key; info.before = effective_value(cid, key, before); info.after = effective_value(cid, key, after); return info; });
  }
  var COUNTS = [7,8,10,11,14,16,18,20,22,24,26,28,30,32,34,36];
  var RENTS = {4:240,8:980,12:3300,16:8800};
  var LEVEL_PRICE_MULTS = [1.0,1.2,1.5,2.0,2.6,3.4,4.5,6.0,8.0];
  var INTEREST_RATE = 0.05;
  var INTEREST_CAP = 100;
  function market_for(day, focus) {
    var main = day <= 4 ? [0.65,0.58,0.5,0.45][day-1] : 0.5;
    var weights = [(1-main)/2,(1-main)/2,(1-main)/2]; weights[focus] = main;
    return {line_weights: weights, grade_range: day < 3 ? [1,1] : day <= 4 ? [2,3] : day <= 8 ? [3,5] : day <= 12 ? [5,8] : [9,12], cup_weights: day === 1 ? [0.92,0.08,0] : day <= 3 ? [0.8,0.18,0.02] : day <= 8 ? [0.6,0.3,0.1] : [0.5,0.35,0.15], arrival_gap: 0.25, student_share: 0.3};
  }
  var specKeys = {};
  Object.keys(upgrades).forEach(function(uid) { Object.keys(upgrades[uid].upgrade.spec).forEach(function(key) { specKeys[key] = true; }); });
  root.MinitoolRules = {CAT: CAT, INFO: INFO, upgrades: upgrades, parameters: parameters, preview_changes: preview_changes, effective_value: effective_value, round_seconds: round_seconds, clone: clone, Rng: Rng, RATING_BONUS: {normal:0,satisfied:1,perfect:2}, market_for: market_for, constants: {KINDS:['饮品','员工','设备'], CAPS:[null,[1,1,1],[2,1,1],[2,2,1],[3,2,2],[4,3,2],[4,3,3]], EXPAND:[0,0,50,80,150,250,360], COUNTS:COUNTS, RENTS:RENTS, LEVEL_PRICE_MULTS:LEVEL_PRICE_MULTS, INTEREST_RATE:INTEREST_RATE, INTEREST_CAP:INTEREST_CAP, SUPPORTED_SPEC_KEYS:Object.keys(specKeys).sort()}};
}(typeof window !== 'undefined' ? window : globalThis));

(function (root) {
  'use strict';

  var RELICS = [
    {
      id: 'haste_mint',
      name: '极速印钞机',
      tag: '加速流',
      color: '#ff9d2e',
      summary: '加速中出杯每杯额外 +¥1.5，且 20% 概率暴击（本杯杯价 ×1.5）。'
    },
    {
      id: 'bulk_feast',
      name: '大单狂潮',
      tag: '大单流',
      color: '#f26b4e',
      summary: '2 杯及以上订单，每多 1 杯，整单杯价总和 +25%。'
    },
    {
      id: 'perfect_bell',
      name: '完美金铃',
      tag: '好评流',
      color: '#ffd452',
      summary: '「完美」基础小费升为 ¥6（原 ¥2），且「完美」交单时为全店制作中饮品充能 0.3 秒。'
    },
    {
      id: 'fruit_vault',
      name: '鲜果冷库',
      tag: '果茶流',
      color: '#9b6bff',
      summary: '果茶备料上限 +2（3→5），且每日打烊后保留全部备料到次日。'
    },
    {
      id: 'refresh_gold',
      name: '进货回扣',
      tag: '经济流',
      color: '#34b37e',
      summary: '获得后每次商店刷新（含免费刷新），本局所有饮品每杯杯价永久 +¥0.5（上限 +¥6）。'
    },
    {
      id: 'overtime_neon',
      name: '深夜霓虹灯',
      tag: '加班流',
      color: '#5a6bff',
      summary: '打烊加班时长 +4 秒，且加班期间交单整单收入 ×1.5。'
    },
    {
      id: 'house_special',
      name: '霸王招牌',
      tag: '专精流',
      color: '#ff70a6',
      summary: '跨品类改点的顾客直接视为品类吻合（等级达标即得「完美」），且该单整单收入 +20%。'
    },
    {
      id: 'turbo_gear',
      name: '涡轮增压',
      tag: '设备流',
      color: '#4ea8ff',
      summary: '所有设备触发的「充能」与「加速」效果 +60%，且全店效率额外 +8%。'
    },
    {
      id: 'vip_tip',
      name: '熟客打赏罐',
      tag: '好评流',
      color: '#ffbe3d',
      summary: '「满意 / 完美」评价额外获得 12% 整单小费（向上取整），且顾客等级要求 -1。'
    },
    {
      id: 'quick_open',
      name: '开门红礼炮',
      tag: '快手流',
      color: '#ff5c5c',
      summary: '每天前 5 位下单顾客的第一杯开做充能 +1.2 秒，并获得 2.0 秒加速。'
    },
    {
      id: 'bargain_badge',
      name: '进货贵宾卡',
      tag: '经济流',
      color: '#2abf9e',
      summary: '商店所有卡牌永久 8 折，每日免费刷新次数 +1。'
    },
    {
      id: 'twin_cup',
      name: '买一送半',
      tag: '大单流',
      color: '#e67e22',
      summary: '单杯订单有 35% 概率升为 2 杯，且该单每杯开做充能 +0.7 秒。'
    }
  ];

  var BY_ID = {};
  RELICS.forEach(function (r) { BY_ID[r.id] = r; });

  function get(id) { return BY_ID[id] || null; }

  function rollChoices(owned, rng, count) {
    var ownedSet = {};
    (owned || []).forEach(function (id) { ownedSet[id] = true; });
    var pool = RELICS.filter(function (r) { return !ownedSet[r.id]; }).map(function (r) { return r.id; });
    return rng.sample(pool, Math.min(count || 3, pool.length));
  }

  root.MinitoolRelics = {
    LIST: RELICS,
    BY_ID: BY_ID,
    get: get,
    rollChoices: rollChoices
  };
}(typeof window !== 'undefined' ? window : globalThis));

(function (root) {
  'use strict';

  var OPENING_EVENT = {
    id: 'opening_day',
    name: '新店试营业',
    badge: '开张大吉',
    icon: '🎉',
    tone: 'good',
    summary: '街坊们来尝鲜，节奏平稳，先买下你的第一杯招牌茶。',
    shopMult: 1
  };

  var DAILY_EVENTS = [
    {
      id: 'group_buy',
      name: '午休团购潮',
      badge: '大单奇遇',
      icon: '📦',
      tone: 'wild',
      summary: '客流 -25%，但全员下单 2～3 杯大单！',
      demandMult: 0.75,
      cupWeights: [0, 0.45, 0.55]
    },
    {
      id: 'morning_rush',
      name: '赶时间早高峰',
      badge: '疾风奇遇',
      icon: '⚡',
      tone: 'wild',
      summary: '营业缩短 4 秒，但全店制作效率 +35%，多为单杯订单！',
      limitDelta: -4,
      efficiencyAdd: 0.35,
      cupWeights: [0.85, 0.15, 0]
    },
    {
      id: 'food_blogger',
      name: '网红探店日',
      badge: '好评奇遇',
      icon: '📸',
      tone: 'wild',
      summary: '顾客等级要求 +1，但「完美」订单小费 ×2！',
      gradeAdd: 1,
      perfectTipMult: 2
    },
    {
      id: 'wholesale_sale',
      name: '批发特卖日',
      badge: '抄底奇遇',
      icon: '🏷️',
      tone: 'good',
      summary: '今日货架全卡 7 折，但营业收入 ×0.85。',
      shopMult: 0.7,
      incomeMult: 0.85
    },
    {
      id: 'student_wave',
      name: '放学学生潮',
      badge: '客流奇遇',
      icon: '🎒',
      tone: 'good',
      summary: '客流 +20%，且 80% 顾客为学生！',
      demandMult: 1.2,
      studentShare: 0.8
    },
    {
      id: 'milk_craze',
      name: '奶茶狂热日',
      badge: '奶茶奇遇',
      icon: '🧋',
      tone: 'good',
      summary: '70% 顾客想喝奶茶，奶茶每杯杯价额外 +¥2！',
      lineWeights: [0.15, 0.70, 0.15],
      milkCupBonus: 2
    },
    {
      id: 'fresh_breeze',
      name: '清爽果茶节',
      badge: '果香奇遇',
      icon: '🍋',
      tone: 'good',
      summary: '60% 顾客想喝果茶，果茶开张自带 +2 份备料！',
      lineWeights: [0.25, 0.15, 0.60],
      fruitOpenPrep: 2
    },
    {
      id: 'calm_street',
      name: '暖阳街角日',
      badge: '好天气',
      icon: '☀️',
      tone: 'good',
      summary: '阳光正好，今日营业时间额外 +2 秒。',
      limitDelta: 2
    }
  ];

  var BOSS_EVENTS = [
    {
      id: 'boss_inspector',
      name: '食评家抽查',
      badge: '房租大考',
      icon: '🧐',
      tone: 'boss',
      summary: '大考：全员等级要求 +1；每笔「完美」评价整单收入 +25%！',
      gradeAdd: 1,
      perfectOrderMult: 1.25
    },
    {
      id: 'boss_rush_hour',
      name: '爆单高峰考',
      badge: '房租大考',
      icon: '🔥',
      tone: 'boss',
      summary: '大考：客流 +30% 且进店极快；今日完成单数达标额外奖当期房租 20%！',
      demandMult: 1.3,
      arrivalGap: 0.15,
      rushGoalRatio: 1.05,
      rushRentRatio: 0.20
    },
    {
      id: 'boss_big_orders',
      name: '团建大单考',
      badge: '房租大考',
      icon: '🏢',
      tone: 'boss',
      summary: '大考：多杯大单暴增；今日零漏单零超时额外奖当期房租 22%！',
      cupWeights: [0.10, 0.50, 0.40],
      cleanRentRatio: 0.22
    },
    {
      id: 'boss_picky_flavor',
      name: '挑嘴美食节',
      badge: '房租大考',
      icon: '🍽️',
      tone: 'boss',
      summary: '大考：普通评价整单收入 -20%，但满意 / 完美整单收入 +22%！',
      normalOrderMult: 0.80,
      goodOrderMult: 1.22
    }
  ];

  var BY_ID = {};
  BY_ID[OPENING_EVENT.id] = OPENING_EVENT;
  DAILY_EVENTS.forEach(function (e) { BY_ID[e.id] = e; });
  BOSS_EVENTS.forEach(function (e) { BY_ID[e.id] = e; });

  function get(id) { return BY_ID[id] || OPENING_EVENT; }

  function rollDaily(prevId, rng) {
    var pool = DAILY_EVENTS.filter(function (e) { return e.id !== prevId; });
    return rng.choice(pool).id;
  }

  function rollBoss(usedIds, rng) {
    var used = {};
    (usedIds || []).forEach(function (id) { used[id] = true; });
    var pool = BOSS_EVENTS.filter(function (e) { return !used[e.id]; });
    if (!pool.length) pool = BOSS_EVENTS.slice();
    return rng.choice(pool).id;
  }

  root.MinitoolEvents = {
    OPENING: OPENING_EVENT,
    DAILY: DAILY_EVENTS,
    BOSS: BOSS_EVENTS,
    BY_ID: BY_ID,
    get: get,
    rollDaily: rollDaily,
    rollBoss: rollBoss
  };
}(typeof window !== 'undefined' ? window : globalThis));

(function (root) {
  'use strict';
  var R = root.MinitoolRules;
  var CAT = R.CAT;
  var DT = 0.025;
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function own(obj, key, fallback) { return Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : fallback; }
  function values(obj) { return Object.keys(obj).map(function (key) { return obj[key]; }); }
  function truth(value) { return Array.isArray(value) ? value.length > 0 : !!value; }
  function remaining(line) { return line.orders.reduce(function (n, order) { return n + order.cups - order.done; }, 0); }
  function attachLine(line) {
    Object.defineProperty(line, 'remaining', { configurable: true, enumerable: false, get: function () { return remaining(this); } });
    return line;
  }
  function makeLine(id, level) {
    return attachLine({ id: id, level: level, orders: [], work: 0, haste: 0, idle: 0, ready: 0, prep: 0,
      sugar_progress: 0, sugar: 0, syrup_cup: false, duration: 0, cup_bonus: 0, pending_aroma: false, counters: {}, flags: {} });
  }
  function makeOrder(customer, id, quality) {
    return { customer: customer, drink: id, cups: customer.cups, done: 0, amount: 0, quality: quality,
      addon: '', devices: new Set(), mixed: false, flags: {} };
  }
  function randoms(rng) {
    var out = [];
    for (var i = 0; i < 8; i += 1) out.push(rng.random());
    return out;
  }
  function Sim(options) {
    options = options || {};
    var drinks = options.drinks || [];
    var staff = options.staff || [];
    var equipment = options.equipment || [];
    var level = options.level === undefined ? 1 : options.level;
    var days_carry = R.round_seconds(options.days_carry || 0);
    var selected = options.selected || [];
    this.catalog = CAT;
    this.card_levels = options.levels || {};
    this.relics = options.relics ? options.relics.slice() : [];
    this.relicSet = {};
    this.relics.forEach(function (id) { this.relicSet[id] = true; }, this);
    this.refresh_count = options.refresh_count || 0;
    this.refresh_gold_count = options.refresh_gold_count !== undefined ? options.refresh_gold_count : this.refresh_count;
    this.event = options.event || null;
    this.ev = this.event;
    var baseMarket = clone(options.market || {});
    if (this.ev) {
      if (this.ev.cupWeights) baseMarket.cup_weights = this.ev.cupWeights.slice();
      if (this.ev.lineWeights) baseMarket.line_weights = this.ev.lineWeights.slice();
      if (this.ev.studentShare !== undefined) baseMarket.student_share = this.ev.studentShare;
      if (this.ev.arrivalGap !== undefined) baseMarket.arrival_gap = this.ev.arrivalGap;
    }
    this.market = baseMarket;
    this.isolate_market = options.isolate_market === undefined ? true : options.isolate_market;
    this.params = R.parameters(selected);
    this.keyword_trace = [];
    this.events = [];
    this.event_seq = 0;
    var nodes = {};
    var available = drinks.concat(staff, equipment);
    selected.forEach(function (uid) {
      var parts = uid.split('_'), tier = Number(parts[parts.length - 2]);
      var cid = parts.slice(0, -2).join('_');
      if (!CAT[cid] || available.indexOf(cid) < 0 || tier > own(this.card_levels, cid, level)) throw new Error('choice unavailable: ' + uid);
      var node = cid + '_' + tier;
      if (nodes[node]) throw new Error('multiple choices for one level');
      nodes[node] = true;
    }, this);
    this.lines = {};
    drinks.forEach(function (id) { this.lines[id] = makeLine(id, own(this.card_levels, id, level)); }, this);
    this.staff = staff.slice();
    this.equipment = equipment.slice();
    this.level = level;
    this.scene = options.scene || 'mixed';
    this.rng = new R.Rng(options.seed || 0);
    this.time = 0;
    var limitDelta = this.ev && this.ev.limitDelta ? this.ev.limitDelta : 0;
    this.limit = Math.max(12, 20 + limitDelta) + days_carry + staff.reduce(function (n, id) { return n + CAT[id].ordinary_growth[own(this.card_levels, id, level) - 1]; }.bind(this), 0);
    this.efficiency = (this.hasRelic('turbo_gear') ? 0.08 : 0) + (this.ev && this.ev.efficiencyAdd ? this.ev.efficiencyAdd : 0) + equipment.reduce(function (n, id) { return n + CAT[id].ordinary_growth[own(this.card_levels, id, level) - 1]; }.bind(this), 0);
    this.customers = [];
    this.processed = 0;
    this.receipts = [];
    this.stats = { cups: 0, orders: 0, income: 0, failed: 0, perfect: 0, recommended: 0, addons: 0, charge: 0, haste: 0, proc: 0, max_depth: 0, mixer: 0, closing_income: 0 };
    this.finished = false;
    this.batch_depth = 0;
    this.flushing = false;
    this.pending = {};
    this.next_pulse = 6;
    this.added = 0;
    this.day = options.day || 1;
    this.rent = options.rent || 0;
    this.base_demand = options.base_demand || (options.demand === undefined ? 18 : options.demand);
    this.starter_summons = 0;
    this.link_combo = 0;
    this.link_combo_at = -100;
    this.staff_init(days_carry);
    var baseDemand = options.demand === undefined ? 18 : options.demand;
    if (this.ev && this.ev.demandMult) baseDemand = Math.max(3, Math.round(baseDemand * this.ev.demandMult));
    if (options.customers) this.customers = clone(options.customers);
    else this.make_market(baseDemand);
    if (options.random_tape) { this.rng.tape = options.random_tape.slice(); this.rng.tape_index = 0; this.rng.tapeIndex = 0; }
    if (staff.indexOf('promoter') >= 0) {
      var promoterLv = own(this.card_levels, 'promoter', level);
      var openGuests = 2 + Math.floor(promoterLv / 3) + Math.trunc(this.sp('promoter', 'open_guests'));
      for (var i = 0; i < openGuests; i += 1) this.add_customer('promoter');
    }
    values(this.lines).forEach(function (line) {
      if (staff.indexOf('prep') >= 0 && CAT[line.id].line === '果茶') {
        line.prep = 2 + this.sp('prep', 'fruit_open_prep');
        if (this.sp('prep', 'all_fruit_full')) line.prep = this.cap(line);
      }
      if (this.ev && this.ev.fruitOpenPrep && CAT[line.id].line === '果茶') {
        line.prep = Math.min(this.cap(line), line.prep + this.ev.fruitOpenPrep);
      }
      line.prep = Math.min(this.cap(line), line.prep + own(options.prep_carry || {}, line.id, 0));
      line.prep = Math.min(this.cap(line), line.prep + this.p(line, 'open_prep'));
      if (this.p(line, 'open_full_prep')) line.prep = this.cap(line);
      line.sugar_progress = Math.trunc(this.p(line, 'open_sugar_progress'));
      if (line.id === 'brown') {
        var portions = Math.floor(line.sugar_progress / 3);
        line.sugar_progress %= 3;
        line.sugar = Math.min(2, portions) * Math.trunc(this.p(line, 'syrup_uses', 1));
      }
    }, this);
    this.gear_init();
  }
  var P = Sim.prototype;
  P.hasRelic = function (id) { return !!(this.relicSet && this.relicSet[id]); };
  P.p = function (line, key, fallback) { return own(this.params[line.id] || {}, key, fallback === undefined ? 0 : fallback); };
  P.cap = function (line) { return 3 + (this.hasRelic('fruit_vault') ? 2 : 0) + Math.trunc(this.p(line, 'prep_cap')); };
  P.is_full_prep = function (line) { return line.prep >= Math.min(3, this.cap(line)); };
  P.gain_prep = function (line, amount) {
    var overflow = Math.max(0, line.prep + amount - this.cap(line));
    line.prep = Math.min(this.cap(line), line.prep + amount);
    this.staff_redirect(line, overflow);
    return overflow;
  };
  P.extra_quality = function (customer, line, cups) {
    var bonus = (line.id === 'osmanthus' ? 2 : 0) + this.p(line, 'quality_add');
    if (cups > 1) bonus += this.p(line, 'multi_quality');
    if (!line.counters.admitted) bonus += this.p(line, 'first_quality');
    if (!line.orders.length && line.idle >= 3) bonus += this.p(line, 'idle_quality');
    return bonus;
  };
  P.make_market = function (n) {
    var choices = this.scene === 'orchard' ? ['果茶'] : ['纯茶', '奶茶', '果茶'];
    if (this.isolate_market && Object.keys(this.lines).length === 1) choices = [CAT[Object.keys(this.lines)[0]].line];
    for (var i = 0; i < n; i += 1) {
      var r = randoms(this.rng);
      var cups = this.scene === 'single' || this.scene === 'sparse' ? 1 : this.scene === 'bulk' ? 3 : 1 + (r[0] > .55 ? 1 : 0) + (r[0] > .88 ? 1 : 0);
      var arrival = this.scene === 'sparse' ? i * 2.5 : this.scene === 'waves' ? Math.floor(i / 3) * 7 : i * .25;
      var grade = this.scene === 'quality' ? this.level + 1 + (r[1] > .5 ? 1 : 0) : Math.max(1, this.level - Math.trunc(r[1] * 4));
      var line = choices[Math.min(choices.length - 1, Math.trunc(r[2] * choices.length))];
      if (this.scene === 'gap' && r[2] > .7) line = '未覆盖产品线';
      var customer = { id: i, arrival: arrival, cups: cups, line: line, grade: grade, student: r[3] < (this.scene === 'campus' ? .65 : .3), milk: r[4] < .5, rolls: r, source: '', handled: false };
      this.customers.push(this.market_override(customer, r, i));
    }
  };
  P.weighted_pick = function (items, weights, roll) {
    var threshold = 0;
    for (var i = 0; i < Math.min(items.length, weights.length); i += 1) { threshold += weights[i]; if (roll < threshold) return items[i]; }
    return items[items.length - 1];
  };
  Sim.weighted_pick = P.weighted_pick;
  P.market_override = function (customer, rolls, index) {
    var market = this.market;
    if (market.line_weights) customer.line = this.weighted_pick(['纯茶', '奶茶', '果茶'], market.line_weights, rolls[2]);
    if (market.cup_weights) customer.cups = this.weighted_pick([1, 2, 3], market.cup_weights, rolls[0]);
    if (market.grade_range) { var low = market.grade_range[0], high = market.grade_range[1]; customer.grade = low + Math.min(high - low, Math.trunc(rolls[1] * (high - low + 1))); }
    if (market.student_share !== undefined) customer.student = customer.source === 'student' || rolls[3] < market.student_share;
    if (index !== undefined && market.arrival_gap !== undefined) customer.arrival = index * market.arrival_gap;
    return customer;
  };
  P.add_customer = function (source) {
    this.added += 1;
    var r = randoms(this.rng);
    var choices = this.scene === 'orchard' ? ['果茶'] : ['纯茶', '奶茶', '果茶'];
    if (this.isolate_market && Object.keys(this.lines).length === 1) choices = [CAT[Object.keys(this.lines)[0]].line];
    var cups = this.scene === 'single' || this.scene === 'sparse' ? 1 : this.scene === 'bulk' ? 3 : 1 + (r[0] > .55 ? 1 : 0) + (r[0] > .88 ? 1 : 0);
    var grade = this.scene === 'quality' ? this.level + 1 + (r[1] > .5 ? 1 : 0) : Math.max(1, this.level - Math.trunc(r[1] * 4));
    var customer = { id: 1000 + this.added, arrival: 0, cups: cups, line: choices[Math.trunc(r[2] * choices.length)], grade: grade,
      student: source === 'student' || r[3] < (this.scene === 'campus' ? .65 : .3), rolls: r, source: source, handled: false };
    this.customers.push(this.market_override(customer, r));
  };
  P.add_single_customer = function (source) {
    this.added += 1;
    var r = randoms(this.rng);
    var choices = this.scene === 'orchard' ? ['果茶'] : ['纯茶', '奶茶', '果茶'];
    if (this.isolate_market && Object.keys(this.lines).length === 1) choices = [CAT[Object.keys(this.lines)[0]].line];
    var grade = this.scene === 'quality' ? this.level + 1 + (r[1] > .5 ? 1 : 0) : Math.max(1, this.level - Math.trunc(r[1] * 4));
    var customer = { id: 1000 + this.added, arrival: this.time, cups: 1, line: choices[Math.trunc(r[2] * choices.length)], grade: grade,
      student: source === 'student' || r[3] < (this.scene === 'campus' ? .65 : .3), rolls: r, source: source, handled: false };
    this.market_override(customer, r);
    customer.cups = 1;
    customer.arrival = this.time;
    this.customers.push(customer);
  };
  P.windowCap = function () { return Math.max(5, Object.keys(this.lines).length * 3); };
  P.active = function () { return values(this.lines).reduce(function (sum, line) { return sum + line.orders.length; }, 0); };
  P.busy = function () {
    return values(this.lines).filter(function (line) { return line.orders.length; }).sort(function (a, b) {
      return a.orders[0].customer.id - b.orders[0].customer.id || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    });
  };
  P.rating = function (customer, line, cups) {
    var grade = line.level + this.extra_quality(customer, line, cups === undefined ? customer.cups : cups) + this.staff_quality(customer);
    var pass_grade = grade >= this.required_grade(customer);
    var pass_line = CAT[line.id].line === customer.line || this.hasRelic('house_special');
    return pass_grade && pass_line ? 'perfect' : pass_grade || pass_line ? 'satisfied' : 'normal';
  };
  P.fill = function () {
    if (this.time >= this.normal_limit) return;
    var winCap = this.windowCap();
    var rank = { normal: 0, satisfied: 1, perfect: 2 };
    for (var idx = 0; idx < this.customers.length; idx += 1) {
      if (this.active() >= winCap) break;
      var customer = this.customers[idx];
      if (customer.handled) continue;
      if (customer.arrival > this.time + 1e-8) continue;
      var sameLine = values(this.lines).filter(function (line) { return CAT[line.id].line === customer.line; });
      var redirected = sameLine.length === 0;
      var candidates = redirected ? values(this.lines) : sameLine;
      if (!candidates.length) continue;
      // Per-line queue cap (3 orders/line) so one slow line never starves idle drinks
      var open = candidates.filter(function (l) { return l.orders.length < 3; });
      if (!open.length) continue;
      var scores = open.map(function (l) { return { line: l, score: rank[this.rating(customer, l)] }; }, this);
      var best = scores.reduce(function (m, x) { return Math.max(m, x.score); }, -1);
      var pool = scores.filter(function (x) { return x.score === best; }).map(function (x) { return x.line; });
      // Load-balance to an idle same-line drink within 1 rating tier if all best-rated are busy (2+)
      if (pool.every(function (l) { return l.orders.length >= 2; })) {
        var idleNear = scores.filter(function (x) { return x.line.orders.length === 0 && x.score >= best - 1; }).map(function (x) { return x.line; });
        if (idleNear.length) pool = idleNear;
      }
      var minRem = pool.reduce(function (m, l) { return Math.min(m, l.remaining); }, Infinity);
      var tied = pool.filter(function (l) { return l.remaining === minRem; });
      var line = tied[Math.min(tied.length - 1, Math.trunc(customer.rolls[6] * tied.length))];
      customer.handled = true;
      this.processed += 1;
      if (redirected) this.stats.recommended += 1;
      var order = makeOrder(customer, line.id, this.rating(customer, line));
      if (redirected) order.flags.redirected = true;
      this.staff_addon(customer, order);
      order.quality = this.rating(customer, line, order.cups);
      order.flags.first = !line.counters.admitted;
      order.flags.idle = line.idle >= 3 && !line.orders.length;
      order.eff_grade = line.level + this.extra_quality(customer, line, order.cups) + this.staff_quality(customer);
      order.flags.virtual_quality = line.level < this.required_grade(customer) && this.required_grade(customer) <= order.eff_grade;
      line.counters.admitted = (line.counters.admitted || 0) + 1;
      this.staff_admitted(line, order);
      var empty = !line.orders.length;
      line.orders.push(order);
      if (empty) this.start(line, new Set(), true);
      this.gear_arrival(line, !empty, new Set());
      if (line.remaining >= 3 && !line.flags.queue_proc) {
        line.flags.queue_proc = true;
        this.effect(line, 'haste', this.p(line, 'queue_first_haste'), line.id, new Set());
        this.effect(line, 'charge', this.p(line, 'queue_first_charge'), line.id, new Set());
      }
    }
  };
  P.push_event = function (evt) {
    this.event_seq = (this.event_seq || 0) + 1;
    evt.seq = this.event_seq;
    this.events.push(evt);
    if (this.events.length > 100) this.events = this.events.slice(-100);
  };
  P.effect = function (line, kind, value, source, ancestors, meta) {
    if (!line.orders.length || ancestors.has(source) || value <= 0) return;
    this.batch_depth += 1;
    var path = new Set(ancestors); path.add(source);
    value = this.gear_modify(line, kind, value, source, ancestors);
    if (this.hasRelic('turbo_gear') && CAT[source] && CAT[source].kind === '设备') value *= 1.6;
    if (kind === 'charge' && source !== line.id && line.haste > 0) value *= 1 + this.p(line, 'hasted_charge_bonus');
    var evt = { at: this.time, source: source, target: line.id, kind: kind, value: value };
    if (meta && meta.prepSpent > 0) evt.prepSpent = meta.prepSpent;
    if (meta && meta.coldBrew) evt.coldBrew = true;
    this.push_event(evt);
    this.stats.proc += 1;
    this.stats.max_depth = Math.max(this.stats.max_depth, path.size);
    if (kind === 'charge') { line.work += value; this.stats.charge += value; }
    else { line.haste += value; this.stats.haste += value; if (value >= 0.25) line.flags.cup_was_hasted = true; }
    this.gear_react(line, kind, value, source, path);
    if (!this.pending[line.id]) this.pending[line.id] = new Set();
    path.forEach(function (id) { this.pending[line.id].add(id); }, this);
    this.batch_depth -= 1;
    this.flush();
  };
  P.flush = function () {
    if (this.batch_depth || this.flushing) return;
    this.flushing = true;
    var count = 0;
    try {
      while (Object.keys(this.pending).length) {
        var ids = Object.keys(this.pending), cid = ids[ids.length - 1], path = this.pending[cid];
        delete this.pending[cid];
        this.drain(this.lines[cid], path);
        count += 1;
        if (count > 10000) throw new Error('event queue failed to terminate');
      }
    } finally { this.flushing = false; }
  };
  P.start = function (line, ancestors, from_idle) {
    if (!line.orders.length) return;
    this.batch_depth += 1;
    var order = line.orders[0];
    line.flags.cup_hasted_time = 0;
    line.flags.cup_was_hasted = line.haste > 0;
    line.flags.cold_brew_cup = false;
    var free_syrup = line.id === 'brown' && this.p(line, 'open_syrup_cup') && !line.counters.started;
    line.syrup_cup = !!(line.id === 'brown' && (line.sugar > 0 || free_syrup));
    if (line.syrup_cup) { if (!free_syrup) line.sugar -= 1; line.counters.syrup_started = (line.counters.syrup_started || 0) + 1; }
    line.cup_bonus = line.id === 'jasmine' && line.pending_aroma && order.done === 0
      ? Math.max(3, Math.round(CAT.jasmine.ordinary_growth[line.level - 1] * (0.25 + this.p(line, 'aroma_mult')))) + this.p(line, 'aroma_price')
      : 0;
    line.counters.started = (line.counters.started || 0) + 1;
    if (line.id === 'jasmine' && order.done === 0) line.pending_aroma = false;
    var lemon = line.id === 'lemon' && line.prep >= this.p(line, 'spend_threshold', 3);
    var lemonCost = 0;
    line.flags.spent_this_cup = lemon;
    if (lemon) {
      lemonCost = this.p(line, 'spend_cost', Math.max(1, 2 - this.p(line, 'spend_reduction')));
      line.prep = Math.max(0, line.prep - lemonCost); order.flags.spent = true; line.counters.spent = (line.counters.spent || 0) + 1;
    }
    line.flags.full_at_start = this.is_full_prep(line);
    var prep_factor = CAT[line.id].line === '果茶' ? Math.max(0.15, 1 - line.prep * (.1 + this.p(line, 'prep_reduction'))) : 1;
    line.duration = CAT[line.id].seconds * prep_factor / (1 + this.efficiency) * this.p(line, 'time_mult', 1);
    if (line.id === 'tangerine' && order.done === order.cups - 1) this.effect(line, 'charge', .6 + this.p(line, 'tail_charge'), 'tangerine', ancestors);
    var charge = 0, haste = 0;
    if (lemon) {
      var amount = 1.5 + this.p(line, 'spend_charge');
      if (line.counters.spent === 1) amount += this.p(line, 'first_spend_charge');
      this.effect(line, 'charge', amount, 'lemon', ancestors, { prepSpent: lemonCost });
      haste = this.p(line, 'spend_haste') + (order.cups > 1 ? this.p(line, 'spend_multi_haste') : 0) + (line.orders.length > 1 ? this.p(line, 'spend_queued_haste') : 0);
      this.effect(line, 'haste', haste, 'lemon', ancestors);
      this.busy().slice().forEach(function (other) { if (other.id !== line.id) this.effect(other, 'charge', this.p(line, 'spend_other_charge'), 'lemon', ancestors); }, this);
    }
    charge = 0; haste = 0;
    if (order.done === 0) {
      charge += this.p(line, 'start_order_charge'); haste += this.p(line, 'start_order_haste');
      if (order.cups > 1) { charge += this.p(line, 'multi_first_charge'); haste += this.p(line, 'multi_first_haste'); }
      if (line.prep >= 2) charge += this.p(line, 'two_prep_first_charge');
      if (line.flags.full_at_start) charge += this.p(line, 'full_prep_first_charge');
    }
    if (order.done >= 1) { charge += this.p(line, 'repeat_charge'); haste += this.p(line, 'repeat_haste'); }
    if (order.done === order.cups - 1) {
      if (this.active() >= 5) charge += this.p(line, 'full_window_tail_charge');
      if (this.normal_limit - this.time <= 5) charge += this.p(line, 'late_tail_charge');
      if (order.cups > 1) { charge += this.p(line, 'multi_tail_charge'); haste += this.p(line, 'multi_tail_haste'); }
    }
    if (line.syrup_cup) { charge += this.p(line, 'syrup_charge'); haste += this.p(line, 'syrup_haste'); }
    this.effect(line, 'charge', charge, line.id, ancestors);
    this.effect(line, 'haste', haste, line.id, ancestors);
    if (this.hasRelic('quick_open') && order.done === 0 && !order.flags.quick_open_used && (this.staff_counts.quick_open_count || 0) < 5) {
      this.staff_counts.quick_open_count = (this.staff_counts.quick_open_count || 0) + 1;
      order.flags.quick_open_used = true;
      this.effect(line, 'charge', 1.2, 'relic_quick_open', ancestors);
      this.effect(line, 'haste', 2.0, 'relic_quick_open', ancestors);
    }
    if (this.hasRelic('twin_cup') && order.flags.twin_cup) {
      this.effect(line, 'charge', 0.7, 'relic_twin_cup', ancestors);
    }
    this.staff_start(line, order, ancestors);
    this.gear_start(line, order, !!from_idle, ancestors);
    this.keyword_event('start', line, order, ancestors, false, !!from_idle);
    line.idle = 0;
    this.batch_depth -= 1;
    this.flush();
  };
  P.drain = function (line, ancestors) {
    if (!line.orders.length || line.work + 1e-9 < line.duration) return;
    line.work -= line.duration;
    this.complete_cup(line, ancestors);
    if (line.orders.length && line.work + 1e-9 >= line.duration) {
      if (!this.pending[line.id]) this.pending[line.id] = new Set();
      ancestors.forEach(function (id) { this.pending[line.id].add(id); }, this);
    }
  };
  P.complete_cup = function (line, ancestors) {
    this.batch_depth += 1;
    var order = line.orders[0], was_hasted = !!(line.haste > 0 || line.flags.cup_was_hasted);
    var baseGrowth = CAT[line.id].ordinary_growth[line.level - 1];
    var sale = baseGrowth + line.cup_bonus + this.staff_cup_price(line, order);
    sale += this.p(line, order.cups === 1 ? 'single_price' : 'multi_price');
    if (order.cups === 2) sale += this.p(line, 'two_cup_price');
    if (order.done === order.cups - 1) sale += this.p(line, 'tail_price') + (order.cups > 1 ? this.p(line, 'multi_tail_price') : 0);
    if (was_hasted) sale += this.p(line, 'hasted_price');
    if (line.remaining >= 3) sale += this.p(line, 'queue_price');
    if (order.customer.line === '奶茶') sale += this.p(line, 'milk_price') + (order.quality === 'perfect' ? this.p(line, 'perfect_milk_price') : 0);
    if (line.level >= this.required_grade(order.customer)) sale += this.p(line, 'actual_quality_price');
    if (order.flags.virtual_quality) sale += this.p(line, 'virtual_quality_price');
    if (line.level - this.required_grade(order.customer) >= this.p(line, 'overquality_threshold', 999)) sale += this.p(line, 'overquality_price');
    if (order.flags.idle) sale += this.p(line, 'idle_order_price');
    if (line.flags.full_at_start) sale += (line.id === 'grape' ? Math.max(4, Math.round(baseGrowth * 0.25)) : 0) + this.p(line, 'full_prep_price') + (order.cups === 1 ? this.p(line, 'full_prep_single_price') : 0);
    if (line.flags.spent_this_cup) sale += this.p(line, 'spend_cup_price');
    if (line.id === 'pearl' && order.done >= 1) sale += this.p(line, 'repeat_price');
    if (line.id === 'cream' && order.customer.line === '奶茶') sale += Math.max(3, Math.round(baseGrowth * 0.20));
    if (line.syrup_cup) {
      sale += Math.max(5, Math.round(baseGrowth * 0.45)) + this.p(line, 'syrup_price');
      if (order.customer.line === '奶茶') sale += this.p(line, 'syrup_milk_price');
      if (line.counters.syrup_started === 1) sale += this.p(line, 'first_syrup_price');
      order.flags.had_syrup = true;
    } else sale += this.p(line, 'nonsyrup_price');
    if (this.ev && this.ev.milkCupBonus && CAT[line.id].line === '奶茶') sale += this.ev.milkCupBonus;
    if (line.id === 'pearl' && order.done >= 1) sale *= 1 + 0.15 * order.done;
    if (line.flags.spent_this_cup && line.id === 'lemon') sale *= 1.25;
    if (this.staff.indexOf('prep') >= 0 && CAT[line.id].line === '果茶' && line.flags.full_at_start) {
      sale *= 1.10 + this.sp('prep', 'fruit_full_mult');
    }
    if (order.addon === 'sales' && order.done === order.cups - 1) {
      sale *= 1.20 + this.sp('sales', 'sales_bonus_mult');
    }
    if (was_hasted) sale *= 1 + this.p(line, 'hasted_cup_mult') + this.sp('shaker', 'shaker_hasted_mult');
    if (order.cups === 1) sale *= 1 + this.p(line, 'single_cup_mult');
    if (order.cups > 1) sale *= 1 + this.p(line, 'multi_cup_mult');
    if (order.customer.line === '奶茶') sale *= 1 + this.p(line, 'milk_cup_mult');
    if (line.syrup_cup) sale *= 1 + this.p(line, 'syrup_cup_mult');
    if (line.flags.full_at_start) sale *= 1 + this.p(line, 'full_prep_mult');
    if (line.flags.spent_this_cup) sale *= 1 + this.p(line, 'spend_cup_mult');
    if (this.equipment.indexOf('batch') >= 0 && order.done >= 1) {
      sale *= 1 + (0.20 + this.sp('batch', 'batch_step_add')) * order.done;
    }
    if (line.flags.cold_brew_cup) {
      sale *= 1.35 + this.sp('cooler', 'cold_brew_bonus');
      line.flags.cold_brew_cup = false;
    }
    if (this.equipment.indexOf('shaker') >= 0) {
      var shakerCap = 5 + Math.trunc(this.sp('shaker', 'shaker_cap_add'));
      if (was_hasted) {
        line.counters.shaker_streak = Math.min(shakerCap, (line.counters.shaker_streak || 0) + 1);
        sale += line.counters.shaker_streak;
        this.push_event({ at: this.time, source: 'shaker', target: line.id, kind: 'heat', value: line.counters.shaker_streak, fxOnly: true });
      } else {
        line.counters.shaker_streak = 0;
      }
    }
    if (this.hasRelic('refresh_gold') && this.refresh_gold_count > 0) sale += Math.min(6, 0.5 * this.refresh_gold_count);
    if (was_hasted && this.hasRelic('haste_mint')) {
      sale += 1.5;
      if (this.rng.random() < 0.20) {
        sale *= 1.5;
        order.flags.crit = true;
        this.push_event({ at: this.time, source: 'relic_haste_mint', target: line.id, kind: 'crit', value: Math.round(sale) });
      }
    }
    order.amount += sale; order.done += 1; this.stats.cups += 1;
    if (CAT[line.id].line === '果茶') {
      var gained = 1 + this.p(line, 'cup_prep');
      if (order.flags.spent && order.done === 1) gained += this.p(line, 'spend_first_refund');
      var cup_overflow = this.gain_prep(line, gained);
      order.amount += Math.min(cup_overflow * this.p(line, 'overflow_price'), this.p(line, 'overflow_price_cap'));
    }
    if (line.id === 'brown') {
      line.sugar_progress += 1;
      if (line.sugar_progress === 3) { line.sugar_progress = 0; var uses = Math.trunc(this.p(line, 'syrup_uses', 1)); line.sugar = Math.min(2 * uses, line.sugar + uses); }
    }
    this.staff_cup(line, order, ancestors);
    var completed = order.done === order.cups;
    var perfectBellProc = false;
    if (completed) {
      line.counters.completed = (line.counters.completed || 0) + 1;
      var order_gained = this.p(line, 'order_prep') + (line.id === 'orange' ? 1 : 0);
      if (order.cups > 1) order_gained += this.p(line, 'multi_order_prep');
      if (order.flags.spent) order_gained += this.p(line, 'spend_order_refund');
      var overflow = this.gain_prep(line, order_gained);
      var baseTip = order.quality === 'perfect' && this.hasRelic('perfect_bell') ? 6 : R.RATING_BONUS[order.quality];
      if (order.quality === 'perfect' && this.ev && this.ev.perfectFlatBonus) baseTip += this.ev.perfectFlatBonus;
      if (order.quality === 'normal' && this.ev && this.ev.normalPenalty) baseTip -= this.ev.normalPenalty;
      var nonTipReward = this.p(line, 'order_cash') + Math.min(overflow * this.p(line, 'order_overflow_cash'), this.p(line, 'order_overflow_cap'));
      if (line.counters.completed >= 3) nonTipReward += this.p(line, 'third_order_cash');
      if (order.quality === 'perfect') {
        if (line.id === 'osmanthus') nonTipReward += Math.max(3, Math.round(baseGrowth * order.cups * 0.15));
        nonTipReward += this.p(line, 'perfect_cash');
        if (order.cups > 1) nonTipReward += this.p(line, 'perfect_multi_cash');
        if (order.flags.first) nonTipReward += this.p(line, 'first_perfect_cash');
      } else if (order.quality === 'satisfied') nonTipReward += this.p(line, 'satisfied_cash') + (order.cups > 1 ? this.p(line, 'satisfied_multi_cash') : 0);
      if (order.cups > 1) nonTipReward += this.p(line, 'multi_cash');
      if (this.is_full_prep(line)) { nonTipReward += this.p(line, 'full_prep_order_cash'); line.counters.full_paid = (line.counters.full_paid || 0) + 1; }
      if (line.orders.length === 1) nonTipReward += this.p(line, 'idle_order_cash') + Math.min(line.haste * this.p(line, 'idle_haste_cash_rate'), this.p(line, 'idle_haste_cash_cap'));
      var staffRew = this.staff_order_reward(line, order);
      nonTipReward += staffRew.cash;
      var rawCupsAmount = order.amount;
      if (this.hasRelic('bulk_feast') && order.cups >= 2) rawCupsAmount *= 1 + 0.25 * (order.cups - 1);
      var tipAmount = baseTip + staffRew.tip;
      var subtotal = Math.max(0, rawCupsAmount + nonTipReward + tipAmount);
      if (this.staff.indexOf('service') >= 0 && order.quality === 'perfect') {
        var servicePctTip = Math.max(3, Math.round(subtotal * (0.18 + this.sp('service', 'service_perfect_mult'))));
        subtotal += servicePctTip;
        tipAmount += servicePctTip;
        if (staffRew.tip === 0) {
          this.push_event({ at: this.time, source: 'service', target: line.id, kind: 'tip', value: servicePctTip, fxOnly: true });
        }
      }
      var orderMult = 1 +
        (order.quality === 'perfect' ? this.p(line, 'perfect_order_mult') : 0) +
        (order.cups > 1 ? this.p(line, 'multi_order_mult') : 0) +
        (order.customer.source === 'promoter' ? this.sp('promoter', 'guest_order_mult') : 0) +
        (order.customer.student && order.quality === 'perfect' ? this.sp('student', 'student_perfect_mult') : 0) +
        this.sp('enthusiast', 'all_order_mult') +
        this.sp('mixer', 'all_order_mult');
      if (orderMult > 1) subtotal *= orderMult;
      if (order.flags.redirected && this.hasRelic('house_special')) subtotal *= 1.2;
      if (order.quality === 'perfect' && this.ev && this.ev.perfectOrderMult) subtotal *= this.ev.perfectOrderMult;
      if (order.quality === 'normal' && this.ev && this.ev.normalOrderMult) subtotal *= this.ev.normalOrderMult;
      if (order.quality !== 'normal' && this.ev && this.ev.goodOrderMult) subtotal *= this.ev.goodOrderMult;
      var inOvertime = this.time >= this.normal_limit;
      if (this.staff.indexOf('veteran') >= 0 && inOvertime) {
        subtotal *= 1.20 + this.sp('veteran', 'overtime_order_mult');
        this.push_event({ at: this.time, source: 'veteran', target: line.id, kind: 'overtime', value: 1, fxOnly: true });
      }
      if (this.hasRelic('overtime_neon') && inOvertime) subtotal *= 1.5;
      if (this.ev && this.ev.incomeMult) subtotal *= this.ev.incomeMult;
      if (this.hasRelic('vip_tip') && order.quality !== 'normal') {
        var vipTipAmt = Math.ceil(subtotal * 0.12);
        subtotal += vipTipAmt;
        tipAmount += vipTipAmt;
      }
      if (order.quality === 'perfect' && this.ev && this.ev.perfectTipMult && this.ev.perfectTipMult > 1) {
        var extraTip = tipAmount * (this.ev.perfectTipMult - 1);
        subtotal += extraTip;
        tipAmount = Math.round(tipAmount * this.ev.perfectTipMult);
      }
      var finalTotal = Math.round(subtotal);
      var cleanCups = Math.round(order.amount);
      var cleanTip = Math.round(tipAmount);
      var cleanExtra = Math.round(finalTotal - cleanCups - cleanTip);
      this.stats.income = Math.round(this.stats.income + finalTotal);
      this.stats.orders += 1;
      if (order.quality === 'perfect') this.stats.perfect += 1;
      this.receipts.push({
        customer: order.customer.id,
        drink: line.id,
        cups: order.cups,
        amount: finalTotal,
        quality: order.quality,
        cups_amount: cleanCups,
        tip_amount: cleanTip,
        rating_bonus: cleanTip,
        extra: cleanExtra,
        crit: !!order.flags.crit,
        overtime: !!(this.hasRelic('overtime_neon') && inOvertime)
      });
      line.orders.shift();
      if (line.id === 'jasmine') line.pending_aroma = true;
      perfectBellProc = order.quality === 'perfect' && this.hasRelic('perfect_bell') && !ancestors.has('relic_perfect_bell');
    }
    var has_remaining = !!line.orders.length;
    if (completed) { this.staff_order(line, order, has_remaining, ancestors); this.keyword_event('order', line, order, ancestors, true); }
    this.keyword_event('cup', line, order, ancestors, true);
    if (has_remaining) {
      this.start(line, ancestors);
      if (completed) {
        var charge = this.p(line, 'order_charge'), haste = this.p(line, 'order_haste');
        if (line.id === 'tangerine' && order.cups === 1) haste += 0.6;
        if (line.id === 'orange' && order.cups === 1) charge += 0.5;
        if (order.quality === 'satisfied') charge += this.p(line, 'satisfied_order_charge');
        if (order.quality === 'perfect') haste += this.p(line, 'perfect_order_haste');
        if (was_hasted) haste += this.p(line, 'hasted_order_haste');
        this.effect(line, 'charge', charge, line.id, ancestors);
        this.effect(line, 'haste', haste, line.id, ancestors);
      }
      if (this.is_full_prep(line)) this.effect(line, 'charge', this.p(line, 'full_prep_cup_charge'), line.id, ancestors);
    } else {
      var unused_external = ancestors.size && !ancestors.has('cooler') ? line.work : 0;
      this.gear_idle(line, line.haste, unused_external, ancestors);
      line.work = 0; line.haste = 0; line.idle = 0; delete line.flags.queue_proc;
      if (completed) this.gain_prep(line, this.p(line, 'idle_order_prep'));
    }
    if (perfectBellProc) {
      var self = this;
      this.busy().slice().forEach(function (other) {
        self.effect(other, 'charge', 0.3, 'relic_perfect_bell', ancestors);
      });
    }
    this.staff_after_cup(line, order, completed, ancestors);
    this.gear_cup(line, order, completed, has_remaining, was_hasted, ancestors);
    this.keyword_event('cup', line, order, ancestors);
    if (completed) this.keyword_event('order', line, order, ancestors);
    this.batch_depth -= 1;
  };
  P.advance = function (seconds) {
    var target = Math.min(this.limit, this.time + Math.max(0, seconds));
    while (this.time < target - 1e-8 && !this.finished) {
      this.fill();
      if (this.processed === this.customers.length && !this.active()) { this.finished = true; break; }
      if (this.time >= this.normal_limit && !this.active()) break;
      this.staff_tick(); this.gear_tick(DT);
      var step = Math.min(DT, this.limit - this.time, target - this.time);
      values(this.lines).forEach(function (line) {
        if (line.orders.length) {
          var old_haste = line.haste, boosted = Math.min(step, line.haste);
          if (boosted > 0) {
            line.flags.cup_hasted_time = (line.flags.cup_hasted_time || 0) + boosted;
            if (line.flags.cup_hasted_time >= 0.25) line.flags.cup_was_hasted = true;
          }
          line.haste = Math.max(0, line.haste - step);
          line.work += step + boosted * .5;
          if (!this.pending[line.id]) this.pending[line.id] = new Set();
          this.flush();
          if (old_haste > 0 && line.haste === 0 && line.orders.length) { this.effect(line, 'charge', this.p(line, 'haste_end_charge'), line.id, new Set()); this.gear_haste_end(line); }
        } else line.idle += step;
      }, this);
      this.time += step;
    }
    return this.finished || this.time >= this.limit - 1e-8 || (this.time >= this.normal_limit && !this.active());
  };
  P.run = function () { this.advance(this.limit + 1); return this.result(); };
  P.result = function () {
    if (this._result) return this._result;
    var left = this.finished ? Math.max(0, this.normal_limit - this.time) : 0;
    this.staff_close(left);
    values(this.lines).forEach(function (line) { var bonus = Math.min(line.sugar * this.p(line, 'sugar_close_cash'), this.p(line, 'sugar_close_cap')); this.stats.income += bonus; this.stats.closing_income += bonus; }, this);
    var timedOut = this.active();
    var unprocessed = this.customers.length - this.processed;
    var bossBonus = 0;
    var goalOrders = this.ev && this.ev.rushGoalRatio
      ? Math.max(10, Math.round(this.base_demand * this.ev.rushGoalRatio))
      : (this.ev && this.ev.rushGoalOrders ? this.ev.rushGoalOrders : 0);
    if (goalOrders && this.stats.orders >= goalOrders) {
      bossBonus = this.ev.rushRentRatio && this.rent > 0 ? Math.round(this.rent * this.ev.rushRentRatio) : (this.ev.rushGoalBonus || 0);
    } else if (this.ev && (this.ev.cleanRentRatio || this.ev.cleanGoalBonus) && this.stats.failed === 0 && timedOut === 0 && unprocessed === 0) {
      bossBonus = this.ev.cleanRentRatio && this.rent > 0 ? Math.round(this.rent * this.ev.cleanRentRatio) : (this.ev.cleanGoalBonus || 0);
    }
    if (bossBonus > 0) {
      this.stats.income = Math.round(this.stats.income + bossBonus);
      this.stats.closing_income = Math.round(this.stats.closing_income + bossBonus);
    } else {
      this.stats.income = Math.round(this.stats.income);
      this.stats.closing_income = Math.round(this.stats.closing_income);
    }
    var result = clone(this.stats);
    result.boss_bonus = bossBonus;
    result.elapsed = Math.round(this.time * 1000) / 1000;
    result.left = Math.round(left * 1000) / 1000;
    result.carry = Math.min(10, R.round_seconds(left * this.carry_ratio));
    result.carry_ratio = this.carry_ratio;
    result.timed_out = timedOut; result.unprocessed = unprocessed;
    result.event_id = this.ev ? this.ev.id : null;
    this._result = result;
    return result;
  };
  function encode(value) {
    if (value instanceof Set) return { $set: Array.from(value) };
    if (Array.isArray(value)) return value.map(encode);
    if (value && typeof value === 'object') {
      var result = {};
      Object.keys(value).forEach(function (key) { if (typeof value[key] !== 'function') result[key] = encode(value[key]); });
      return result;
    }
    return value;
  }
  function decode(value) {
    if (Array.isArray(value)) return value.map(decode);
    if (value && typeof value === 'object') {
      if (value.$set) return new Set(value.$set);
      var result = {};
      Object.keys(value).forEach(function (key) { result[key] = decode(value[key]); });
      return result;
    }
    return value;
  }
  P.toJSON = function () {
    var result = {};
    Object.keys(this).forEach(function (key) {
      if (key !== 'catalog' && key !== 'ev' && key !== 'keyword_trace') result[key] = encode(this[key]);
    }, this);
    result.schema = 4;
    return result;
  };
  Sim.fromJSON = function (payload) {
    var sim = Object.create(P), decoded = decode(payload);
    Object.keys(decoded).forEach(function (key) { if (key !== 'schema') sim[key] = decoded[key]; });
    sim.catalog = CAT;
    sim.ev = sim.event || null;
    sim.keyword_trace = Array.isArray(sim.keyword_trace) ? sim.keyword_trace : [];
    sim.event_seq = sim.event_seq || (Array.isArray(sim.events) ? sim.events.length : 0);
    sim.day = sim.day || 1;
    sim.rent = sim.rent || 0;
    sim.base_demand = sim.base_demand || 18;
    sim.starter_summons = sim.starter_summons || 0;
    sim.link_combo = sim.link_combo || 0;
    sim.link_combo_at = sim.link_combo_at !== undefined ? sim.link_combo_at : -100;
    sim.relicSet = {};
    (sim.relics || []).forEach(function (id) { sim.relicSet[id] = true; });
    var customers = sim.customers || [];
    var isLegacy = customers.length > 0 && customers.every(function (c) { return c.handled === undefined; });
    if (isLegacy) {
      customers.forEach(function (c, idx) {
        if (idx < (sim.processed || 0)) c.handled = true;
      });
    }
    values(sim.lines).forEach(attachLine);
    var rng = new R.Rng(0);
    Object.keys(sim.rng || {}).forEach(function (key) { rng[key] = sim.rng[key]; });
    sim.rng = rng;
    return sim;
  };
  root.MinitoolSimulation = { Sim: Sim, DT: DT };
}(typeof window !== 'undefined' ? window : globalThis));

(function (root) {
  'use strict';
  var P = root.MinitoolSimulation.Sim.prototype;
  function own(dict, key, fallback) { return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : fallback; }
  function has(sim, id) { return sim.equipment.indexOf(id) >= 0; }
  function others(sim, line) { return sim.busy().filter(function (other) { return other.id !== line.id; }); }
  P.sp = function (cid, key, fallback) {
    if (fallback === undefined) fallback = 0;
    return this.params[cid] ? own(this.params[cid], key, fallback) : fallback;
  };
  P.gear_init = function () {
    this.gear_clocks = {};
    this.next_pulse = this.sp('pulse', 'first_pulse_time', 6);
    this.last_pulse_done = false;
    var self = this;
    Object.keys(this.lines).forEach(function (id) {
      var line = self.lines[id];
      if (has(self, 'cooler')) {
        line.ready = 1 + Math.trunc(self.sp('cooler', 'open_ready'));
        line.flags.cold_progress = 0;
        line.flags.cold_deep_time = 0;
      }
    });
  };
  P.weakest = function (lines) {
    if (!lines.length) return null;
    return lines.reduce(function (best, line) {
      var rate = line.work / Math.max(0.001, line.duration);
      var bestRate = best.work / Math.max(0.001, best.duration);
      return rate < bestRate || (rate === bestRate && line.orders[0].customer.id < best.orders[0].customer.id) ? line : best;
    }, lines[0]);
  };
  var COLD_TIME = 1.0;
  P.ready_cap = function () { return this.sp('cooler', 'double_ready') || this.sp('cooler', 'open_ready') >= 2 ? 2 : 1; };
  P.cold_gain = function (line, amount) {
    var progress = (line.flags.cold_progress || 0) + amount;
    while (progress >= COLD_TIME && line.ready < this.ready_cap()) { line.ready += 1; progress -= COLD_TIME; }
    line.flags.cold_progress = Math.min(COLD_TIME, progress);
  };
  P.gear_start = function (line, order, from_idle, ancestors) {
    var charge, haste, self = this;
    if (has(this, 'batch')) {
      charge = 0; haste = 0;
      if (order.done >= 1) {
        charge = 0.8 + this.sp('batch', 'repeat_charge');
        haste += this.sp('batch', 'repeat_haste');
        if (this.active() >= 5) charge += this.sp('batch', 'full_repeat_charge');
      }
      if (order.done >= 2) charge += this.sp('batch', 'third_charge');
      if (order.cups > 1) {
        if (order.done === 0) haste += this.sp('batch', 'multi_first_haste');
        if (order.done === order.cups - 1) charge += this.sp('batch', 'multi_tail_charge');
      }
      this.effect(line, 'charge', charge, 'batch', ancestors);
      this.effect(line, 'haste', haste, 'batch', ancestors);
    }
    if (has(this, 'starter') && order.cups === 1) {
      charge = this.sp('starter', 'single_charge');
      if (from_idle) charge += this.sp('starter', 'idle_single_charge');
      if (this.active() >= 5) charge += this.sp('starter', 'full_single_charge');
      if (!line.counters.first_single) {
        line.counters.first_single = 1;
        charge += this.sp('starter', 'first_single_charge');
      }
      this.effect(line, 'charge', charge, 'starter', ancestors);
      this.effect(line, 'haste', 0.8 + this.sp('starter', 'single_haste'), 'starter', ancestors);
    }
    if (has(this, 'cooler') && (from_idle || (order.done === 0 && line.ready > 0))) {
      charge = from_idle ? this.sp('cooler', 'idle_start_charge') : 0; haste = 0;
      if (line.ready > 0) {
        line.ready -= 1;
        charge += 1 + this.sp('cooler', 'ready_charge');
        haste = this.sp('cooler', 'ready_haste');
        var deep = line.flags.deep_ready;
        delete line.flags.deep_ready;
        if (deep) charge += this.sp('cooler', 'deep_cold_charge');
        if (line.remaining >= 2) haste += this.sp('cooler', 'ready_multi_haste');
        line.flags.rearm_pending = true;
        line.flags.cold_progress = 0;
        line.flags.cold_deep_time = 0;
        line.flags.cold_brew_cup = true;
        order.flags.cold_brew = true;
        order.quality = 'perfect';
        var brewMeta = { coldBrew: true };
      } else if (from_idle && this.sp('cooler', 'partial_cold')) {
        charge += Math.min(1, (line.flags.cold_progress || 0) / COLD_TIME);
        line.flags.cold_progress = 0;
        line.flags.cold_deep_time = 0;
      }
      if (from_idle && !line.counters.first_idle_start) {
        line.counters.first_idle_start = 1;
        charge += this.sp('cooler', 'first_idle_start_charge');
      }
      this.effect(line, 'charge', charge, 'cooler', ancestors, brewMeta);
      this.effect(line, 'haste', haste, 'cooler', ancestors);
    }
    if (has(this, 'linkage') && from_idle) {
      var peers = others(this, line);
      peers.forEach(function (other) { self.effect(other, 'charge', self.sp('linkage', 'idle_start_other_charge'), 'linkage', ancestors); });
      if (peers.length === 2) {
        this.effect(line, 'charge', this.sp('linkage', 'third_line_start_charge'), 'linkage', ancestors);
        [line].concat(peers).forEach(function (other) { self.effect(other, 'charge', self.sp('linkage', 'third_line_all_charge'), 'linkage', ancestors); });
      }
    }
  };
  P.gear_arrival = function (line, was_busy, ancestors) {
    if (!has(this, 'shaker')) return;
    if (line.remaining >= 3 && !line.flags.shaker_queue) {
      line.flags.shaker_queue = true;
      this.effect(line, 'haste', this.sp('shaker', 'queue_first_haste'), 'shaker', ancestors);
      this.effect(line, 'charge', this.sp('shaker', 'queue_first_charge'), 'shaker', ancestors);
    }
    if (was_busy) {
      var charge = this.sp('shaker', 'arrival_charge');
      if ((line.counters.shaker_storm || 0) < this.sp('shaker', 'limited_arrival_cap')) {
        charge += this.sp('shaker', 'limited_arrival_charge');
        line.counters.shaker_storm = (line.counters.shaker_storm || 0) + 1;
      }
      if (line.remaining >= 3) charge += this.sp('shaker', 'deep_arrival_charge');
      this.effect(line, 'charge', charge, 'shaker', ancestors);
      if (line.haste > 0) this.effect(line, 'haste', this.sp('shaker', 'hasted_arrival_haste'), 'shaker', ancestors);
    }
  };
  P.gear_modify = function (line, kind, value, source, ancestors) {
    if (!has(this, 'shaker')) return value;
    if (kind === 'charge' && source !== 'shaker' && line.haste > 0) value *= 1 + this.sp('shaker', 'hasted_charge_bonus');
    if (kind === 'haste' && this.sp('shaker', 'haste_overflow_convert')) {
      var excess = Math.min(value, Math.max(0, line.haste + value - 3));
      if (excess && !ancestors.has('shaker')) {
        var parents = source === 'shaker' ? ancestors : new Set(ancestors).add(source);
        this.effect(line, 'charge', excess * 0.5, 'shaker', parents);
        value -= excess;
      }
    }
    return value;
  };
  P.gear_react = function (line, kind, value, source, path) {
    if (value <= 0) return;
    if (has(this, 'shaker') && source !== 'shaker' && kind === 'charge' && line.haste > 0) {
      var copied = Math.min(value, this.sp('shaker', 'charge_haste_copy_cap'));
      if (this.sp('shaker', 'charge_haste_copy')) this.effect(line, 'haste', copied, 'shaker', path);
    }
    if (!has(this, 'linkage') || path.has('linkage')) return;
    var peers = others(this, line), self = this;
    if (!peers.length) return;
    var key = kind === 'charge' ? 'link_charge_share' : 'link_haste_share';
    var ratio = this.sp('linkage', kind === 'charge' ? 'charge_share' : 'haste_share');
    var cap = this.sp('linkage', kind === 'charge' ? 'charge_share_cap' : 'haste_share_cap');
    if (ratio && this.time - own(this.gear_clocks, key, -100) >= 2) {
      this.gear_clocks[key] = this.time;
      peers.forEach(function (other) { self.effect(other, kind, Math.min(value * ratio, cap), 'linkage', path); });
    }
    if (kind === 'haste' && this.sp('linkage', 'haste_other_charge') && this.time - own(this.gear_clocks, 'haste_help', -100) >= 2) {
      this.gear_clocks.haste_help = this.time;
      this.effect(this.weakest(peers), 'charge', this.sp('linkage', 'haste_other_charge'), 'linkage', path);
    }
  };
  P.gear_cup = function (line, order, completed, remaining, was_hasted, ancestors) {
    var haste, charge, self = this;
    if (has(this, 'shaker') && remaining) {
      haste = 0.65 + this.sp('shaker', 'cup_haste');
      if (line.remaining >= 3) haste += this.sp('shaker', 'deep_cup_haste');
      if (was_hasted) haste += this.sp('shaker', 'hasted_cup_haste');
      line.counters.hasted_chain = was_hasted ? (line.counters.hasted_chain || 0) + 1 : 0;
      charge = 0;
      if (line.counters.hasted_chain >= 2 && !line.flags.two_hasted_proc) {
        line.flags.two_hasted_proc = true;
        charge = this.sp('shaker', 'two_hasted_cups_charge');
      }
      if (was_hasted && ancestors.size && !ancestors.has('shaker')) haste += this.sp('shaker', 'charged_cup_haste');
      this.effect(line, 'haste', haste, 'shaker', ancestors);
      this.effect(line, 'charge', charge, 'shaker', ancestors);
    }
    if (has(this, 'linkage')) {
      var peers = others(this, line);
      var targets = this.sp('linkage', 'single_link_base') && peers.length ? [this.weakest(peers)] : peers;
      var busyCount = peers.length + (remaining ? 1 : 0);
      charge = this.sp('linkage', 'single_link_base', 0.2) + this.sp('linkage', 'link_charge');
      if (busyCount >= 3) charge += this.sp('linkage', 'three_line_charge');
      if (busyCount === 2) charge += this.sp('linkage', 'two_line_charge');
      var weak = this.weakest(targets);
      targets.forEach(function (other) {
        var amount = charge + (other === weak ? self.sp('linkage', 'weak_extra_charge') : 0);
        var duration = self.sp('linkage', 'link_haste');
        if (busyCount >= 3) duration += self.sp('linkage', 'three_line_link_haste');
        self.effect(other, 'charge', amount, 'linkage', ancestors);
        self.effect(other, 'haste', duration, 'linkage', ancestors);
      });
      if (completed) peers.forEach(function (other) {
        self.effect(other, 'charge', self.sp('linkage', 'order_other_charge'), 'linkage', ancestors);
        self.effect(other, 'haste', self.sp('linkage', 'order_other_haste'), 'linkage', ancestors);
      });
      if (!ancestors.has('linkage')) {
        if (this.time - (this.link_combo_at || -100) <= 3.0) this.link_combo = (this.link_combo || 0) + 1;
        else this.link_combo = 1;
        this.link_combo_at = this.time;
        if (this.link_combo >= 4) {
          this.link_combo = 0;
          var comboCash = 6 + Math.round(this.sp('linkage', 'combo_cash_add'));
          var comboCharge = 0.35 + this.sp('linkage', 'combo_charge_add');
          this.stats.income = Math.round(this.stats.income + comboCash);
          this.push_event({ at: this.time, source: 'linkage', target: line.id, kind: 'combo', value: comboCash });
          var comboAnc = new Set(ancestors); comboAnc.add('linkage');
          this.busy().slice().forEach(function (bLine) {
            self.effect(bLine, 'charge', comboCharge, 'linkage', comboAnc);
          });
        }
      }
    }
    var summonCap = 12 + Math.trunc(this.sp('starter', 'summon_cap_add'));
    var summonChance = Math.min(1, 0.35 + this.sp('starter', 'summon_chance_add'));
    if (completed && order.cups === 1 && has(this, 'starter') && this.time < this.normal_limit && (this.starter_summons || 0) < summonCap) {
      if (this.rng.random() < summonChance) {
        this.starter_summons = (this.starter_summons || 0) + 1;
        this.add_single_customer('starter');
        this.push_event({ at: this.time, source: 'starter', target: line.id, kind: 'summon', value: 1 });
      }
    }
    if (completed && remaining) {
      if (order.cups > 1 && has(this, 'batch')) {
        this.effect(line, 'charge', this.sp('batch', 'multi_order_charge'), 'batch', ancestors);
        this.effect(line, 'haste', this.sp('batch', 'multi_order_haste'), 'batch', ancestors);
      }
      if (order.cups === 1 && has(this, 'starter')) {
        this.effect(line, 'charge', this.sp('starter', 'single_order_charge'), 'starter', ancestors);
        this.effect(line, 'haste', this.sp('starter', 'single_order_haste'), 'starter', ancestors);
      }
    }
    if (completed && has(this, 'cooler')) {
      if (!remaining) {
        this.cold_gain(line, 0.75);
        this.push_event({ at: this.time, source: 'cooler', target: line.id, kind: 'cold_up', value: 1, fxOnly: true });
      }
      line.counters.cooler_orders = (line.counters.cooler_orders || 0) + 1;
      if (line.counters.cooler_orders % 3 === 0) {
        this.cold_gain(line, 0.6);
        this.push_event({ at: this.time, source: 'cooler', target: line.id, kind: 'cold_up', value: 1, fxOnly: true });
      }
    }
  };
  P.gear_idle = function (line, old_haste, unused_work, ancestors) {
    if (has(this, 'cooler')) {
      var credit = this.sp('cooler', 'idle_cold_progress') + old_haste * this.sp('cooler', 'idle_haste_to_cold');
      credit += Math.min(unused_work, this.sp('cooler', 'idle_charge_to_cold_cap'));
      this.cold_gain(line, credit);
      var cap = this.sp('cooler', 'rearm_ready_cap');
      var pending = line.flags.rearm_pending;
      delete line.flags.rearm_pending;
      if (pending && (line.counters.rearmed || 0) < cap) {
        line.ready = Math.min(this.ready_cap(), line.ready + 1);
        line.counters.rearmed = (line.counters.rearmed || 0) + 1;
      }
    }
    if (has(this, 'linkage')) {
      var peers = others(this, line), self = this;
      peers.forEach(function (other) {
        self.effect(other, 'charge', self.sp('linkage', 'idle_other_charge'), 'linkage', ancestors);
        self.effect(other, 'haste', self.sp('linkage', 'idle_other_haste'), 'linkage', ancestors);
      });
      if (peers.length) {
        var amount = Math.min(old_haste * this.sp('linkage', 'idle_haste_transfer'), this.sp('linkage', 'idle_haste_transfer_cap'));
        this.effect(this.weakest(peers), 'haste', amount, 'linkage', ancestors);
      }
    }
    ['shaker_queue', 'two_hasted_proc', 'shaker_recovered'].forEach(function (key) { delete line.flags[key]; });
    line.counters.hasted_chain = 0;
    line.counters.shaker_storm = 0;
    line.counters.shaker_streak = 0;
  };
  P.gear_haste_end = function (line) {
    if (has(this, 'shaker') && !line.flags.shaker_recovered) {
      if (this.sp('shaker', 'haste_end_charge')) line.flags.shaker_recovered = true;
      this.effect(line, 'charge', this.sp('shaker', 'haste_end_charge'), 'shaker', new Set());
    }
  };
  P.emit_pulse = function () {
    var targets = this.busy().slice(), self = this;
    targets.forEach(function (line) {
      var haste = 1 + self.sp('pulse', 'pulse_haste');
      var charge = self.sp('pulse', 'pulse_charge');
      if (targets.length >= 2) haste += self.sp('pulse', 'two_line_pulse_haste');
      if (targets.length >= 3) {
        haste += self.sp('pulse', 'three_line_pulse_haste');
        charge += self.sp('pulse', 'three_line_pulse_charge');
      }
      if (line.remaining >= 3) charge += self.sp('pulse', 'deep_pulse_charge');
      if (self.normal_limit - self.time <= 6.5) charge += self.sp('pulse', 'late_pulse_charge');
      self.effect(line, 'haste', haste, 'pulse', new Set());
      self.effect(line, 'charge', charge, 'pulse', new Set());
    });
    var pulseCash = 4 + Math.round(this.sp('pulse', 'pulse_cash_add'));
    Object.keys(this.lines).forEach(function (id) {
      var line = self.lines[id];
      if (self.catalog[line.id].line === '果茶' && line.prep < self.cap(line)) {
        self.gain_prep(line, 1);
        self.push_event({ at: self.time, source: 'pulse', target: line.id, kind: 'pulse_prep', value: 1 });
      } else if (line.orders.length > 0) {
        self.stats.income = Math.round(self.stats.income + pulseCash);
        self.push_event({ at: self.time, source: 'pulse', target: line.id, kind: 'pulse_cash', value: pulseCash });
      }
    });
  };
  P.gear_tick = function (dt) {
    if (has(this, 'pulse')) {
      if (this.time + 1e-8 >= this.next_pulse) {
        this.next_pulse += this.sp('pulse', 'pulse_interval', 6);
        this.emit_pulse();
      }
      if (this.sp('pulse', 'last_pulse') && !this.last_pulse_done && this.normal_limit - this.time <= 3) {
        this.last_pulse_done = true;
        this.emit_pulse();
      }
    }
    if (has(this, 'cooler')) {
      var self = this;
      Object.keys(this.lines).forEach(function (id) {
        var line = self.lines[id];
        if (!line.orders.length) {
          if (line.ready < self.ready_cap()) self.cold_gain(line, dt);
          else {
            line.flags.cold_deep_time = (line.flags.cold_deep_time || 0) + dt;
            if (line.flags.cold_deep_time >= 1.5) {
              line.flags.deep_ready = true;
              if (self.sp('cooler', 'double_ready')) {
                line.ready = Math.min(2, line.ready + 1);
                line.flags.cold_deep_time = 0;
              }
            }
          }
        } else if (line.orders.length === 1 && line.ready < self.ready_cap()) {
          self.cold_gain(line, dt * 0.7);
        }
      });
    }
  };
}(typeof window !== 'undefined' ? window : globalThis));

(function (root) {
  'use strict';
  var P = root.MinitoolSimulation.Sim.prototype;
  function family(sim, line) { return sim.catalog[line.id].line; }
  function own(dict, key, fallback) { return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : fallback; }
  P.MIXER_BASE_HASTE = 1.0;
  P.ENTHUSIAST_BASE_HASTE = 1.2;
  P.staff_init = function (days_carry) {
    this.staff_counts = {};
    this.staff_device_seen = new Set();
    this.prep_redirecting = false;
    this.previous_carry = days_carry;
    this.end_prep = {};
    var self = this;
    Object.keys(this.params).forEach(function (id) { self.limit += self.params[id].normal_time || 0; });
    if (days_carry > 0) this.limit += this.sp('veteran', 'carry_time');
    if (days_carry >= 5) this.limit += this.sp('veteran', 'carry5_time');
    var fruitCount = Object.keys(this.lines).filter(function (id) { return family(self, self.lines[id]) === '果茶'; }).length;
    if (fruitCount >= 2) this.limit += this.sp('prep', 'two_fruit_time');
    this.normal_limit = this.limit;
    this.limit += (this.staff.indexOf('veteran') >= 0 ? 2 : 0) + this.sp('veteran', 'overtime') + (this.hasRelic('overtime_neon') ? 4 : 0);
    this.carry_ratio = Math.max(0.5, this.sp('veteran', 'carry_ratio'));
    this.late_staff_done = false;
    this.overtime_staff_done = false;
  };
  P.band = function (cid, key, ordinal) {
    return this.sp(cid, key, []).reduce(function (sum, pair) { return sum + (ordinal <= pair[0] ? pair[1] : 0); }, 0);
  };
  P.required_grade = function (customer) {
    var delta = (this.ev && this.ev.gradeAdd ? this.ev.gradeAdd : 0) - (this.hasRelic('vip_tip') ? 1 : 0);
    return Math.max(1, customer.grade + delta - (customer.source === 'promoter' ? this.sp('promoter', 'guest_grade_reduce') : 0));
  };
  P.staff_quality = function (customer) {
    return customer.student ? (this.staff.indexOf('student') >= 0 ? 1 : 0) + this.sp('student', 'student_quality') : 0;
  };
  P.staff_addon = function (customer, order) {
    order.flags.original_cups = order.cups;
    if (order.cups >= 4) return;
    var salesCount = this.staff_counts.sales_addon || 0;
    var studentCount = this.staff_counts.student_addon || 0;
    var available = this.staff.indexOf('sales') >= 0;
    var guarantee = (this.staff_counts.guarantee_earned || 0) > (this.staff_counts.guarantee_used || 0);
    var head = this.sp('sales', 'first_addon_guaranteed') && salesCount === 0;
    var chance = Math.min(1, 0.25 + this.sp('sales', 'addon_chance') + (order.cups === 1 ? this.sp('sales', 'single_addon_chance') : 0));
    var salesSuccess = available && (guarantee || head || customer.rolls[7] < chance);
    var studentSuccess = this.staff.indexOf('student') >= 0 && customer.student && customer.rolls[6] < this.sp('student', 'student_addon');
    if (salesSuccess) {
      order.addon = 'sales';
      this.staff_counts.sales_addon = salesCount + 1;
      if (guarantee) this.staff_counts.guarantee_used = (this.staff_counts.guarantee_used || 0) + 1;
    } else if (studentSuccess) {
      order.addon = 'student';
      this.staff_counts.student_addon = studentCount + 1;
    }
    if (order.addon) {
      order.cups += 1;
      this.stats.addons += 1;
      if (order.addon === 'sales' || order.addon === 'student') {
        this.push_event({ at: this.time, source: order.addon, target: order.drink, kind: 'addon', value: 1, fxOnly: true });
      }
    } else if (this.hasRelic('twin_cup') && order.flags.original_cups === 1 && customer.rolls[5] < 0.35) {
      order.cups += 1;
      order.flags.twin_cup = true;
      this.stats.addons += 1;
    }
  };
  P.staff_admitted = function (line, order) {
    if (order.customer && order.customer.source === 'promoter' && this.staff.indexOf('promoter') >= 0) {
      this.push_event({ at: this.time, source: 'promoter', target: line.id, kind: 'guest_in', value: 1, fxOnly: true });
    }
    if (family(this, line) === '果茶') {
      var prepGain = this.band('prep', 'fruit_arrival_prep_band', line.counters.admitted || 0);
      if (prepGain > 0) {
        this.gain_prep(line, prepGain);
        this.push_event({ at: this.time, source: 'prep', target: line.id, kind: 'prep_up', value: prepGain, fxOnly: true });
      }
    }
  };
  P.staff_start = function (line, order, ancestors) {
    if (this.staff.indexOf('student') >= 0 && order.customer.student) {
      var charge = 0.7 + this.sp('student', 'student_charge');
      if (order.cups > 1 && order.done === order.cups - 1) charge += this.sp('student', 'student_multi_tail_charge');
      this.effect(line, 'charge', charge, 'student', ancestors);
    }
    if (order.customer.source === 'promoter' && order.done === 0) this.effect(line, 'charge', this.sp('promoter', 'guest_first_charge'), 'promoter', ancestors);
    if (order.addon === 'sales' && order.done === order.cups - 1) this.effect(line, 'charge', 0.8 + this.sp('sales', 'addon_charge'), 'sales', ancestors);
    if (order.addon === 'student' && order.done === order.cups - 1) this.effect(line, 'charge', 0.4, 'student', ancestors);
  };
  P.staff_cup_price = function (line, order) {
    var studentExtra = order.customer.student && (line.haste > 0 || line.flags.cup_was_hasted) ? this.sp('student', 'student_hasted_price') : 0;
    var salesExtra = 0;
    if (order.addon === 'sales' && order.done === order.cups - 1) {
      salesExtra += this.sp('sales', 'addon_price');
      if (order.flags.original_cups === 2) salesExtra += this.sp('sales', 'original_two_addon_price');
    }
    var mixerExtra = 0;
    if (this.staff.indexOf('mixer') >= 0 && (this.stats.cups + 1) % 3 === 0) {
      mixerExtra += this.sp('mixer', 'rhythm_cup_cash');
    }
    var prepExtra = 0;
    if (this.staff.indexOf('prep') >= 0 && family(this, line) === '果茶' && line.flags.full_at_start) {
      prepExtra += this.sp('prep', 'fruit_full_cup_price');
    }
    if (studentExtra > 0) this.push_event({ at: this.time, source: 'student', target: line.id, kind: 'tip', value: Math.round(studentExtra), fxOnly: true });
    if (salesExtra > 0) this.push_event({ at: this.time, source: 'sales', target: line.id, kind: 'tip', value: Math.round(salesExtra), fxOnly: true });
    if (mixerExtra > 0) this.push_event({ at: this.time, source: 'mixer', target: line.id, kind: 'tip', value: Math.round(mixerExtra), fxOnly: true });
    if (prepExtra > 0) this.push_event({ at: this.time, source: 'prep', target: line.id, kind: 'tip', value: Math.round(prepExtra), fxOnly: true });
    return studentExtra + salesExtra + mixerExtra + prepExtra;
  };
  P.staff_redirect = function (line, overflow) {
    if (!overflow || this.prep_redirecting || !this.sp('prep', 'redirect_prep')) return;
    if (this.time - own(this.staff_counts, 'last_redirect', -100) < 2) return;
    var self = this;
    var others = Object.keys(this.lines).map(function (id) { return self.lines[id]; }).filter(function (other) {
      return other.id !== line.id && family(self, other) === '果茶' && other.prep < self.cap(other);
    });
    if (!others.length) return;
    others.sort(function (a, b) { return a.prep / self.cap(a) - b.prep / self.cap(b) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0); });
    this.staff_counts.last_redirect = this.time;
    this.prep_redirecting = true;
    var redirAmt = this.sp('prep', 'redirect_prep');
    this.gain_prep(others[0], redirAmt);
    this.push_event({ at: this.time, source: 'prep', target: others[0].id, kind: 'prep_up', value: redirAmt, fxOnly: true });
    this.prep_redirecting = false;
  };
  P.staff_cup = function (line, order, ancestors) {
    order.flags.rhythm_due = this.staff.indexOf('mixer') >= 0 && this.stats.cups % 3 === 0 && !ancestors.has('mixer');
    var self = this;
    if (order.flags.rhythm_due) {
      Object.keys(this.lines).forEach(function (id) {
        var target = self.lines[id];
        if (family(self, target) === '果茶') self.gain_prep(target, Math.trunc(self.sp('mixer', 'rhythm_fruit_prep')));
      });
    }
    if (family(this, line) === '果茶' && line.flags.full_at_start && !line.flags.prep_first_full) {
      line.flags.prep_first_full = true;
      this.busy().slice().forEach(function (other) {
        if (other.id !== line.id) self.effect(other, 'charge', self.sp('prep', 'first_full_other_charge'), 'prep', ancestors);
      });
    }
  };
  P.staff_after_cup = function (line, order, completed, ancestors) {
    var due = order.flags.rhythm_due;
    delete order.flags.rhythm_due;
    var self = this;
    if (due) {
      this.stats.mixer += 1;
      this.busy().slice().forEach(function (other) {
        var charge = 0.2 + self.sp('mixer', 'rhythm_charge');
        var haste = self.MIXER_BASE_HASTE + self.sp('mixer', 'rhythm_haste');
        if (family(self, other) === '纯茶') charge += self.sp('mixer', 'rhythm_tea_charge');
        if (family(self, other) === '奶茶') haste += self.sp('mixer', 'rhythm_milk_haste');
        self.effect(other, 'charge', charge, 'mixer', ancestors);
        self.effect(other, 'haste', haste, 'mixer', ancestors);
      });
    }
    if (completed && this.staff.indexOf('enthusiast') >= 0) this.effect(line, 'haste', this.ENTHUSIAST_BASE_HASTE, 'enthusiast', ancestors);
  };
  P.staff_order_reward = function (line, order) {
    var vetReward = this.normal_limit - this.time <= 5 ? this.sp('veteran', 'late_order_cash') : 0;
    var serviceReward = 0;
    var studentReward = 0;
    var enthusiastReward = 0;
    var promoterReward = 0;
    var perfect = this.staff_counts.perfect || 0;
    var normal = this.staff_counts.normal || 0;
    if (order.quality === 'perfect') {
      serviceReward += this.sp('service', 'perfect_tip');
      serviceReward += this.sp('service', 'service_ladder', []).reduce(function (sum, pair) { return sum + Math.min(Math.floor(perfect / pair[0]), pair[1]); }, 0);
      if (!perfect) serviceReward += this.sp('service', 'first_perfect_tip');
      if (order.cups > 1) serviceReward += this.sp('service', 'perfect_multi_tip');
      if (order.customer.student) studentReward += this.sp('student', 'student_perfect_cash');
      this.staff_counts.perfect = perfect + 1;
    } else if (order.quality === 'satisfied') serviceReward += this.sp('service', 'satisfied_tip');
    else {
      serviceReward += this.band('service', 'normal_tip_band', normal + 1);
      this.staff_counts.normal = normal + 1;
    }
    if (this.staff.indexOf('enthusiast') >= 0) {
      enthusiastReward += Math.round(2 + (own(this.card_levels, 'enthusiast', this.level) - 1) * 0.5);
    }
    enthusiastReward += this.sp('enthusiast', 'all_order_tip');
    if (order.customer.source === 'promoter') {
      promoterReward += this.sp('promoter', 'guest_order_cash');
      if (!(this.staff_counts.guest_completed || 0)) promoterReward += this.sp('promoter', 'first_guest_cash');
      this.staff_counts.guest_completed = (this.staff_counts.guest_completed || 0) + 1;
    }
    if (vetReward > 0) this.push_event({ at: this.time, source: 'veteran', target: line.id, kind: 'tip', value: Math.round(vetReward), fxOnly: true });
    if (serviceReward > 0) this.push_event({ at: this.time, source: 'service', target: line.id, kind: 'tip', value: Math.round(serviceReward), fxOnly: true });
    if (studentReward > 0) this.push_event({ at: this.time, source: 'student', target: line.id, kind: 'tip', value: Math.round(studentReward), fxOnly: true });
    if (enthusiastReward > 0) this.push_event({ at: this.time, source: 'enthusiast', target: line.id, kind: 'tip', value: Math.round(enthusiastReward), fxOnly: true });
    if (promoterReward > 0) this.push_event({ at: this.time, source: 'promoter', target: line.id, kind: 'tip', value: Math.round(promoterReward), fxOnly: true });
    return { tip: serviceReward + enthusiastReward, cash: vetReward + studentReward + promoterReward };
  };
  P.staff_order = function (line, order, remaining, ancestors) {
    var self = this;
    if (family(this, line) === '果茶') {
      var orderPrep = this.band('prep', 'fruit_order_prep_band', line.counters.completed || 0);
      if (orderPrep > 0) {
        this.gain_prep(line, orderPrep);
        this.push_event({ at: this.time, source: 'prep', target: line.id, kind: 'prep_up', value: orderPrep, fxOnly: true });
      }
      if (line.prep >= this.cap(line)) this.busy().slice().forEach(function (other) {
        if (other.id !== line.id) self.effect(other, 'charge', self.sp('prep', 'full_fruit_order_other_charge'), 'prep', ancestors);
      });
    }
    if (order.customer.student && order.cups > 1) this.busy().slice().forEach(function (other) {
      if (other.id !== line.id && other.orders[0].customer.student) self.effect(other, 'haste', self.sp('student', 'student_order_other_haste'), 'student', ancestors);
    });
    var original = (this.staff_counts.counted_completed || 0) + 1;
    this.staff_counts.counted_completed = original;
    var step = this.sp('sales', 'sales_guarantee_step', 999);
    this.staff_counts.guarantee_earned = Math.floor(original / step);
    if (this.time >= this.normal_limit) return;
    if (order.customer.student && order.quality !== 'normal') {
      var count = this.staff_counts.student_referred || 0;
      if (count < this.sp('student', 'student_refer_cap') && this.rng.random() < this.sp('student', 'student_refer')) {
        this.staff_counts.student_referred = count + 1;
        this.add_customer('student');
        this.push_event({ at: this.time, source: 'student', target: line.id, kind: 'summon', value: 1, fxOnly: true });
      }
    }
    if (order.quality === 'perfect') {
      var referred = this.staff_counts.guests_referred || 0;
      if (referred < this.sp('promoter', 'guest_refer_cap') && this.rng.random() < this.sp('promoter', 'guest_refer')) {
        this.staff_counts.guests_referred = referred + 1;
        this.add_customer('promoter');
        this.push_event({ at: this.time, source: 'promoter', target: line.id, kind: 'summon', value: 1, fxOnly: true });
      }
      var spare = this.staff_counts.spare_guests || 0;
      if (this.normal_limit - this.time >= 10 && spare < this.sp('promoter', 'spare_guest_cap')) {
        this.staff_counts.spare_guests = spare + 1;
        this.add_customer('promoter');
        this.push_event({ at: this.time, source: 'promoter', target: line.id, kind: 'summon', value: 1, fxOnly: true });
      }
    }
    step = this.sp('promoter', 'completed_guest_step', 999);
    var desired = Math.min(Math.floor(original / step), this.sp('promoter', 'completed_guest_cap'));
    var guests = this.staff_counts.completed_guests || 0;
    while (guests < desired) {
      this.add_customer('promoter');
      this.push_event({ at: this.time, source: 'promoter', target: line.id, kind: 'summon', value: 1, fxOnly: true });
      guests += 1;
    }
    this.staff_counts.completed_guests = guests;
  };
  P.staff_tick = function () {
    var self = this;
    if (!this.late_staff_done && this.normal_limit - this.time <= 5) {
      this.late_staff_done = true;
      this.busy().slice().forEach(function (line) { self.effect(line, 'haste', self.sp('veteran', 'late_all_haste'), 'veteran', new Set()); });
    }
    if (!this.overtime_staff_done && this.time >= this.normal_limit) {
      this.overtime_staff_done = true;
      this.busy().slice().forEach(function (line) { self.effect(line, 'charge', self.sp('veteran', 'overtime_charge'), 'veteran', new Set()); });
    }
  };
  P.staff_close = function (left) {
    var bonus = Math.min(Math.floor(left / 3) * this.sp('veteran', 'left_cash_rate'), this.sp('veteran', 'left_cash_cap'));
    this.stats.income += bonus;
    this.stats.closing_income += bonus;
    var self = this;
    Object.keys(this.lines).forEach(function (id) {
      var line = self.lines[id];
      if (family(self, line) === '果茶') {
        self.end_prep[line.id] = self.hasRelic('fruit_vault') ? line.prep : Math.min(line.prep, self.sp('prep', 'fruit_carry_cap'));
      }
    });
  };
}(typeof window !== 'undefined' ? window : globalThis));

(function (root) {
  'use strict';
  var P = root.MinitoolSimulation.Sim.prototype;
  var EVENT_RULES = {
    event_cup_self_charge: ['cup', 'always', 'self', 'charge'],
    event_order_self_haste: ['order', 'always', 'self', 'haste'],
    event_order_self_charge: ['order', 'always', 'self', 'charge'],
    event_order_other_charge: ['order', 'always', 'other', 'charge'],
    event_order_other_haste: ['order', 'always', 'other', 'haste'],
    event_single_order_self_haste: ['order', 'single', 'self', 'haste'],
    event_student_order_self_haste: ['order', 'student', 'self', 'haste'],
    event_addon_order_self_haste: ['order', 'addon', 'self', 'haste'],
    event_perfect_order_self_haste: ['order', 'perfect', 'self', 'haste'],
    event_perfect_order_self_charge: ['order', 'perfect', 'self', 'charge'],
    event_fruit_order_self_prep: ['order', 'fruit', 'self', 'prep'],
    event_fruit_order_other_haste: ['order', 'fruit', 'other', 'haste'],
    event_cup_other_fruit_prep: ['cup', 'always', 'other_fruit', 'prep'],
    event_start_order_self_haste: ['start', 'first_cup', 'self', 'haste'],
    event_idle_start_self_haste: ['start', 'idle_start', 'self', 'haste']
  };
  P.keyword_event = function (event, line, order, ancestors, resources, from_idle) {
    var self = this;
    resources = resources === true;
    Object.keys(this.params).forEach(function (cid) {
      if ((self.lines[cid] && cid !== line.id) || ancestors.has(cid)) return;
      var params = self.params[cid];
      Object.keys(params).forEach(function (key) {
        var value = params[key], rule = EVENT_RULES[key];
        if (!rule || value <= 0 || rule[0] !== event || (rule[3] === 'prep') !== resources) return;
        var condition = rule[1];
        var eligible = condition === 'always' ||
          (condition === 'single' && order.cups === 1) ||
          (condition === 'student' && order.customer.student) ||
          (condition === 'addon' && order.addon === cid) ||
          (condition === 'perfect' && order.quality === 'perfect') ||
          (condition === 'fruit' && self.catalog[line.id].line === '果茶') ||
          (condition === 'first_cup' && order.done === 0) ||
          (condition === 'idle_start' && from_idle);
        if (!eligible) return;
        var pool = rule[2] === 'other_fruit' ? Object.keys(self.lines).map(function (id) { return self.lines[id]; }) : self.busy();
        var targets = rule[2] === 'self' ? [line] : pool.filter(function (actual) { return actual.id !== line.id; });
        if (rule[2] === 'other_fruit') targets = targets.filter(function (actual) { return self.catalog[actual.id].line === '果茶'; });
        targets.forEach(function (actual) {
          var applied;
          if (rule[3] === 'prep') {
            var before = actual.prep;
            self.gain_prep(actual, Math.trunc(value));
            applied = actual.prep - before;
            if (applied > 0 && cid !== actual.id) {
              self.push_event({ at: self.time, source: cid, target: actual.id, kind: 'prep_up', value: applied, fxOnly: true });
            }
          } else {
            applied = actual.orders.length ? value : 0;
            self.effect(actual, rule[3], value, cid, ancestors);
          }
          if (applied) {
            self.keyword_trace.push({ source: cid, key: key, event: event, target: actual.id, value: applied });
            if (self.keyword_trace.length > 100) self.keyword_trace = self.keyword_trace.slice(-100);
          }
        });
      });
    });
  };
  root.MinitoolSimulation.EVENT_RULES = EVENT_RULES;
}(typeof window !== 'undefined' ? window : globalThis));

(function (root) {
  'use strict';
  var R = root.MinitoolRules,
      CAT = R.CAT,
      C = R.constants,
      Sim = root.MinitoolSimulation.Sim,
      Relics = root.MinitoolRelics,
      Events = root.MinitoolEvents;

  var KINDS = C.KINDS;
  var FIELDS = [
    'day', 'cash', 'store', 'carry', 'prep_carry', 'owned', 'active', 'selected',
    'phase', 'pending', 'history', 'focus', 'locked', 'shop', 'free', 'freeLeft',
    'refreshes', 'refreshTotal', 'version', 'remainder',
    'relics', 'pendingRelic', 'freeUpgradePending',
    'dayEvent', 'cycleBoss', 'usedBosses',
    'lastReceipts', 'refreshGoldCount', 'dayInterest'
  ];

  function requireOK(ok, message) { if (!ok) throw Error(message); }
  function finite(value) { return typeof value === 'number' && isFinite(value); }
  function integer(value, lo, hi) { return finite(value) && Math.floor(value) === value && value >= lo && value <= hi; }
  function plain(value) { return value && typeof value === 'object' && !Array.isArray(value); }
  function money(value) { return Math.round(value); }

  function Game(catalog, seed) {
    this.rng = new R.Rng(seed === undefined ? Date.now() + Math.floor(Math.random() * 2147483646) : seed);
    this.day = 1;
    this.cash = 120;
    this.store = 1;
    this.carry = 0;
    this.prep_carry = {};
    this.owned = {};
    this.active = {};
    KINDS.forEach(function (k) { this.active[k] = []; }, this);
    this.selected = {};
    this.phase = 'prep';
    this.pending = null;
    this.history = [];
    this.sim = null;
    this.preBusinessSnapshot = null;
    this.lastReceipts = [];
    this.focus = this.rng.int(3);
    this.locked = [false, false, false, false];
    this.shop = [];
    this.free = true;
    this.freeLeft = 1;
    this.refreshes = 0;
    this.refreshTotal = 0;
    this.refreshGoldCount = 0;
    this.dayInterest = 0;
    this.version = 0;
    this.remainder = 0;
    this.relics = [];
    this.pendingRelic = null;
    this.freeUpgradePending = false;
    this.dayEvent = Events.OPENING.id;
    this.cycleBoss = Events.rollBoss([], this.rng);
    this.usedBosses = [this.cycleBoss];
    this.roll(true, true);
  }

  var P = Game.prototype;

  P.hasRelic = function (id) {
    return this.relics.indexOf(id) >= 0;
  };

  P.currentEvent = function () {
    return Events.get(this.dayEvent);
  };

  P.cardBasePrice = function (cid) {
    var base = CAT[cid].purchase_price;
    var lv = this.owned[cid] || 0;
    var mults = C.LEVEL_PRICE_MULTS || [1, 1.2, 1.5, 2, 2.6, 3.4, 4.5, 6, 8];
    var tierMult = mults[Math.min(lv, mults.length - 1)];
    return Math.max(1, Math.round(base * tierMult));
  };

  P.cardPrice = function (cid) {
    var basePrice = this.cardBasePrice(cid);
    var mult = 1;
    if (this.hasRelic('bargain_badge')) mult *= 0.8;
    var ev = this.currentEvent();
    if (ev && ev.shopMult) mult *= ev.shopMult;
    return Math.max(1, Math.round(basePrice * mult));
  };

  P.cardSellValue = function (cid) {
    var base = CAT[cid].purchase_price;
    var lv = this.owned[cid] || 0;
    var mults = C.LEVEL_PRICE_MULTS || [1, 1.2, 1.5, 2, 2.6, 3.4, 4.5, 6, 8];
    var total = 0;
    for (var i = 0; i < lv; i += 1) {
      total += Math.max(1, Math.round(base * mults[Math.min(i, mults.length - 1)]));
    }
    return Math.round(total * 0.5);
  };

  P.hasUpgradeable = function () {
    var self = this;
    return Object.keys(this.owned).some(function (id) { return self.owned[id] < 9; });
  };

  P.draw = function (kind, excludeSet) {
    excludeSet = excludeSet || {};
    var self = this;
    var tryPool = function (k) {
      var list = Object.keys(CAT).filter(function (id) {
        return (!k || CAT[id].kind === k) && (self.owned[id] || 0) < 9;
      });
      var unique = list.filter(function (id) { return !excludeSet[id]; });
      return unique.length ? unique : list;
    };
    kind = kind || this.rng.weighted(KINDS, [0.48, 0.28, 0.24]);
    var ids = tryPool(kind);
    if (!ids.length) ids = tryPool(null);
    if (!ids.length) {
      // Fallback only if literally every card in the game is Lv.9
      ids = Object.keys(CAT);
    }
    return this.rng.weighted(ids, ids.map(function (id) {
      var lv = self.owned[id] || 0;
      if (lv >= 9) return 0.001;
      if (!lv) return 1;
      return 1.8 * ([2, 5, 8].indexOf(lv) >= 0 ? 1.75 : 1);
    }));
  };

  P.roll = function (first, isNewDay) {
    if (first) {
      var line = ['纯茶', '奶茶', '果茶'][this.focus];
      var d1 = this.rng.choice(Object.keys(CAT).filter(function (id) { return CAT[id].line === line; }));
      var d2 = this.rng.choice(Object.keys(CAT).filter(function (id) { return CAT[id].kind === '饮品' && CAT[id].line !== line; }));
      var usedFirst = {};
      usedFirst[d1] = true;
      usedFirst[d2] = true;
      var s1 = this.draw('员工', usedFirst);
      usedFirst[s1] = true;
      var g1 = this.draw('设备', usedFirst);
      this.shop = [d1, d2, s1, g1];
      return;
    }
    var used = {};
    for (var k = 0; k < this.shop.length; k += 1) {
      if (this.locked[k] && this.shop[k]) used[this.shop[k]] = true;
    }
    var nextShop = new Array(this.shop.length);
    for (var j = 0; j < this.shop.length; j += 1) {
      if (this.locked[j]) {
        nextShop[j] = this.shop[j];
      } else {
        var picked = this.draw(null, used);
        nextShop[j] = picked;
        used[picked] = true;
      }
    }
    this.shop = nextShop;
    // Day 2 guarantee: at least 1 unlocked slot offers an active owned drink < Lv.3
    if (isNewDay && this.day === 2) {
      var targets = this.active['饮品'].filter(function (id) { return (this.owned[id] || 0) < 3; }, this);
      if (targets.length) {
        var alreadyHas = this.shop.some(function (id) { return targets.indexOf(id) >= 0; });
        if (!alreadyHas) {
          var openSlot = -1;
          for (var i = 0; i < this.shop.length; i += 1) {
            if (!this.locked[i]) { openSlot = i; break; }
          }
          if (openSlot >= 0) {
            this.shop[openSlot] = this.rng.choice(targets);
          }
        }
      }
    }
  };

  P.choices = function () {
    var result = [];
    KINDS.forEach(function (k) {
      this.active[k].forEach(function (id) {
        result = result.concat(this.selected[id] || []);
      }, this);
    }, this);
    return result;
  };

  P.options = function (cid, level) {
    return CAT[cid].upgrades.filter(function (u) {
      return u.level === level && R.preview_changes(cid, this.selected[cid] || [], u.id).some(function (d) {
        return Math.abs(d.after - d.before) > 1e-9;
      });
    }, this).map(function (u) { return u.id; });
  };

  P.refreshFee = function () {
    if (this.freeLeft > 0) return 0;
    return Math.min(60, 4 + this.refreshes * 4);
  };

  P.interestCap = function () {
    return C.INTEREST_CAP || 100;
  };

  P.calcInterest = function (cash) {
    var amt = Math.max(0, Number(cash === undefined ? this.cash : cash) || 0);
    var per100 = Math.round(100 * (C.INTEREST_RATE || 0.05));
    return Math.min(this.interestCap(), Math.floor(amt / 100) * per100);
  };

  P.triggerUpgradeResearch = function (cid, newLevel, afterReward) {
    if ([3, 6, 9].indexOf(newLevel) >= 0) {
      var options = this.options(cid, newLevel);
      requireOK(options.length >= 3, '研发候选不足。');
      this.pending = {
        card: cid,
        level: newLevel,
        options: this.rng.sample(options, 3),
        afterReward: !!afterReward,
        rerolled: false
      };
      return true;
    }
    return false;
  };

  P.command = function (action, arg) {
    arg = arg || {};
    requireOK(this.phase !== 'business', '营业中不能调整店铺。');
    if (this.pending) requireOK(action === 'choose' || action === 'reroll_research', '请先完成本次研发。');
    if (this.phase === 'reward' && !this.pending) {
      requireOK(['choose_relic', 'free_upgrade', 'skip_upgrade'].indexOf(action) >= 0, '请先领取本轮奖励。');
    }
    if (action === 'sell') {
      requireOK(this.phase === 'prep' || this.phase === 'rent', '当前阶段无法出售卡牌。');
    } else if (['buy', 'refresh', 'lock', 'activate', 'expand', 'start'].indexOf(action) >= 0) {
      requireOK(this.phase === 'prep', '请先进入下一天。');
    }

    var cid, kind, slot, level, fee;
    if (action === 'buy') {
      slot = arg.slot;
      requireOK(integer(slot, 0, 3), '货架无效。');
      cid = this.shop[slot];
      requireOK(!!cid, '这件商品已经售出。');
      level = this.owned[cid] || 0;
      fee = this.cardPrice(cid);
      requireOK(level < 9, '已达到Lv.9。');
      requireOK(this.cash >= fee, '现金不足。');
      var newLevel = level + 1;
      if ([3, 6, 9].indexOf(newLevel) >= 0) {
        requireOK(this.options(cid, newLevel).length >= 3, '研发候选不足。');
      }
      this.cash -= fee;
      this.owned[cid] = newLevel;
      this.shop[slot] = null;
      this.locked[slot] = false;
      kind = CAT[cid].kind;
      if (!level && this.active[kind].length < C.CAPS[this.store][KINDS.indexOf(kind)]) {
        this.active[kind].push(cid);
      }
      this.triggerUpgradeResearch(cid, newLevel, false);
    } else if (action === 'reroll_research') {
      requireOK(!!this.pending, '没有待选研发。');
      requireOK(!this.pending.rerolled, '本次研发已免费刷新过。');
      var allOpts = this.options(this.pending.card, this.pending.level);
      requireOK(allOpts.length >= 3, '研发候选不足。');
      var prevOpts = this.pending.options.slice();
      var freshOpts = allOpts.filter(function (uid) { return prevOpts.indexOf(uid) < 0; });
      var nextOpts = freshOpts.length >= 3
        ? this.rng.sample(freshOpts, 3)
        : freshOpts.concat(this.rng.sample(prevOpts, 3 - freshOpts.length));
      this.pending.options = nextOpts;
      this.pending.rerolled = true;
    } else if (action === 'choose') {
      requireOK(!!this.pending, '没有待选研发。');
      requireOK(this.pending.options.indexOf(arg.id) >= 0, '只能选择当前展示的候选。');
      cid = this.pending.card;
      var finishReward = !!this.pending.afterReward;
      (this.selected[cid] || (this.selected[cid] = [])).push(arg.id);
      this.pending = null;
      if (finishReward && this.phase === 'reward' && !this.pendingRelic && !this.freeUpgradePending) {
        this.next_day();
      }
    } else if (action === 'refresh') {
      fee = this.refreshFee();
      requireOK(this.cash >= fee, '现金不足。');
      this.cash -= fee;
      if (this.freeLeft > 0) {
        this.freeLeft -= 1;
        this.free = this.freeLeft > 0;
      } else {
        this.refreshes += 1;
      }
      this.refreshTotal += 1;
      if (this.hasRelic('refresh_gold')) {
        this.refreshGoldCount = (this.refreshGoldCount || 0) + 1;
      }
      this.roll(false, false);
    } else if (action === 'lock') {
      slot = arg.slot;
      requireOK(integer(slot, 0, 3) && !!this.shop[slot], '货架为空。');
      this.locked[slot] = !this.locked[slot];
    } else if (action === 'activate') {
      cid = arg.id;
      requireOK(!!this.owned[cid], '尚未拥有。');
      kind = CAT[cid].kind;
      slot = this.active[kind].indexOf(cid);
      if (slot >= 0) this.active[kind].splice(slot, 1);
      else {
        requireOK(this.active[kind].length < C.CAPS[this.store][KINDS.indexOf(kind)], '阵容已满，请先撤下一张。');
        this.active[kind].push(cid);
      }
    } else if (action === 'sell') {
      cid = arg.id;
      requireOK(!!this.owned[cid], '尚未拥有。');
      this.cash += this.cardSellValue(cid);
      delete this.owned[cid];
      delete this.selected[cid];
      kind = CAT[cid].kind;
      slot = this.active[kind].indexOf(cid);
      if (slot >= 0) this.active[kind].splice(slot, 1);
    } else if (action === 'expand') {
      requireOK(this.store < 6, '店铺已满级。');
      fee = C.EXPAND[this.store + 1];
      requireOK(this.cash >= fee, '现金不足。');
      this.cash -= fee;
      this.store += 1;
      var orderMap = {};
      Object.keys(CAT).forEach(function (k, idx) { orderMap[k] = idx; });
      KINDS.forEach(function (k, kIdx) {
        var cap = C.CAPS[this.store][kIdx];
        if (this.active[k].length >= cap) return;
        var benched = Object.keys(this.owned).filter(function (id) {
          return CAT[id] && CAT[id].kind === k && this.active[k].indexOf(id) < 0;
        }, this);
        benched.sort(function (a, b) {
          var diff = (this.owned[b] || 0) - (this.owned[a] || 0);
          return diff !== 0 ? diff : ((orderMap[a] || 0) - (orderMap[b] || 0));
        }.bind(this));
        for (var bi = 0; bi < benched.length && this.active[k].length < cap; bi += 1) {
          this.active[k].push(benched[bi]);
        }
      }, this);
    } else if (action === 'start') {
      requireOK(this.active['饮品'].length > 0, '请至少上阵一款饮品。');
      this.preBusinessSnapshot = this.toJSON();
      this.dayInterest = this.calcInterest(this.cash);
      this.lastReceipts = [];
      this.sim = new Sim({
        drinks: this.active['饮品'],
        staff: this.active['员工'],
        equipment: this.active['设备'],
        levels: R.clone(this.owned),
        selected: this.choices(),
        seed: this.rng.int(2147483647),
        days_carry: this.carry,
        prep_carry: this.prep_carry,
        demand: C.COUNTS[this.day - 1],
        day: this.day,
        rent: C.RENTS[this.day] || 0,
        base_demand: C.COUNTS[this.day - 1],
        market: R.market_for(this.day, this.focus),
        isolate_market: false,
        relics: this.relics.slice(),
        refresh_count: this.refreshTotal,
        refresh_gold_count: this.refreshGoldCount || 0,
        event: R.clone(this.currentEvent())
      });
      this.phase = 'business';
      this.remainder = 0;
      this.tick(0.025);
    } else if (action === 'continue') {
      requireOK(this.phase === 'settlement', '当前没有结算。');
      if (C.RENTS[this.day]) this.phase = 'rent';
      else this.next_day();
    } else if (action === 'pay') {
      requireOK(this.phase === 'rent', '尚未到交租日。');
      fee = C.RENTS[this.day];
      if (this.cash < fee) {
        this.phase = 'lost';
      } else {
        this.cash -= fee;
        if (this.day === 16) {
          this.phase = 'won';
        } else {
          var choices = Relics.rollChoices(this.relics, this.rng, 3);
          this.pendingRelic = choices.length ? choices : null;
          this.freeUpgradePending = this.hasUpgradeable();
          if (this.pendingRelic || this.freeUpgradePending) {
            this.phase = 'reward';
          } else {
            this.next_day();
          }
        }
      }
    } else if (action === 'choose_relic') {
      requireOK(this.phase === 'reward' && !!this.pendingRelic, '当前没有待选镇店之宝。');
      requireOK(this.pendingRelic.indexOf(arg.id) >= 0, '只能选择当前展示的镇店之宝。');
      this.relics.push(arg.id);
      this.pendingRelic = null;
      if (!this.freeUpgradePending && !this.pending) {
        this.next_day();
      }
    } else if (action === 'free_upgrade') {
      requireOK(this.phase === 'reward' && !this.pendingRelic && this.freeUpgradePending, '当前无法使用免费特训券。');
      cid = arg.id;
      requireOK(!!this.owned[cid] && this.owned[cid] < 9, '请选择尚未满级的已拥有卡牌。');
      var targetLevel = this.owned[cid] + 1;
      if ([3, 6, 9].indexOf(targetLevel) >= 0) {
        requireOK(this.options(cid, targetLevel).length >= 3, '研发候选不足。');
      }
      this.owned[cid] = targetLevel;
      this.freeUpgradePending = false;
      var spawned = this.triggerUpgradeResearch(cid, targetLevel, true);
      if (!spawned) {
        this.next_day();
      }
    } else if (action === 'skip_upgrade') {
      requireOK(this.phase === 'reward' && !this.pendingRelic, '请先选择镇店之宝。');
      this.freeUpgradePending = false;
      this.next_day();
    } else {
      throw Error('未知操作。');
    }

    this.version += 1;
    this.cash = money(this.cash);
  };

  P.rollbackBusiness = function () {
    if (!this.preBusinessSnapshot) return false;
    var snap = R.clone(this.preBusinessSnapshot);
    FIELDS.forEach(function (k) { this[k] = R.clone(snap[k]); }, this);
    this.rng = R.Rng.fromJSON(snap.rng);
    this.sim = null;
    this.preBusinessSnapshot = null;
    this.phase = 'prep';
    this.remainder = 0;
    return true;
  };

  P.tick = function (seconds) {
    requireOK(finite(seconds) && seconds >= 0, '无效的营业时间。');
    if (this.phase !== 'business' || seconds === 0) return;
    var total = this.remainder + Math.min(seconds, this.sim.limit + 1);
    var steps = Math.floor((total + 1e-9) / 0.025);
    this.remainder = Math.max(0, total - steps * 0.025);
    if (steps && this.sim.advance(steps * 0.025)) {
      var result = this.sim.result();
      var interest = this.dayInterest || 0;
      this.cash = money(this.cash + result.income + interest);
      this.carry = result.carry;
      this.prep_carry = R.clone(this.sim.end_prep || {});
      this.lastReceipts = R.clone(this.sim.receipts || []);
      var record = R.clone(result);
      record.day = this.day;
      record.interest = interest;
      this.dayInterest = 0;
      this.history.push(record);
      this.sim = null;
      this.preBusinessSnapshot = null;
      this.phase = 'settlement';
      this.remainder = 0;
    }
  };

  P.next_day = function () {
    this.day += 1;
    this.phase = 'prep';
    this.freeLeft = this.hasRelic('bargain_badge') ? 2 : 1;
    this.free = true;
    this.refreshes = 0;
    this.dayInterest = 0;
    this.sim = null;
    this.preBusinessSnapshot = null;
    this.lastReceipts = [];
    this.remainder = 0;
    this.pendingRelic = null;
    this.freeUpgradePending = false;
    if ([5, 9, 13].indexOf(this.day) >= 0) {
      this.focus = this.rng.int(3);
      this.cycleBoss = Events.rollBoss(this.usedBosses, this.rng);
      this.usedBosses.push(this.cycleBoss);
    }
    if (C.RENTS[this.day]) {
      this.dayEvent = this.cycleBoss;
    } else {
      this.dayEvent = Events.rollDaily(this.dayEvent, this.rng);
    }
    this.roll(false, true);
  };

  function buildBusinessView(s) {
    var biz = {
      elapsed: s.time,
      limit: s.limit,
      normal_limit: s.normal_limit,
      carry_ratio: s.carry_ratio,
      income: s.stats.income,
      remaining: s.customers.length - s.processed + s.active(),
      waiting: s.customers.length - s.processed,
      lines: {},
      receipts: R.clone(s.receipts),
      events: R.clone(s.events.slice(-50)),
      eventSeq: s.event_seq || s.events.length,
      overtime: s.time >= s.normal_limit,
      hasCooler: s.equipment.indexOf('cooler') >= 0,
      hasShaker: s.equipment.indexOf('shaker') >= 0,
      shakerCap: 5 + Math.trunc(s.sp('shaker', 'shaker_cap_add')),
      coldBrewPct: Math.round((0.35 + s.sp('cooler', 'cold_brew_bonus')) * 100),
      perfectTip: (s.hasRelic('perfect_bell') ? 6 : 2) * (s.ev && s.ev.perfectTipMult ? s.ev.perfectTipMult : 1) + (s.ev && s.ev.perfectFlatBonus ? s.ev.perfectFlatBonus : 0),
      normalTip: (s.ev && s.ev.normalPenalty ? -s.ev.normalPenalty : 0),
      perfectBonus: (s.hasRelic('perfect_bell') ? 6 : 2) * (s.ev && s.ev.perfectTipMult ? s.ev.perfectTipMult : 1) + (s.ev && s.ev.perfectFlatBonus ? s.ev.perfectFlatBonus : 0),
      normalBonus: (s.ev && s.ev.normalPenalty ? -s.ev.normalPenalty : 0)
    };
    Object.keys(s.lines).forEach(function (id) {
      var l = s.lines[id];
      biz.lines[id] = {
        id: id,
        level: l.level,
        progress: l.orders.length ? Math.min(1, l.work / l.duration) : 0,
        prep: l.prep,
        prepCap: s.cap(l),
        prepReductionPct: Math.min(85, Math.round(l.prep * (10 + s.p(l, 'prep_reduction') * 100))),
        sugar: l.sugar,
        sugarProgress: l.sugar_progress || 0,
        haste: l.haste,
        idle: l.idle,
        ready: l.ready,
        readyCap: s.ready_cap ? s.ready_cap() : 1,
        coldProgress: Math.max(0, Math.min(1, ((l.flags && l.flags.cold_progress) || 0) / 1.0)),
        deepReady: !!(l.flags && l.flags.deep_ready),
        coldCharge: Number((1 + s.sp('cooler', 'ready_charge')).toFixed(1)),
        shakerStreak: s.equipment.indexOf('shaker') >= 0 ? ((l.counters && l.counters.shaker_streak) || 0) : 0,
        orders: l.orders.map(function (o) {
          var req = s.required_grade(o.customer);
          var eff = o.eff_grade !== undefined ? o.eff_grade : (l.level + s.extra_quality(o.customer, l, o.cups) + s.staff_quality(o.customer));
          return {
            id: o.customer.id,
            drink: id,
            cups: o.cups,
            done: o.done,
            student: o.customer.student,
            reqLine: o.customer.line,
            grade: req,
            lineLevel: l.level,
            effGrade: eff,
            gradeOk: eff >= req,
            lineOk: CAT[id].line === o.customer.line || s.hasRelic('house_special'),
            redirected: !!(o.flags && o.flags.redirected),
            coldBrew: !!(o.flags && o.flags.cold_brew),
            estQuality: o.quality
          };
        })
      };
    });
    return biz;
  }

  P.liveView = function (prevView) {
    if (!this.sim || !prevView || prevView.phase !== 'business' || prevView.day !== this.day) {
      return this.view();
    }
    var next = Object.assign({}, prevView);
    next.business = buildBusinessView(this.sim);
    return next;
  };

  P.view = function () {
    var data = {};
    FIELDS.forEach(function (k) { data[k] = R.clone(this[k]); }, this);
    data.caps = C.CAPS[this.store].slice();
    data.rent = C.RENTS[this.day] || null;
    data.expand = this.store < 6 ? C.EXPAND[this.store + 1] : null;
    data.next_caps = this.store < 6 ? C.CAPS[this.store + 1].slice() : null;
    data.refresh_fee = this.refreshFee();
    data.interest_preview = this.calcInterest(this.cash);
    data.interest_cap = this.interestCap();
    data.shop_prices = this.shop.map(function (id) { return id ? this.cardPrice(id) : null; }, this);
    data.shop_base_prices = this.shop.map(function (id) { return id ? this.cardBasePrice(id) : null; }, this);
    data.sell_prices = {};
    Object.keys(this.owned).forEach(function (id) { data.sell_prices[id] = this.cardSellValue(id); }, this);
    data.event_info = R.clone(this.currentEvent());
    data.boss_info = R.clone(Events.get(this.cycleBoss));
    data.relic_infos = this.relics.map(function (id) { return R.clone(Relics.get(id)); }).filter(Boolean);
    var covered = { '纯茶': false, '奶茶': false, '果茶': false };
    (this.active['饮品'] || []).forEach(function (id) {
      var line = CAT[id] && CAT[id].line;
      if (line && Object.prototype.hasOwnProperty.call(covered, line)) covered[line] = true;
    });
    data.covered_lines = covered;
    var activeSet = {};
    KINDS.forEach(function (k) {
      (this.active[k] || []).forEach(function (id) { activeSet[id] = true; });
    }, this);
    data.bench_count = Object.keys(this.owned).filter(function (id) { return !activeSet[id]; }).length;
    var mk = R.market_for(this.day, this.focus);
    data.focus_share = Math.round((mk.line_weights[this.focus] || 0.5) * 100);
    if (this.pendingRelic) {
      data.pending_relic_infos = this.pendingRelic.map(function (id) { return R.clone(Relics.get(id)); }).filter(Boolean);
    }
    if (this.pending) {
      data.option_changes = {};
      this.pending.options.forEach(function (uid) {
        data.option_changes[uid] = R.preview_changes(this.pending.card, this.selected[this.pending.card] || [], uid);
      }, this);
    }
    var selected = [];
    Object.keys(this.selected).forEach(function (id) { selected = selected.concat(this.selected[id]); }, this);
    var params = R.parameters(selected);
    var efficiency = (this.hasRelic('turbo_gear') ? 0.08 : 0) + this.active['设备'].reduce(function (n, id) {
      return n + CAT[id].ordinary_growth[this.owned[id] - 1];
    }.bind(this), 0);
    data.current_stats = {};
    Object.keys(this.owned).forEach(function (id) {
      var card = CAT[id],
          growth = card.ordinary_growth[this.owned[id] - 1],
          p = params[id] || {},
          effective = {};
      Object.keys(p).forEach(function (k) { effective[k] = R.effective_value(id, k, p); });
      var current = { level: this.owned[id], params: effective, rawParams: R.clone(p) };
      if (card.kind === '饮品') {
        current.sale = growth + (this.hasRelic('refresh_gold') ? Math.min(6, 0.5 * (this.refreshGoldCount || 0)) : 0);
        current.seconds = card.seconds * (p.time_mult === undefined ? 1 : p.time_mult) / (1 + efficiency);
      } else if (card.kind === '员工') {
        current.normal_time = growth + (p.normal_time || 0);
      } else {
        current.efficiency = growth;
      }
      data.current_stats[id] = current;
    }, this);

    if (this.sim) {
      data.business = buildBusinessView(this.sim);
    }
    return data;
  };

  P.toJSON = function () {
    if (this.phase === 'business' && this.preBusinessSnapshot) {
      return R.clone(this.preBusinessSnapshot);
    }
    var data = {
      schema: 4,
      fingerprint: root.MINITOOL_FINGERPRINT,
      rng: this.rng.toJSON(),
      sim: this.sim ? this.sim.toJSON() : null
    };
    FIELDS.forEach(function (k) { data[k] = R.clone(this[k]); }, this);
    return data;
  };

  function migrate(raw) {
    if (!plain(raw)) return raw;
    var data = R.clone(raw);
    if (data.schema === 3) {
      data.lastReceipts = (data.sim && Array.isArray(data.sim.receipts)) ? R.clone(data.sim.receipts) : [];
      var hasRefreshGold = Array.isArray(data.relics) && data.relics.indexOf('refresh_gold') >= 0;
      data.refreshGoldCount = hasRefreshGold ? Math.min(12, Math.max(0, data.refreshTotal || 0)) : 0;
      if (data.phase === 'settlement' || data.phase === 'rent' || data.phase === 'reward' || data.phase === 'won' || data.phase === 'lost') {
        data.sim = null;
      }
      data.schema = 4;
    }
    if (data.schema === 4) {
      if (!Array.isArray(data.lastReceipts)) data.lastReceipts = [];
      if (typeof data.refreshGoldCount !== 'number' || !isFinite(data.refreshGoldCount) || data.refreshGoldCount < 0) {
        data.refreshGoldCount = 0;
      }
      if (typeof data.dayInterest !== 'number' || !isFinite(data.dayInterest) || data.dayInterest < 0) {
        data.dayInterest = 0;
      }
      if (!Array.isArray(data.relics)) data.relics = [];
      if (!Array.isArray(data.usedBosses)) data.usedBosses = [];
      if (typeof data.freeLeft !== 'number') data.freeLeft = data.free ? 1 : 0;
      if (typeof data.refreshTotal !== 'number') data.refreshTotal = 0;
      if (!data.dayEvent) data.dayEvent = Events.OPENING.id;
      if (!data.cycleBoss) data.cycleBoss = Events.BOSS[0].id;
    }
    return data;
  }

  function validate(data) {
    var bad = '存档数据版本已更新或已损坏，请重新开店。';
    requireOK(plain(data) && data.schema === 4, bad);
    requireOK(integer(data.day, 1, 16) && integer(data.store, 1, 6) && finite(data.cash) && data.cash >= 0, bad);
    requireOK(['prep', 'business', 'settlement', 'rent', 'reward', 'won', 'lost'].indexOf(data.phase) >= 0, bad);
    requireOK(plain(data.owned) && plain(data.active) && plain(data.selected) && Array.isArray(data.history), bad);
    requireOK(Object.keys(data.owned).every(function (id) { return !!CAT[id]; }), bad);
    requireOK(KINDS.every(function (k) {
      return Array.isArray(data.active[k]) && data.active[k].every(function (id) { return !!CAT[id]; });
    }), bad);
    requireOK(Object.keys(data.selected).every(function (id) {
      return !!CAT[id] && Array.isArray(data.selected[id]) && data.selected[id].every(function (uid) { return !!R.upgrades[uid]; });
    }), bad);
    requireOK(Array.isArray(data.shop) && data.shop.length === 4 && data.shop.every(function (id) { return id === null || !!CAT[id]; }), bad);
    requireOK(Array.isArray(data.locked) && data.locked.length === 4, bad);
    requireOK(plain(data.rng) && integer(data.rng.state, 1, 2147483646), bad);
    requireOK(Array.isArray(data.relics) && data.relics.every(function (id) { return !!Relics.get(id); }), bad);
    requireOK(data.pendingRelic === null || (Array.isArray(data.pendingRelic) && data.pendingRelic.length > 0), bad);
    requireOK(Array.isArray(data.lastReceipts), bad);
    if (data.phase === 'business') {
      requireOK(plain(data.sim) && plain(data.sim.lines) && Array.isArray(data.sim.customers) && Array.isArray(data.sim.receipts), bad);
    } else if (data.phase === 'prep') {
      requireOK(!data.sim, bad);
    }
  }

  Game.fromJSON = function (catalog, payload) {
    var data = migrate(payload);
    validate(data);
    var game = Object.create(P);
    FIELDS.forEach(function (k) { game[k] = R.clone(data[k]); }, this);
    // Clamp legacy saves (e.g. 5 active drinks under older Lv.6 cap) back to bench safely
    KINDS.forEach(function (k, kIdx) {
      var cap = C.CAPS[game.store][kIdx];
      if (Array.isArray(game.active[k]) && game.active[k].length > cap) {
        game.active[k] = game.active[k].slice(0, cap);
      }
    });
    game.preBusinessSnapshot = null;
    game.rng = R.Rng.fromJSON(data.rng);
    game.sim = data.phase === 'business' && data.sim ? Sim.fromJSON(data.sim) : null;
    return game;
  };

  root.MinitoolGame = { Game: Game, constants: C };
}(typeof window !== 'undefined' ? window : globalThis));

(function (global) {
  'use strict';

  var catalog = global.MINITOOL_CATALOG;
  var Game = global.MinitoolGame.Game;
  var Relics = global.MinitoolRelics;
  var Events = global.MinitoolEvents;
  var SAVE_KEY = 'street-tea-pwa-v1';

  var liveGame = null;

  function buildView(game) {
    return game.view();
  }

  function loadRaw() {
    var local = global.localStorage;
    if (!local) return null;
    return local.getItem(SAVE_KEY);
  }

  function save(gameOrState) {
    try {
      var local = global.localStorage;
      if (!local) return false;
      var g = liveGame || (gameOrState && gameOrState._save ? Game.fromJSON(catalog, gameOrState._save) : null);
      if (!g) return false;
      if (g.phase === 'business' && !g.preBusinessSnapshot) return false;
      local.setItem(SAVE_KEY, JSON.stringify(g.toJSON()));
      return true;
    } catch (e) {
      return false;
    }
  }

  function backupCorrupt(raw) {
    try {
      var local = global.localStorage;
      if (local && raw) local.setItem(SAVE_KEY + '.bak', raw);
    } catch (e) {}
  }

  function load() {
    return new Promise(function (resolve) {
      var raw = null;
      try {
        raw = loadRaw();
        if (!raw) {
          liveGame = new Game(catalog);
          save(liveGame);
          resolve(buildView(liveGame));
          return;
        }
        var parsed = JSON.parse(raw);
        liveGame = Game.fromJSON(catalog, parsed);
        resolve(buildView(liveGame));
      } catch (e) {
        // Corrupted or incompatible save: back up raw payload and notify UI.
        backupCorrupt(raw);
        liveGame = new Game(catalog);
        save(liveGame);
        var fresh = buildView(liveGame);
        fresh._notice = '存档数据已损坏或版本不兼容，旧存档已备份，已为你重新开店。';
        resolve(fresh);
      }
    });
  }

  function command(state, action, arg) {
    arg = arg || {};
    if (action === 'new') {
      liveGame = new Game(catalog);
      save(liveGame);
      return buildView(liveGame);
    }
    if (!liveGame) {
      liveGame = new Game(catalog);
    }
    if (action === 'buy' && arg.id && arg.slot === undefined) {
      arg.slot = liveGame.shop.indexOf(arg.id);
    }
    liveGame.command(action, arg);
    save(liveGame);
    return buildView(liveGame);
  }

  function rollbackBusiness() {
    if (!liveGame) return null;
    if (!liveGame.rollbackBusiness()) return buildView(liveGame);
    save(liveGame);
    return buildView(liveGame);
  }

  function tick(state, seconds) {
    if (!liveGame) return state;
    if (liveGame.phase !== 'business' || !(seconds > 0)) return buildView(liveGame);
    var prevPhase = liveGame.phase;
    liveGame.tick(seconds);
    if (liveGame.phase !== prevPhase) {
      save(liveGame);
      return buildView(liveGame);
    }
    return liveGame.liveView ? liveGame.liveView(state) : buildView(liveGame);
  }

  global.MiniGameCore = {
    catalog: catalog,
    relics: Relics ? Relics.LIST : [],
    events: Events ? { opening: Events.OPENING, daily: Events.DAILY, boss: Events.BOSS } : {},
    constants: global.MinitoolGame.constants,
    load: load,
    save: save,
    command: command,
    rollbackBusiness: rollbackBusiness,
    tick: tick,
    tickLive: tick
  };
}(typeof window !== 'undefined' ? window : globalThis));
