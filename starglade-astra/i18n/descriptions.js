// Keyed by the original copy. Many pilots share a skill description.
const descriptions = {
  // sola
  "A Tide lancer who crosses walls on a ray of daylight. Her first strike after gliding burns with stored light.":
    "潮汐阵营的枪骑士，能踏着日光越过高墙。滑翔后的第一次攻击会释放积蓄的光能，灼烧敌人。",
  "Reach and poke with a lance of light":
    "用光枪在远处消耗敌人",
  "Deal magic damage through minions, stopping at the first enemy Pilot or garden creature.":
    "光箭穿透小兵并造成魔法伤害，命中首个敌方英雄或野怪后停止。",
  "Pierce lane minions with a bolt of light":
    "发射光箭，穿透线上的小兵",
  "Trace a dial of sunlight. After a short delay it erupts, dealing magic damage and slowing enemies by 30% for 1.5 seconds.":
    "以日光勾勒出日晷。短暂延迟后，日晷爆发，造成魔法伤害并使敌人减速 30%，持续 1.5 秒。",
  "A ring of light that erupts and slows":
    "引爆光环，使敌人减速",
  "Sola glides along the ground over low walls. Her next attack within 4 s deals bonus magic damage.":
    "索拉贴地滑翔，能越过矮墙。4 秒内的下一次普攻造成额外魔法伤害。",
  "Cross a low wall and charge your next strike":
    "越过矮墙，强化下一次普攻",
  "Sola braces, then holds a great beam of light down a long line, burning everything in it.":
    "索拉站稳蓄力，随后持续射出一道长长的光束，灼烧沿途所有敌人。",
  "Hold a great beam of light down a long line":
    "持续向远处射出强光",

  // vesk
  "An Ember smith who guards the furnaces of Aster Reach. The heat stored in his armor bursts out when his shield breaks.":
    "守护星穹之境熔炉的余烬阵营铁匠。护盾破碎时，铠甲中积蓄的热量会瞬间迸发。",
  "Dive in and hold the line":
    "突入敌阵，坚守前线",
  "Open a seam of molten stone. It deals physical damage and slows enemies along its path by 35% for 1.5 seconds.":
    "劈开一道熔岩裂隙，对沿途敌人造成物理伤害并使其减速 35%，持续 1.5 秒。",
  "Split the ground to slow a line of enemies":
    "劈裂地面，使直线上的敌人减速",
  "A shell of ember light shields Vesk for 3 s. When it ends or breaks it bursts, burning enemies around him.":
    "维斯克获得持续 3 秒的余烬护盾。护盾消失或破碎时会爆裂，灼烧周围的敌人。",
  "A burning shield that bursts when it ends":
    "烈焰护盾消失时爆裂",
  "Vesk leaps to a point, over low walls. The landing deals physical damage around him and stuns for 0.5 s.":
    "维斯克跃向指定地点，可越过矮墙。落地时对周围敌人造成物理伤害并使其眩晕 0.5 秒。",
  "Leap a low wall and stun on landing":
    "跃过矮墙，落地时眩晕敌人",
  "Vesk raises his hammer, then brings it down: a great circle ahead of him erupts for physical damage and a 1 s stun. Nothing slows or stops the wind-up.":
    "维斯克举锤蓄力后猛砸地面，引爆前方大片圆形区域，造成物理伤害并使敌人眩晕 1 秒。蓄力无法被延缓或打断。",
  "Bring the hammer down: a great circle stuns":
    "重锤落地，眩晕大范围内的敌人",

  // kiri
  "Kiri patrols the high passes above the city. Bend the wind around walls and strike from above.":
    "绮莉在城外的高山隘口巡逻。让疾风绕过墙角，再从空中突袭。",
  "Cast a crescent of wind. It can bounce off two walls before striking the first enemy in its path.":
    "掷出一道弧形风刃，命中路径上的首个敌人。风刃最多可在墙面上弹射两次。",
  "Raise a wind shield for 2.1 seconds. Move 37% faster while it holds.":
    "获得持续 2.1 秒的风盾。护盾存在时，移动速度提高 37%。",
  "Vault over low walls. Your next attack within 4 seconds deals extra damage.":
    "翻越矮墙，4 秒内的下一次普攻造成额外伤害。",
  "Ride a storm to the target. A shock wave on landing stuns nearby enemies for 1 second.":
    "乘风暴飞向目标。落地时掀起冲击波，使附近敌人眩晕 1 秒。",

  // orro
  "A clockwork conductor who locks down a lane with gilded feathers and peals of thunder.":
    "这位发条指挥家用鎏金羽毛和雷鸣般的钟声封锁兵线。",
  "Loose a fan of three feathers. Overlapping paths count as one hit per enemy.":
    "向扇形区域射出三根羽毛。即使弹道重叠，每个敌人也只会被命中一次。",
  "Mark a patch of air. A bell falls after a short delay, stunning enemies for 0.85 seconds.":
    "在空中标记一片区域。短暂延迟后，巨钟落下，使敌人眩晕 0.85 秒。",
  "Spread both wings and swoop over low walls. Your next strike hits harder.":
    "展翅俯冲，飞越矮墙，强化下一次普攻。",
  "Sound a chime around you. Its shock wave knocks Pilots away and stuns for 1.2 seconds.":
    "敲响巨钟，释放环形冲击波，击退敌方英雄并使其眩晕 1.2 秒。",

  // vela
  "Vela bends gravity between two moons. Draw enemies into the path of a returning ring.":
    "薇拉能扭曲双月之间的引力。将敌人拉到光环回旋的路线上。",
  "Send a ring out and back. Each pass can hit every enemy once.":
    "掷出一枚会飞回的光环。去程和回程可各命中每个敌人一次。",
  "Knot two ribbons around a point. Enemies slide to the crossing and slow by 26%.":
    "让两条丝带交织于一点。敌人会被拉向交点并减速 26%。",
  "Flip over low walls and scatter sparks on landing.":
    "翻越矮墙，落地时迸出火花。",
  "Unwind both ribbons into a wide spiral of gravity that deals repeated damage for 0.77 seconds.":
    "展开双带，形成巨大的引力螺旋，在 0.77 秒内多次造成伤害。",

  // pip
  "Tavi kept the gates standing during the siege. Lay traps across escape routes and cut off a retreat with flares.":
    "塔薇曾在围城战中守住城门。在敌人的退路上布设陷阱，再用信号弹封路。",
  "Launch a bright flare. It bursts on the first enemy or at maximum range.":
    "发射一枚明亮信号弹，命中首个敌人或达到最大射程时爆炸。",
  "Wind a coil under the road. It arms after 0.45 seconds and lasts 12 seconds. The first enemy Pilot to cross it is stunned for one second.":
    "在地下埋设发条陷阱，0.45 秒后生效，持续 12 秒。首个踩中的敌方英雄会眩晕 1 秒。",
  "Roll forward and release a burst of pressure that briefly stuns nearby enemies.":
    "向前翻滚，释放冲击波，使附近敌人短暂眩晕。",
  "Fire three flares in a line across the target. Each blast slows enemies by 30%.":
    "向目标区域发射三枚排成直线的信号弹，每次爆炸都会使敌人减速 30%。",

  // rook
  "An astronomer who draws sight lines between stars. Use a beacon flare to set up a distant shot.":
    "在群星间寻找瞄准线的天文学家。先用照明弹锁定目标，再从远处出击。",
  "Draw back and send a shaft of starlight through every enemy in its path.":
    "蓄力射出一道星光，穿透路径上的所有敌人。",
  "Light up an area for 4 seconds. Reveal Pilots in the flash and mark them to take 20% more damage from you.":
    "照亮一片区域，持续 4 秒。闪光会使敌方英雄显形并标记他们。你对被标记英雄的伤害提高 20%。",
  "Spring toward the pointer and draw an empowered shot. Fire it within 4 seconds.":
    "跃向指针所指的位置。4 秒内可射出一次强化普攻。",
  "Hold your position, then thread a far-reaching ray of light through anything in the way.":
    "原地蓄力，随后射出一道极远的光线，贯穿沿途所有目标。",

  // ossa
  "A walking sanctuary of jade and brass. Step between your allies and danger.":
    "由翡翠与黄铜构成的移动堡垒。挺身挡在队友和危险之间。",
  "Strike the road ahead with a rolling pulse that briefly stuns enemies.":
    "向前方地面击出一道滚滚涌动的冲击波，使敌人短暂眩晕。",
  "Brace both drum shields for 3 seconds. Nearby allies take 35% less damage while the shield holds.":
    "架起双面鼓盾，持续 3 秒。护盾存在时，附近友军受到的伤害降低 35%。",
  "Charge shoulder first. The impact stuns enemies caught at the end of the rush.":
    "挺肩向前冲锋，使冲锋终点处的敌人眩晕。",
  "Set off a tremor that launches nearby enemies into the air and stuns them for 1.55 seconds.":
    "引发地震，击飞附近敌人并使其眩晕 1.55 秒。",

  // luma
  "Luma knows every rooftop in Aster Reach. When a patrol goes missing, she sends her paper swallows ahead and brings the wounded home.":
    "露玛熟悉星穹之境的每一处屋顶。每当巡逻队失联，她就会派出纸燕探路，将伤员带回家。",
  "Send a folded dart straight ahead. The first enemy hit takes magic damage and slows by 24%.":
    "向前掷出折纸飞镖，对命中的首个敌人造成魔法伤害并使其减速 24%。",
  "Unfold a paper seal that heals you and your allies inside the circle.":
    "展开纸符，治疗圆形区域内的自己和友军。",
  "Draw silk threads tight across the ground. Enemies caught inside cannot move or dash for 1.4 seconds.":
    "在地面绷紧丝线。被缠住的敌人在 1.4 秒内无法移动或突进。",
  "Release a flock of paper swallows. Nearby allied Pilots recover health and shed slows and roots.":
    "放出一群纸燕，恢复附近友方英雄的生命值，并解除其减速和禁锢效果。",

  // nix
  "Nix hunts from the rooftops. Use cover to isolate a target and strike from the side.":
    "尼克斯在屋顶上伺机而动。利用掩护孤立目标，从侧翼发动袭击。",
  "Sweep both claws in crossing arcs directly ahead.":
    "向正前方挥动双爪，划出两道交错的弧线。",
  "Slip out of sight for 2.75 seconds and gain 24% speed. Attacking, losing the veil or getting too close reveals you.":
    "隐身 2.75 秒，移动速度提高 24%。发动攻击、失去遮蔽或过于靠近敌人时会显形。",
  "Pounce over a wall and stun enemies at the landing point for half a second.":
    "扑过墙壁，使落点处的敌人眩晕 0.5 秒。",
  "Rush your claws through a short, wide arc. Targets below 35% health take 40% more damage.":
    "挥爪横扫面前的扇形区域。对生命值低于 35% 的目标造成的伤害提高 40%。",

  // tor
  "Hold the pass with a wool guard. Strike while the guard holds, or let it break in the middle of a crowd.":
    "披上羊毛护甲扼守关口。趁护甲尚在时出击，或让它在敌群中破裂。",
  "Split a short line of rock. The blow slows enemies by 28% and hits 30% harder while guarded.":
    "劈开前方一小段岩石，使敌人减速 28%。有护盾时伤害提高 30%。",
  "Guard for 2.6 seconds. The mantle scatters hot shards around you when it breaks or expires.":
    "获得持续 2.6 秒的护盾。护盾破碎或消失时，披风会向四周溅射炽热碎片。",
  "Bound over a low wall and briefly stun the enemies where you land.":
    "跃过矮墙，落地时使附近敌人短暂眩晕。",
  "Brace against crowd control, then collapse the slope in front of you. Stuns for 1.15 seconds.":
    "稳住身形抵御控制，随后引发前方山崩，使敌人眩晕 1.15 秒。",

  // brin
  "Drag a group into a whirlpool, then dive through the middle to set up a pressure burst.":
    "把敌人卷入漩涡，潜入漩涡中央，再释放高压冲击波。",
  "A dense current cuts through a line of enemies, slowing them by 26% for 1.3 seconds.":
    "一股激流切过直线上的敌人，使其减速 26%，持续 1.3 秒。",
  "Open a whirlpool that draws enemies halfway to its center after a short delay.":
    "召唤漩涡。短暂延迟后，将敌人拉向中心，拉动距离为其与中心间距的一半。",
  "Dive over low walls. Your next attack within 4 seconds deals bonus magic damage.":
    "俯冲越过矮墙。4 秒内的下一次普攻造成额外魔法伤害。",
  "Brace, then release a pressure wave around you. Stuns for a second and hits slowed targets 25% harder.":
    "蓄力后向四周释放高压波，使敌人眩晕 1 秒。对已减速目标的伤害提高 25%。",

  // senn
  "Cut through the lane with folded paper. Hit a Pilot with your kite to bring your next leap closer.":
    "让折纸划过兵线。用风筝命中英雄，可以更快地再次起跳。",
  "A paper kite slices through the wave. Hitting a Pilot restores 2 seconds of Slack line.":
    "纸鸢划过兵线。命中英雄可使「放线」的冷却时间缩短 2 秒。",
  "Stretch kite string across a circle. Foes inside are rooted for one second when it tightens.":
    "用风筝线围出一片圆形区域。线收紧时，区域内的敌人会被禁锢 1 秒。",
  "Ride a gust over a low wall, scattering sharp paper folds on landing.":
    "乘风跃过矮墙，落地时散出锋利的折纸。",
  "Draw a long ribbon across the field. It deals magic damage in five pulses over 0.8 seconds.":
    "铺开一条长丝带，在 0.8 秒内造成 5 次魔法伤害。",

  // eira
  "Lay down frost before committing to a long shot. Slowed targets freeze in the path of your quill.":
    "先铺下冰霜，再从远处射击。冰羽会冻住沿途已减速的英雄。",
  "Pierce a line of enemies. Slowed Pilots are rooted for 0.85 seconds.":
    "穿透直线上的敌人，禁锢已减速的敌方英雄 0.85 秒。",
  "Snow hits the ground after a short delay, slowing enemies by 35% for 2 seconds.":
    "短暂延迟后降下大雪，使敌人减速 35%，持续 2 秒。",
  "Hop across a narrow gap. Your next attack within 4 seconds deals bonus magic damage.":
    "跃过狭窄的裂隙，4 秒内的下一次普攻造成额外魔法伤害。",
  "Send a single broad front of ice down the lane. It deals 20% more damage to slowed targets.":
    "沿兵线释放一道宽阔的寒潮。对已减速目标的伤害提高 20%。",

  // tarn
  "Hunt through the gardens. Use the trail left by a clean hit to bring your guard back sooner.":
    "在野区追猎。精准命中猎物，沿着踪迹更快地恢复护盾。",
  "A cedar leaf hits the first enemy, slowing it by 24%. Hitting a Pilot cuts 3 seconds off Barkskin.":
    "雪松叶命中首个敌人，使其减速 24%。命中英雄可使「树皮护盾」的冷却时间缩短 3 秒。",
  "Take cover in a light bark shield. Move 27% faster for up to 2.4 seconds while it holds.":
    "获得轻盈的树皮护盾。护盾存在时，移动速度提高 27%，最多持续 2.4 秒。",
  "Skip a small wall. Your next attack within 4 seconds lands a second physical hit.":
    "跃过矮墙，4 秒内的下一次普攻额外造成一次物理伤害。",
  "Leap over terrain and pin nearby enemies with the landing. Stuns for 0.8 seconds.":
    "跃过地形，落地时使附近敌人眩晕 0.8 秒。",

  // ibis
  "Circle the edge of a fight, then cross the gap. A clean landing sets up your sweeping finish.":
    "在战场边缘游走，找准时机跃入战局。落得准，就能横扫全场。",
  "Sweep the ground ahead. Hitting a Pilot restores 2 seconds of Skim.":
    "横扫前方地面。命中英雄可使「掠水」的冷却时间缩短 2 秒。",
  "Gain a 2.3 second shield and 32% movement speed while it holds.":
    "获得持续 2.3 秒的护盾。护盾存在时，移动速度提高 32%。",
  "Clear a low wall and snare nearby enemies in reeds. Stuns for 0.65 seconds.":
    "跃过矮墙，用芦苇缠住附近敌人，使其眩晕 0.65 秒。",
  "Sweep four currents through a short, wide path. Each pulse deals up to 33% more damage as the target loses health.":
    "向前方近距离横扫四道水流。目标生命值越低，每道水流造成的伤害越高，最多提高 33%。",

  // fen
  "Steer rivals into a narrow lane with bitter fruit, then drop a heavy harvest crate from above.":
    "用苦果把对手逼进狭道，再从上方砸下一箱沉甸甸的收成。",
  "A polished fruit stone strikes the first enemy. Hitting a Pilot restores 2.5 seconds of Sidestep.":
    "用磨光的果核击中首个敌人。命中英雄可使「侧步」的冷却时间缩短 2.5 秒。",
  "Scatter slippery peels across a patch of ground. Enemies hit lose 40% movement speed for 1.6 seconds.":
    "在地面撒下湿滑的果皮，使敌人减速 40%，持续 1.6 秒。",
  "Roll across a short gap. Your next attack within 4 seconds hits harder.":
    "向前翻滚一小段距离。4 秒内的下一次普攻造成额外伤害。",
  "Drop a single heavy crate at long range. Enemies under it take physical damage and are stunned for 0.85 seconds.":
    "从远处投下一只重箱，对下方敌人造成物理伤害并使其眩晕 0.85 秒。",

  // quin
  "Keep a stretch of open ground between you and your target. Your glass shards gain force over distance.":
    "与目标保持距离。玻璃碎片飞得越远，威力就越大。",
  "Fire a thin shard through the lane. It gains up to 35% damage over 800 units of travel.":
    "沿兵线射出一枚纤薄的碎片。飞行距离越远，伤害越高，达到 800 单位时最多提高 35%。",
  "Glass dust lingers in the light. The first burst slows by 27% for 1.4 seconds and reveals Pilots for 3 seconds.":
    "玻璃粉尘在光中飘浮。初次爆发使敌人减速 27%，持续 1.4 秒，并使敌方英雄显形 3 秒。",
  "Refract across a ledge. Your next attack within 4 seconds deals bonus physical damage.":
    "借折射越过高台。4 秒内的下一次普攻造成额外物理伤害。",
  "Line up a single long shot. It gains 25% damage against targets more than 750 units away.":
    "瞄准后射出一发远程攻击。对距离超过 750 单位的目标，伤害提高 25%。",

  // muir
  "Stay beside an ally. Opening your shell gives nearby friends an immediate heal, leaving you free to charge.":
    "守在队友身旁。打开甲壳即可治疗附近友军，随后便能放心冲锋。",
  "Sweep a circle in front of you. Enemies hit are stunned for 0.6 seconds.":
    "横扫前方圆形区域，使敌人眩晕 0.6 秒。",
  "Raise a shield for 2.8 seconds and heal nearby allies for 75–195 health. You receive 80% of the heal.":
    "获得持续 2.8 秒的护盾，并为附近友军恢复 75–195 点生命值。自身享受 80% 的治疗效果。",
  "Rush ahead along the ground, stunning enemies for half a second on arrival.":
    "贴地向前冲刺，使终点处的敌人眩晕 0.5 秒。",
  "Brace against crowd control and send out a wave. Enemies around you are stunned for 1.4 seconds.":
    "稳住身形抵御控制，释放波浪，使周围敌人眩晕 1.4 秒。",

  // rue
  "Grow a shelter for an injured ally. Land a spore on a rival to bring the next bloom closer.":
    "为受伤的友军培育一片庇护之地。用孢子命中对手，让下一朵花更快绽放。",
  "A drifting spore strikes the first enemy. Hitting a Pilot restores 2.5 seconds of Nursery.":
    "飘荡的孢子击中首个敌人。命中英雄可使「育苗圃」的冷却时间缩短 2.5 秒。",
  "Heal allies in a small patch of moss after a short delay. You receive 80% of the heal.":
    "短暂延迟后，治疗一小片苔藓上的友军。自身享受 80% 的治疗效果。",
  "Threads erupt below your target, dealing magic damage and slowing enemies by 49% for 1.9 seconds.":
    "菌丝从目标脚下涌出，造成魔法伤害并使敌人减速 49%，持续 1.9 秒。",
  "Restore health in a wide circle around you. Clears roots and slows from everyone healed.":
    "为周围大范围内的友军恢复生命值，并解除所有受治疗者的禁锢和减速效果。",

  // arlo
  "Time your blows to the life of your shield. Close the gap just before the casing breaks.":
    "看准护盾持续时间出击，在护盾破裂前的一刻贴近敌人。",
  "Swing a brass arc. While shielded, deal 32% more damage.":
    "挥出一道黄铜弧光。有护盾时，伤害提高 32%。",
  "Wind a shield for 2.4 seconds. Release a burst of cogs when it ends.":
    "给护盾上紧发条，持续 2.4 秒。护盾消失时射出一阵齿轮。",
  "Spring over a ledge and stun nearby enemies for 0.44 seconds.":
    "跃过高台，使附近敌人眩晕 0.44 秒。",
  "Brace, then stun enemies around you for 1.1 seconds. Deals up to 30% more damage against wounded targets.":
    "蓄力后使周围敌人眩晕 1.1 秒。目标生命值越低，伤害越高，最多提高 30%。",

  // nera
  "Bunch rivals together, charge through the snow and pin stragglers under the ice.":
    "将对手聚到一起，冲过积雪，用坚冰封住掉队的敌人。",
  "A ridge of ice cuts through the lane. Hitting a Pilot takes 2 seconds off Ramble.":
    "冰脊横穿兵线。命中英雄可使「腾跃」的冷却时间缩短 2 秒。",
  "Snow collapses inward, pulling enemies a third of the way in and slowing them by 30% for 2 seconds.":
    "积雪向内坍塌，将敌人向中心拉近三分之一的距离，并使其减速 30%，持续 2 秒。",
  "Bound up a ridge and stun enemies on landing for 0.45 seconds.":
    "跃上山脊，落地时使敌人眩晕 0.45 秒。",
  "Brace and shatter the ice ahead. Stuns for 0.8 seconds and deals 28% more damage to slowed targets.":
    "蓄力击碎前方坚冰，使敌人眩晕 0.8 秒。对已减速目标的伤害提高 28%。",

  // lyra
  "Play a low note to slow a group. Catch them with a second note before the echo fades.":
    "用低音减慢一群敌人的脚步，趁回声未散，再奏一音。",
  "A clear note passes through enemies and deals 24% more damage to slowed targets.":
    "清亮的音符穿透敌人。对已减速目标的伤害提高 24%。",
  "A low chord slows enemies by 38% for 2.2 seconds.":
    "低沉的和弦使敌人减速 38%，持续 2.2 秒。",
  "Glide over a wall, stunning nearby enemies for 0.4 seconds on landing.":
    "滑翔越过墙壁，落地时使附近敌人眩晕 0.4 秒。",
  "Hold a chord for six pulses. Each pulse deals 20% more damage to slowed targets.":
    "持续奏响和弦，发出 6 道音波，每道音波对已减速目标的伤害提高 20%。",

  // elio
  "Light up the brush. Line up a distant shot or bring down a burst of daylight on a trapped foe.":
    "点亮草丛，瞄准远处的目标，或召唤日光轰击被困的敌人。",
  "Lance through the lane, revealing Pilots for 2.5 seconds. Gains up to 22% damage over 800 units.":
    "光芒贯穿兵线，使敌方英雄显形 2.5 秒。飞行距离越远，伤害越高，达到 800 单位时最多提高 22%。",
  "Pin enemy Pilots to their shadows for 1.1 seconds after a delay.":
    "短暂延迟后，将敌方英雄钉在自己的影子上，禁锢 1.1 秒。",
  "Skip a gap. Your next attack within 4 seconds deals extra magic damage.":
    "跃过裂隙。4 秒内的下一次普攻造成额外魔法伤害。",
  "Call down a column of light. It deals 22% more damage beyond 750 units.":
    "召唤一道光柱。距离超过 750 单位时，伤害提高 22%。",

  // kest
  "Stalk the edges of the brush. Tag a rival to keep them in sight as you cross a wall.":
    "潜伏在草丛边缘。先标记对手，翻墙时也能掌握其动向。",
  "Mark the first enemy. Reveal Pilots for 3 seconds and slow the target by 33% for 1.6 seconds.":
    "标记首个敌人并使其减速 33%，持续 1.6 秒。命中英雄还会使其显形 3 秒。",
  "Raise a shield for 2.2 seconds and move 31% faster while it lasts.":
    "获得持续 2.2 秒的护盾。护盾存在时，移动速度提高 31%。",
  "Hop a low wall. Your next attack within 4 seconds deals bonus damage.":
    "跃过矮墙。4 秒内的下一次普攻造成额外伤害。",
  "Leap into a group and stun for 0.83 seconds. Slowed enemies take 25% more damage.":
    "跃入敌群，使敌人眩晕 0.83 秒。对已减速目标的伤害提高 25%。",

  // zuri
  "Strike from cover. Hold your shield for the final sweep or spend it to chase.":
    "从掩体后出击。可以留着护盾强化最后的横扫，也可以用来追击。",
  "A quick sweep ahead. Deals up to 32% more damage as enemies lose health.":
    "快速横扫前方。目标生命值越低，伤害越高，最多提高 32%。",
  "Gain a shield for 2.6 seconds. Move 25% faster while it lasts.":
    "获得持续 2.6 秒的护盾。护盾存在时，移动速度提高 25%。",
  "Pounce across a wall. Stun for 0.6 seconds on landing.":
    "扑过墙壁，落地时使敌人眩晕 0.6 秒。",
  "Rake the ground three times in a wide line. While shielded, each hit deals 27% more damage.":
    "向前方宽阔区域抓击 3 次。有护盾时，每击伤害提高 27%。",

  // coda
  "Break up a formation with a rolling beat. Land a hit to bring the next drumroll closer.":
    "用一阵滚奏打乱敌阵，精准命中可以更快地再次滚奏。",
  "Hit the first enemy with a sharp beat. Hitting a Pilot takes 3 seconds off Drumroll.":
    "用短促的鼓点击中首个敌人。命中英雄可使「滚奏」的冷却时间缩短 3 秒。",
  "A rolling beat erupts after a delay, rooting enemy Pilots for 0.8 seconds.":
    "短暂延迟后，密集的鼓声爆发，禁锢敌方英雄 0.8 秒。",
  "Bounce across a gap. Your next attack within 4 seconds hits harder.":
    "弹跳越过裂隙。4 秒内的下一次普攻造成额外伤害。",
  "Drop a heavy beat on a distant crowd. Deals up to 36% extra damage to wounded enemies.":
    "向远处的敌群敲出一记重音。目标生命值越低，伤害越高，最多提高 36%。",

  // wynn
  "Watch from the back line. Catch a rival in a crosswind to keep them under your sights.":
    "在后排观察战局。用横风困住对手，别让他们脱离你的瞄准范围。",
  "Pierce a line of enemies, rooting slowed Pilots for 0.7 seconds.":
    "穿透直线上的敌人，禁锢已减速的敌方英雄 0.7 秒。",
  "A gust sweeps a circle, slowing by 32% for 1.8 seconds.":
    "阵风扫过圆形区域，使敌人减速 32%，持续 1.8 秒。",
  "Ride the wind over a ledge. Enhance your next attack within 4 seconds.":
    "乘风越过高台，强化 4 秒内的下一次普攻。",
  "Send two waves down a long path. Slowed enemies take 26% extra damage.":
    "向远处发出两道气浪。对已减速目标的伤害提高 26%。",

  // paz
  "Carry a kettle to the front. Pour for your allies and keep rivals away from the table.":
    "提着茶壶走上前线，给队友斟茶，别让对手靠近茶桌。",
  "Steam drifts through enemies, slowing by 31% for 1.45 seconds.":
    "蒸汽穿过敌人，使其减速 31%，持续 1.45 秒。",
  "Shield yourself for 2.6 seconds. Heal nearby allies for 75–183 health and yourself for 80% of that.":
    "获得持续 2.6 秒的护盾，并为附近友军恢复 75–183 点生命值。自身享受 80% 的治疗效果。",
  "Slide forward, stunning nearby enemies for 0.55 seconds.":
    "向前滑行，使附近敌人眩晕 0.55 秒。",
  "Brace, then stun enemies ahead for 1.12 seconds. Deals 30% more damage to slowed enemies.":
    "蓄力后使前方敌人眩晕 1.12 秒。对已减速目标的伤害提高 30%。",

  // tess
  "Light a path through the dark. Catch a rival in the lantern glow to escape with your team.":
    "在黑暗中照亮退路。用灯光困住对手，掩护队友一同撤离。",
  "A firefly strikes the first enemy, revealing Pilots for 3 seconds and slowing by 25% for 1.4 seconds.":
    "萤火虫击中首个敌人，使其减速 25%，持续 1.4 秒。命中英雄还会使其显形 3 秒。",
  "After a delay, heal allies in a circle. You receive 80% of the heal.":
    "短暂延迟后，治疗圆形区域内的友军。自身享受 80% 的治疗效果。",
  "A web of light tightens after a delay, rooting enemy Pilots for 1.05 seconds.":
    "短暂延迟后，光网收紧，禁锢敌方英雄 1.05 秒。",
  "Gather fireflies to heal nearby allies and clear roots and slows.":
    "聚集萤火虫治疗附近友军，解除其禁锢和减速效果。",

  // The remaining pilots share a common set of ability effects.
  "Take the wave head-on. Slow the front line with Keel cut, then leap behind it and stun the rear.":
    "迎着浪头出击。先用「龙骨斩」减速前排，再跃至敌后眩晕后排。",
  "Sweep the ground ahead. Slow targets by 32% for 1.65s.":
    "横扫前方地面，使目标减速 32%，持续 1.65 秒。",
  "Shield for 2.4s. Burst outwards when the shield ends.":
    "获得持续 2.4 秒的护盾。护盾消失时向四周爆裂。",
  "Jump a wall and stun nearby enemies for 0.43s on landing.":
    "翻越墙壁，落地时使附近敌人眩晕 0.43 秒。",
  "Brace and stun enemies in front of you for 0.94s.":
    "蓄力后使前方敌人眩晕 0.94 秒。",
  "Drag a crowd into your wake. A well-aimed Pearl line brings the next pull closer.":
    "用尾流卷走敌群。瞄准敌方英雄射出「珠线」，就能更快地再次牵引。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Riptide.":
    "穿透直线上的敌人。每命中一名敌方英雄，「激流」的冷却时间缩短 2.5 秒。",
  "Draw enemies towards the centre and slow them by 28% for 1.7s.":
    "将敌人拉向中心并使其减速 28%，持续 1.7 秒。",
  "Leap over terrain and slow nearby enemies by 37% for 2s.":
    "跃过地形，使附近敌人减速 37%，持续 2 秒。",
  "Brace, then stun enemies within reach for 1.15s.":
    "蓄力后使范围内的敌人眩晕 1.15 秒。",
  "Sweep the fog with Lamp wick. Train the lighthouse beam on anything the light reveals.":
    "用「灯芯」扫开浓雾，再用灯塔的光束瞄准显形的敌人。",
  "Pierce a line of enemies. Reveal Pilots for 3s and slow targets by 20% for 1.2s.":
    "穿透直线上的敌人，使敌方英雄显形 3 秒，并使目标减速 20%，持续 1.2 秒。",
  "Slow enemies in a circle by 38% for 2.1s.":
    "使圆形区域内的敌人减速 38%，持续 2.1 秒。",
  "Pull enemies halfway to the centre of a delayed blast.":
    "短暂延迟后爆炸，将敌人拉向爆心，拉动距离为其与爆心间距的一半。",
  "Fire a single powerful shot through a line of enemies.":
    "射出强力一击，穿透直线上的敌人。",
  "Shape the reef around their feet. Your first blast hits harder if the current has slowed them.":
    "在敌人脚下升起珊瑚礁。先用水流减速，「礁花绽放」就能造成更高伤害。",
  "Detonate a circle after a delay. Deal 29% more damage to slowed targets.":
    "短暂延迟后引爆圆形区域。对已减速目标的伤害提高 29%。",
  "Root Pilots in a circle for 1s after a delay.":
    "短暂延迟后，禁锢圆形区域内的敌方英雄 1 秒。",
  "Channel 3 pulses through a wide path.":
    "持续施法，沿宽阔路径发出 3 道脉冲。",
  "Fly the short route over a wall. Hit a Pilot with Fish hook to cut time off the return trip.":
    "飞越高墙抄近路，用「鱼钩」命中敌方英雄，就能更快地再次飞跃。",
  "Strike the first enemy. Each Pilot hit takes 2s off Slip dive.":
    "命中首个敌人。每命中一名敌方英雄，「俯冲」的冷却时间缩短 2 秒。",
  "Raise a shield for 2.4s and move 30% faster while protected.":
    "获得持续 2.4 秒的护盾。护盾存在时，移动速度提高 30%。",
  "Vault over a ledge. Your next attack within 4s hits harder.":
    "翻越高台，4 秒内的下一次普攻造成额外伤害。",
  "Leap into a group and stun for 0.88s.":
    "跃入敌群，使敌人眩晕 0.88 秒。",
  "Haunt the docks from behind a shield. Both your sweep and your last strike punish low health.":
    "借护盾掩护在码头游猎。横扫和终结技都能对残血目标造成更大威胁。",
  "Sweep the ground ahead. Deal up to 35% more damage as targets lose health.":
    "横扫前方地面。目标生命值越低，伤害越高，最多提高 35%。",
  "Pierce a short line. Deal up to 43% more damage as enemies lose health.":
    "穿透前方短距离内的敌人。目标生命值越低，伤害越高，最多提高 43%。",
  "Measure the distance before firing. Pin a target, vault away, then let Sounding travel.":
    "射击前先估好距离。禁锢目标，向后跃开，再从远处施放「测深」。",
  "Strike the first enemy. Gain up to 32% damage over 800 units. Nearby minions take 26% damage.":
    "命中首个敌人。飞行距离越远，伤害越高，达到 800 单位时最多提高 32%。附近小兵受到 26% 的伤害。",
  "Root Pilots in a circle for 1.04s after a delay.":
    "短暂延迟后，禁锢圆形区域内的敌方英雄 1.04 秒。",
  "Drop a delayed blast and stun enemies for 0.74s.":
    "投下延时爆弹，使敌人眩晕 0.74 秒。",
  "Skim over the water to slow a crowd. Thread Fin blade through them before they recover.":
    "掠过水面减速敌群，趁他们行动迟缓时用「鳍刃」贯穿敌阵。",
  "Pierce a line of enemies. Root slowed Pilots for 0.72s.":
    "穿透直线上的敌人，禁锢已减速的敌方英雄 0.72 秒。",
  "Put yourself between the enemy and your crew. Full barrel shares a heal while you hold the line.":
    "挡在敌人和船员之间。坚守前线时，别忘了用「满载木桶」治疗队友。",
  "Shield for 2.4s and heal allies close by. You receive 80% of the heal.":
    "获得持续 2.4 秒的护盾，并治疗附近友军。自身享受 80% 的治疗效果。",
  "Slide forward and stun enemies at your destination for 0.58s.":
    "向前滑行，使终点处的敌人眩晕 0.58 秒。",
  "Read the tide from the back row. Heal first, then line up a shot through several Pilots.":
    "在后排观察潮汐。先治疗队友，再找准角度，一击贯穿多名敌方英雄。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Tide table.":
    "穿透直线上的敌人。每命中一名敌方英雄，「潮汐表」的冷却时间缩短 2.5 秒。",
  "Heal friendly Pilots in a circle. You receive 80% of the heal.":
    "治疗圆形区域内的友方英雄。自身享受 80% 的治疗效果。",
  "Slow enemies in a circle by 35% for 2s.":
    "使圆形区域内的敌人减速 35%，持续 2 秒。",
  "Heal nearby allies and cleanse roots and slows.":
    "治疗附近友军并解除其禁锢和减速效果。",
  "The switch closes fast. Slide into the gap, swing while shielded and leap out of danger.":
    "道岔转瞬即合。滑入空隙，趁护盾还在时横扫，再跃出险境。",
  "Sweep the ground ahead. Deal 32% more damage while shielded.":
    "横扫前方地面。有护盾时，伤害提高 32%。",
  "Herd stragglers into a tight group. Land just ahead of them to cut off their escape.":
    "把掉队的敌人赶到一处，抢先落在他们前方，封住退路。",
  "Set the tempo with Red signal. Each Pilot you hit with Hole punch brings your next vault closer.":
    "用「红灯信号」控制节奏。「打孔钳」每命中一名敌方英雄，都能让你更快地再次翻跃。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Transfer.":
    "穿透直线上的敌人。每命中一名敌方英雄，「换乘」的冷却时间缩短 2 秒。",
  "Draw a slow stroke across the snow, then trace it again with Fine brush to pin Pilots in place.":
    "在雪上勾出减速的墨痕，再用「工笔」沿原路一描，将敌方英雄定在原地。",
  "Leap from the pines to slow your quarry. Save both finishing strikes for wounded targets.":
    "从松林中跃出，减慢猎物的脚步。等敌人残血后再使出两记重击。",
  "Pierce a line of enemies. Deal up to 35% more damage as targets lose health.":
    "穿透直线上的敌人。目标生命值越低，伤害越高，最多提高 35%。",
  "Chase a broken line at speed. Strike with Wire snip while your haste shield is on cooldown.":
    "快速追击溃散的敌人。加速护盾冷却时，用「剪索」命中敌方英雄。",
  "Sweep the ground ahead. Each Pilot hit takes 2.5s off Tension.":
    "横扫前方地面。每命中一名敌方英雄，「绷紧」的冷却时间缩短 2.5 秒。",
  "Sight along a cliff edge. Pull rivals together, then fire a single shot through the group.":
    "沿悬崖边缘瞄准。把对手拉到一条线上，再从远处一击贯穿。",
  "Pierce a line of enemies. Slow targets by 32% for 1.65s.":
    "穿透直线上的敌人，使目标减速 32%，持续 1.65 秒。",
  "Fish from the far bank. Catch a Pilot in Thin ice and let your line run as far as it can.":
    "在对岸垂钓。用「薄冰」困住敌方英雄，尽量把鱼线放长。",
  "Stun enemies in a circle for 0.56s after a delay.":
    "短暂延迟后，使圆形区域内的敌人眩晕 0.56 秒。",
  "Channel 4 pulses through a wide path.":
    "持续施法，沿宽阔路径发出 4 道脉冲。",
  "Ring in a rescue. Use Evening peal, strike through the attackers and bring your next heal forward.":
    "敲响救援的钟声。先用「暮钟」治疗队友，再贯穿来敌，更快地准备下一次治疗。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Evening peal.":
    "穿透直线上的敌人。每命中一名敌方英雄，「暮钟」的冷却时间缩短 2.5 秒。",
  "Race the avalanche. Hold enemies in place while you close in for a quick group cleanse.":
    "与雪崩竞速。禁锢敌人的同时靠近队友，迅速为大家解除控制。",
  "Strike the first enemy. Each Pilot hit takes 2.5s off Field kit.":
    "命中首个敌人。每命中一名敌方英雄，「野战药箱」的冷却时间缩短 2.5 秒。",
  "Quickly cleanse roots and slows and heal allies in a tight circle.":
    "迅速解除小范围内友军的禁锢和减速效果，并治疗他们。",
  "Build up pressure, then leap into a crowd just before your shield bursts.":
    "积蓄压力，在护盾爆裂前的一刻跃入敌群。",
  "Sweep the ground ahead. Each Pilot hit takes 2.5s off Hard press.":
    "横扫前方地面。每命中一名敌方英雄，「强力压榨」的冷却时间缩短 2.5 秒。",
  "Bend a line of enemies inward. Stagger your two landings to keep the group off balance.":
    "将一排敌人拉向中心，错开两次落地的时机，让他们无法站稳脚跟。",
  "Wait for the air to turn heavy. Rain needle deals extra damage to anyone caught in your slow.":
    "待湿气渐浓，再用「雨针」贯穿敌人。已被减速的目标会受到额外伤害。",
  "Pierce a line of enemies. Deal 29% more damage to slowed targets.":
    "穿透直线上的敌人。对已减速目标的伤害提高 29%。",
  "Mark a rival with Wax seal. Keep them in sight long enough to land the delayed snare.":
    "用「蜡封」标记对手。紧盯对方的动向，让延迟生效的陷阱准确命中。",
  "Detonate a circle after a delay. Reveal Pilots for 3s and slow targets by 20% for 1.2s.":
    "短暂延迟后引爆圆形区域，使敌方英雄显形 3 秒，并使目标减速 20%，持续 1.2 秒。",
  "Clip the lead runner with a slowing shot, then come in low and leap again to stun.":
    "先射击减速跑在最前面的敌人，再低空掠过，接着跃起将其击晕。",
  "Strike the first enemy. Slow targets by 32% for 1.65s.":
    "命中首个敌人，使其减速 32%，持续 1.65 秒。",
  "Glide past a wall and strike a Pilot to recover health. Keep your short beam lined up.":
    "滑翔越墙，击中敌方英雄恢复生命值。施放短程光束时对准目标。",
  "Sweep the ground ahead. Restore 17 health plus 2 per level for each Pilot hit.":
    "横扫前方地面。每命中一名敌方英雄，恢复 17 点生命值，每级额外恢复 2 点。",
  "Scatter a slow field across the lane. Each Pilot pierced brings the next field closer.":
    "在兵线上洒下一片减速区。每穿透一名敌方英雄，都能更快地再次铺设。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Sticky juice.":
    "穿透直线上的敌人。每命中一名敌方英雄，「黏稠果汁」的冷却时间缩短 2.5 秒。",
  "Set the vines before you fire. A slowed Pilot struck by Stem shot takes root.":
    "射击前先布好藤蔓。已减速的敌方英雄一旦被「藤茎射击」命中，就会被禁锢。",
  "Strike the first enemy. Root slowed Pilots for 0.72s. Nearby minions take 26% damage.":
    "命中首个敌人，禁锢已减速的敌方英雄 0.72 秒。附近小兵受到 26% 的伤害。",
  "Tend the front row. Jump in to stun, heal your neighbours and sweep for a quicker escape.":
    "照看前排队友。跳进战场眩晕敌人，治疗身旁的队友，再用横扫缩短跳跃的冷却时间，方便撤离。",
  "Sweep the ground ahead. Each Pilot hit takes 2s off Root clump.":
    "横扫前方地面。每命中一名敌方英雄，「盘根」的冷却时间缩短 2 秒。",
  "Plant a healing patch under the group. A line of enemy Pilots can refill your own health.":
    "在队友脚下种出一片治疗区。瞄准排列成行的敌方英雄，还能为自己恢复生命值。",
  "Pierce a line of enemies. Restore 17 health plus 2 per level for each Pilot hit.":
    "穿透直线上的敌人。每命中一名敌方英雄，恢复 17 点生命值，每级额外恢复 2 点。",
  "Seal the hangar doors. Slide across the lane and deliver a shielded sweep before the breach.":
    "守住机库大门。滑过兵线，趁护盾还在时横扫试图突破的敌人。",
  "Test the brakes on a crowd. Land a stun, slow their retreat and pierce the line to slow them again sooner.":
    "冲进敌群试试刹车。击晕敌人，减慢他们撤退的脚步，再贯穿敌阵，更快地施加下一次减速。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Jet wash.":
    "穿透直线上的敌人。每命中一名敌方英雄，「喷气尾流」的冷却时间缩短 2.5 秒。",
  "Find a long angle through the glass. Pull targets onto one line and fire from a distance.":
    "隔着玻璃寻找远射角度。将目标拉成一线，再从远处射击。",
  "Pierce a line of enemies. Gain up to 32% damage over 800 units.":
    "穿透直线上的敌人。飞行距离越远，伤害越高，达到 800 单位时最多提高 32%。",
  "Set a snare below the airship. Leap clear and land Brass wing to shorten the wait for another jump.":
    "在飞艇下方设下陷阱，跃开后用「黄铜翼」命中敌方英雄，就能更快地再次起跳。",
  "Detonate a circle after a delay. Each Pilot hit takes 2s off Lift off.":
    "短暂延迟后引爆圆形区域。每命中一名敌方英雄，「升空」的冷却时间缩短 2 秒。",
  "Channel 2 pulses through a wide path.":
    "持续施法，沿宽阔路径发出 2 道脉冲。",
  "Climb straight over cover. Land an empowered attack and pierce a Pilot to recharge your vault.":
    "直接翻越掩体。打出一次强化普攻，再贯穿敌方英雄，缩短翻越的冷却时间。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Snap hook.":
    "穿透直线上的敌人。每命中一名敌方英雄，「弹簧钩」的冷却时间缩短 2 秒。",
  "Glide into striking distance, clip a group with Folded wing and save the beam for their retreat.":
    "滑翔接近敌人，用「折翼」横扫人群，把光束留到对手撤退时再用。",
  "Sweep the ground ahead. Each Pilot hit takes 2s off Bank turn.":
    "横扫前方地面。每命中一名敌方英雄，「倾斜转弯」的冷却时间缩短 2 秒。",
  "Watch the longest approach. Root a runner and vault backwards to open up a longer shot.":
    "监视最长的进攻路线。禁锢奔跑的敌人，向后翻跃，拉开距离再射击。",
  "Spin a line across the lane. Slowing enemies on landing buys time to line up the beam.":
    "在兵线上牵起一根线。落地时减速敌人，为光束瞄准争取时间。",
  "Keep a crew together through a rough landing. Shield, heal and slide into anyone in pursuit.":
    "陪船员一起挺过迫降。开盾治疗，再滑向追兵，掩护大家撤退。",
  "Catch a falling ally with a quick cleanse. Shots through Pilots shorten the wait for your snare.":
    "快速解除控制，救下将要倒地的队友。射穿敌方英雄能缩短禁锢技能的冷却时间。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Still air.":
    "穿透直线上的敌人。每命中一名敌方英雄，「静风」的冷却时间缩短 2 秒。",
  "Pour the first blow into your shield. Swing before it cools and leap into the next group.":
    "用护盾挡住第一击。趁余温未散横扫敌人，再跳进下一群敌人中。",
  "Mark the fault line with Glaze. Pull enemies together and slide into the fracture.":
    "用「上釉」标出断层线。将敌人拉到一处，再滑进裂隙中。",
  "Layer two snares like notes in a perfume. A blast under several Pilots restores time on Heart note.":
    "像调香一样叠加两道禁锢。在多名敌方英雄脚下引爆香气，能更快地再次施放「中调」。",
  "Detonate a circle after a delay. Each Pilot hit takes 2s off Heart note.":
    "短暂延迟后引爆圆形区域。每命中一名敌方英雄，「中调」的冷却时间缩短 2 秒。",
  "Sketch a boundary with Black dust. Leap across the line and finish a wounded target with Charcoal mark.":
    "用「黑尘」划出界线。跃过界线，用「炭笔印记」收割残血目标。",
  "Strike the first enemy. Deal up to 35% more damage as targets lose health. Nearby minions take 73% damage.":
    "命中首个敌人。目标生命值越低，伤害越高，最多提高 35%。附近小兵受到 73% 的伤害。",
  "Carry the speed of your shield into a jump. A clean hit on a Pilot brings the next shield closer.":
    "借护盾的加速起跳。准确命中敌方英雄，就能更快地再次开盾。",
  "Strike the first enemy. Each Pilot hit takes 2.5s off Safety silk.":
    "命中首个敌人。每命中一名敌方英雄，「安全绸」的冷却时间缩短 2.5 秒。",
  "Drop into a cluster just before your shield bursts. Sweep the survivors and finish with Last ember.":
    "在护盾爆裂前跳进敌群，横扫幸存的敌人，再以「最后的余烬」收尾。",
  "Wait for a crack to appear. Slow the group and aim your delayed blast at the weakest rival.":
    "等待破绽出现。让敌群减速，再瞄准最虚弱的对手引爆延时攻击。",
  "Detonate a circle after a delay. Deal up to 35% more damage as targets lose health.":
    "短暂延迟后引爆圆形区域。目标生命值越低，伤害越高，最多提高 35%。",
  "Channel 6 pulses through a wide path.":
    "持续施法，沿宽阔路径发出 6 道脉冲。",
  "Catch a runner in silk before threading Silken point through them. Both your field and your landing slow.":
    "用丝绸缠住奔跑的目标，再用「丝尖」贯穿。「织锦」和落地冲击都能使敌人减速。",
  "Keep the hearth behind you. Your shield heals nearby allies while you jump to block pursuit.":
    "守在炉火前。开盾治疗附近队友，再一跃拦住追兵。",
  "Find the first crack in a retreat. Mark one Pilot and slow the rest while your allies recover.":
    "在撤退时找准时机。标记一名敌方英雄，减速其余敌人，为队友争取恢复的时间。",
  "Strike the first enemy. Reveal Pilots for 3s and slow targets by 20% for 1.2s.":
    "命中首个敌人并使其减速 20%，持续 1.2 秒。命中英雄还会使其显形 3 秒。",
  "Bring the cargo through. Slide into a crowd, shield the impact and sweep to shorten the trip back.":
    "护送货物通过。滑入敌群，开盾抵挡冲击，再横扫敌人，让自己更快滑回来。",
  "Sweep the ground ahead. Each Pilot hit takes 2s off Cart push.":
    "横扫前方地面。每命中一名敌方英雄，「推车」的冷却时间缩短 2 秒。",
  "Spill spices across the lane. Space out three slows so a chase lasts as long as possible.":
    "在兵线上撒下香料。错开三次减速的时机，尽可能延长追击时间。",
  "Spot a comet with Comet tail. Slow its path, vault for a better angle and follow with a stream of light.":
    "循着「彗尾」发现目标，减慢它的速度。翻跃调整角度，再射出一连串光束。",
  "Draw a crowd into the lantern light. A shot through several Pilots restores health for each one.":
    "把敌人拉入灯笼的光晕。每贯穿一名敌方英雄，都能为自己恢复生命值。",
  "Jump between orbits. Tag a Pilot after landing to cut the wait for your next leap.":
    "在轨道之间跳跃。落地后击中敌方英雄，就能更快地再次起跳。",
  "Strike the first enemy. Each Pilot hit takes 2s off Atmospheric skip.":
    "命中首个敌人。每命中一名敌方英雄，「掠空跃迁」的冷却时间缩短 2 秒。",
  "Keep a way out of the alley. Vault to strike once and catch a wounded rival with your sweep.":
    "在小巷里给自己留条退路。翻身一击，再用横扫解决残血对手。",
  "Light the slow fuse first. Root a Pilot and drop the last firework where they stand.":
    "先点燃慢引信。禁锢敌方英雄，让最后一朵烟花在他们脚下炸开。",
  "Strike the first enemy. Slow targets by 32% for 1.65s. Nearby minions take 26% damage.":
    "命中首个敌人，使其减速 32%，持续 1.65 秒。附近小兵受到 26% 的伤害。",
  "Split the spectrum across a group. Slow them on landing and catch the first Pilot with Photon pin.":
    "让七色光谱掠过敌群。落地时施加减速，再用「光子针」禁锢最前面的敌方英雄。",
  "Crack a formation with a jump. Heal your crew and pierce the line to refresh your guard sooner.":
    "跃入敌阵，打乱阵型。治疗队友后贯穿敌阵，让护盾更快就绪。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Shell broth.":
    "穿透直线上的敌人。每命中一名敌方英雄，「鲜贝汤」的冷却时间缩短 2.5 秒。",
  "Set up a stall behind the front line. Slow the approach and shoot through the crowd to do it again.":
    "在前线后方摆好摊位。减缓来敌的脚步，再射穿人群，更快地施加下一次减速。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Sour patch.":
    "穿透直线上的敌人。每命中一名敌方英雄，「酸果地」的冷却时间缩短 2 秒。",
  "Put your shield into orbit, jump to the centre and swing before the shell breaks.":
    "让护盾环绕自身，跳到敌阵中央，在护盾破碎前挥击。",
  "Pull a pack into reach. Slide across its path and time your forward stun to cover a retreat.":
    "把敌人拉到身边，滑到他们前方。看准时机击晕前方敌人，掩护队友撤退。",
  "Begin on a low note. Both your landing and your field set up a stronger opening shot.":
    "用低音开场。无论是落地冲击还是低声区，都能让你的第一击更有力。",
  "Align the stars at a distance. Draw rivals into one spot, bind them and fire down the line.":
    "在远处排列群星。把对手拉到一处，禁锢他们，再一击贯穿。",
  "Strike the first enemy. Gain up to 32% damage over 800 units. Nearby minions take 73% damage.":
    "命中首个敌人。飞行距离越远，伤害越高，达到 800 单位时最多提高 32%。附近小兵受到 73% 的伤害。",
  "Step off the wire with a slowing shot. Keep your long leap for the moment the crowd gathers.":
    "走下钢丝时射出减速一击。等敌人聚集起来，再使出长距离跳跃。",
  "Cross the lane under cover of your shield. Recover health up close and finish along a short line.":
    "在护盾掩护下穿过兵线，贴身攻击恢复生命值，再用短程贯穿攻击收尾。",
  "Keep a Pilot juggling between two delayed blasts. Hit them with Club toss to start the next act sooner.":
    "用两次延时爆炸把敌方英雄耍得团团转。「抛棒」命中英雄，下一幕就能更早开场。",
  "Strike the first enemy. Each Pilot hit takes 2.5s off Three balls. Nearby minions take 26% damage.":
    "命中首个敌人。每命中一名敌方英雄，「三球连转」的冷却时间缩短 2.5 秒。附近小兵受到 26% 的伤害。",
  "Set the spotlight on a distant runner. Slow the approach and vault backwards before firing.":
    "用聚光灯照住远处奔跑的敌人。减缓对方的脚步，向后翻跃再开火。",
  "Step into the glare for an ally. A sweep through several Pilots speeds up your next slide.":
    "迎着强光挡在队友身前。横扫多名敌方英雄，就能更快地再次滑行。",
  "Sweep the ground ahead. Each Pilot hit takes 2s off Day turn.":
    "横扫前方地面。每命中一名敌方英雄，「昼转」的冷却时间缩短 2 秒。",
  "Gather allies under the aurora. Heal early, pierce the enemy line and save the cleanse for roots.":
    "在极光下召集队友。先治疗，再贯穿敌阵，等队友遭到禁锢时再解除控制。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Green curtain.":
    "穿透直线上的敌人。每命中一名敌方英雄，「翠绿天幕」的冷却时间缩短 2.5 秒。",
  "Set the stage for a shield burst. Leap into a crowd and swing to prepare the next one.":
    "为护盾爆裂做好准备。跃入敌群挥击，让下一个护盾更快就绪。",
  "Sweep the ground ahead. Each Pilot hit takes 2.5s off False wall.":
    "横扫前方地面。每命中一名敌方英雄，「伪装墙」的冷却时间缩短 2.5 秒。",
  "Move a group in two pulls. Slow them between beats and stun the line as it comes together.":
    "分两次牵引敌群。在间隙施加减速，等敌人聚到一起时将他们一举击晕。",
  "Detonate a circle after a delay. Slow targets by 32% for 1.65s.":
    "短暂延迟后引爆圆形区域，使目标减速 32%，持续 1.65 秒。",
  "Pin a Pilot in the mirage, lay a second trap ahead of them and call the sky down.":
    "用幻象困住敌方英雄，在对方前方再设一道陷阱，随后召唤天火。",
  "Strike the first enemy. Each Pilot hit takes 2s off Sand mirror. Nearby minions take 73% damage.":
    "命中首个敌人。每命中一名敌方英雄，「沙镜」的冷却时间缩短 2 秒。附近小兵受到 73% 的伤害。",
  "Hold the shadow still with one of two snares. Save your blast for a wounded group.":
    "用两道陷阱之一定住敌人的影子。等敌人都受了伤，再引爆攻击。",
  "Skim a dune and slow everyone on landing. Sweep through Pilots to recover health.":
    "掠过沙丘，落地时使周围敌人减速。横扫敌方英雄可恢复生命值。",
  "Meet a rush with a jump. Let your shield burst, then sweep the wounded front row.":
    "跃起迎击冲锋的敌人。等护盾爆裂，再横扫受伤的前排。",
  "Lead the caravan past danger. Vault away, slow the pursuit and fire back to shorten your next vault.":
    "带领商队脱离险境。翻跃拉开距离，减速追兵，再回身射击，更快地再次翻跃。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Shortcut.":
    "穿透直线上的敌人。每命中一名敌方英雄，「捷径」的冷却时间缩短 2 秒。",
  "Take a bearing on distant targets. Draw them into your line and let Star bead travel.":
    "确定远处目标的方位。把他们拉到一条线上，让星珠飞得更远。",
  "Raise a guard for the cast. Reveal the first rush and slide in to stop it.":
    "为剧团演员架起护盾。让率先冲上来的敌人显形，再滑过去拦住他们。",
  "Sweep the ground ahead. Reveal Pilots for 3s and slow targets by 20% for 1.2s.":
    "横扫前方地面，使敌方英雄显形 3 秒，并使目标减速 20%，持续 1.2 秒。",
  "Paint a safe patch behind the fight. Heal your allies there and recover health with a direct hit.":
    "在战场后方画出一片安全区。治疗区内的队友，再直接击中敌方英雄，为自己恢复生命值。",
  "Strike the first enemy. Restore 17 health plus 2 per level for each Pilot hit.":
    "命中首个敌人。每命中一名敌方英雄，恢复 17 点生命值，每级额外恢复 2 点。",
  "Cut a passage through the ice. Strike while shielded, then slide through the gap and stun.":
    "在冰面开出通道。趁护盾还在时出击，再滑过缺口击晕敌人。",
  "Defend the spring with a pull. Fire through grouped Pilots and the next tide comes sooner.":
    "牵引敌群，守住泉眼。贯穿聚集的敌方英雄，让下一波潮水更快到来。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Draw water.":
    "穿透直线上的敌人。每命中一名敌方英雄，「汲水」的冷却时间缩短 2.5 秒。",
  "Read the path in the ferns. Draw your targets into a slow patch, root them and fire.":
    "循着蕨叶找到路径。把目标拉进减速区，禁锢后再射击。",
  "Let the shadow stretch. Snare a target at the far end of the lane to make the most of Minute blade.":
    "等影子拉长。在兵线远端困住目标，让「分针之刃」发挥最大威力。",
  "Dive once to interrupt a chase. Hold the second landing until the first stun wears off.":
    "第一次俯冲用来打断追击。等眩晕即将结束时，再发动第二次俯冲。",
  "Keep just beyond reach with a haste shield. Vault in to strike when the target is wounded.":
    "借加速护盾游走在对手的攻击范围外。等目标受伤，再跃近攻击。",
  "Strike the first enemy. Deal up to 35% more damage as targets lose health.":
    "命中首个敌人。目标生命值越低，伤害越高，最多提高 35%。",
  "Let the snowball gather speed. Root a Pilot at range and aim your final blast under their feet.":
    "让雪球越滚越快。远距离禁锢敌方英雄，将最后一击瞄准对方脚下。",
  "Focus through the ice. Slow a group before your piercing shot and vault to keep your distance.":
    "透过冰晶聚焦。先减速敌群，再射出贯穿一击，随后翻跃拉开距离。",
  "Bring the rescue sled through. Heal your crew before a sweep to bring the next heal closer.":
    "驾着救援雪橇赶到。先治疗队友，再横扫敌人，更快地准备下一次治疗。",
  "Sweep the ground ahead. Each Pilot hit takes 2.5s off Wool blanket.":
    "横扫前方地面。每命中一名敌方英雄，「羊毛毯」的冷却时间缩短 2.5 秒。",
  "Draw enemies into a small circle and mark them. Stay close enough to cleanse allies quickly.":
    "将敌人拉入小圈并标记他们。留在队友身边，随时为他们解除控制。",
  "Stand like an old oak. Slow an advance with a sweep and leap across the path of the next wave.":
    "像老橡树一样坚守阵地。横扫减缓攻势，再跃到下一波敌人的必经之路上。",
  "Bring the strays back to the herd. Draw enemies in and sweep through them to restore health.":
    "把落单的目标赶回群体。拉近敌人，横扫他们以恢复生命值。",
  "Start with a pull. Each Pilot pierced by Hyphen trims time from your next jump.":
    "先出手牵引。「连字符」每贯穿一名敌方英雄，都会缩短下一次跳跃的等待时间。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Long pause.":
    "穿透直线上的敌人。每命中一名敌方英雄，「长停顿」的冷却时间缩短 2 秒。",
  "Trace a slow curve on the ice. Pull a group back into the path of your beam.":
    "在冰上划出一道减速弧线，把敌人拉回光束经过的地方。",
  "Detonate a circle after a delay. Each Pilot hit takes 2.5s off Crystal trace.":
    "短暂延迟后引爆圆形区域。每命中一名敌方英雄，「晶痕」的冷却时间缩短 2.5 秒。",
  "Scale a ledge under a haste shield. Strike, then fire through the group to prepare another shield.":
    "借加速护盾翻上高台。先打出强化普攻，再贯穿敌群，让下一次护盾更早就绪。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Deep shade.":
    "穿透直线上的敌人。每命中一名敌方英雄，「浓荫」的冷却时间缩短 2.5 秒。",
  "Find a soft landing in the moss. Sweep to recover your leap sooner and chase down wounded targets.":
    "在苔藓上轻巧落地。用横扫缩短跳跃的冷却时间，追击残血目标。",
  "Sweep the ground ahead. Each Pilot hit takes 2s off Soft landing.":
    "横扫前方地面。每命中一名敌方英雄，「轻盈落地」的冷却时间缩短 2 秒。",
  "Vault with an acorn in hand. Hit a Pilot after landing and the next delivery comes sooner.":
    "带着橡果跃起。落地后击中敌方英雄，下一次投送就能更快出发。",
  "Strike the first enemy. Each Pilot hit takes 2s off Branch swing. Nearby minions take 26% damage.":
    "命中首个敌人。每命中一名敌方英雄，「荡枝」的冷却时间缩短 2 秒。附近小兵受到 26% 的伤害。",
  "Stretch the yew to its limit. Snare a faraway runner and pierce everyone between you.":
    "拉满紫杉弓。困住远处奔跑的目标，贯穿你们之间的所有敌人。",
  "Meet trouble at the door. Your shield heals the guests and a sweep restores your own health.":
    "在门口迎击来敌。护盾能治疗客人，横扫能为自己恢复生命值。",
  "Grow a haven behind the group. Heal first, then strike a Pilot to shorten the wait for another patch.":
    "在队伍后方种出一片庇护所。先治疗队友，再击中敌方英雄，就能更快地再次种植。",
  "Strike the first enemy. Each Pilot hit takes 2.5s off Healing spores.":
    "命中首个敌人。每命中一名敌方英雄，「治愈孢子」的冷却时间缩短 2.5 秒。",
  "Keep a finger on the right page. Leap, sweep through the crowd and use the shorter wait to reposition.":
    "用手指夹住书页。跳进人群横扫，缩短跳跃的冷却时间，方便再次调整站位。",
  "Sweep the ground ahead. Each Pilot hit takes 2s off Book drop.":
    "横扫前方地面。每命中一名敌方英雄，「落书」的冷却时间缩短 2 秒。",
  "Catch a group in the thorns. Vault into reach and pierce the front row to recover your vault sooner.":
    "把敌群困在荆棘中。翻跃接近他们，再贯穿前排，让翻跃更快就绪。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Leapfrog.":
    "穿透直线上的敌人。每命中一名敌方英雄，「蛙跳」的冷却时间缩短 2 秒。",
  "Set the nib at the far end of the lane. Your ink hits harder after a long flight.":
    "把笔尖瞄准兵线尽头。墨滴飞得越远，命中的威力就越大。",
  "Mark a slow route across the map. Pull enemies onto it and blast the most wounded group.":
    "在地图上标出一条减速路线。将敌人拉到线上，集中轰击伤势最重的一群。",
  "Slip over a wall, take one quick strike and save your quill for a wounded Pilot.":
    "轻巧翻墙，迅速出击，把羽笔留给残血的敌方英雄。",
  "Strike through the first mistake. Sweep to slow, jump to stun and finish the line with Final edit.":
    "抓住对方的第一个失误。横扫减速，跳跃眩晕，再以「终审定稿」终结整排敌人。",
  "Fold the lane shut around a delayed stun. Jump in and pierce a crowd to refresh the trap sooner.":
    "用延时眩晕封锁兵线。跳进战场贯穿敌群，缩短陷阱的冷却时间。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Pop up.":
    "穿透直线上的敌人。每命中一名敌方英雄，「立体弹页」的冷却时间缩短 2.5 秒。",
  "Slow a line of intruders. Flight feather pins slowed Pilots while you get clear of the shelves.":
    "让一排闯入者减速。用「飞羽」禁锢减速的敌方英雄，趁机撤离书架旁。",
  "Keep the reading room quiet. Slide to interrupt a rush, then pierce the line to get your slide back sooner.":
    "让阅览室保持安静。滑行打断敌方冲锋，再贯穿敌阵，让下一次滑行更快就绪。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Shelf slide.":
    "穿透直线上的敌人。每命中一名敌方英雄，「滑动书架」的冷却时间缩短 2 秒。",
  "Draw the scattered pages together. A piercing shot after a heal helps you mend the crew again.":
    "把散落的书页聚拢。治疗队友后射出贯穿一击，就能更快地再次治疗。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Spine repair.":
    "穿透直线上的敌人。每命中一名敌方英雄，「书脊修复」的冷却时间缩短 2.5 秒。",
  "Meet the flood behind your shield. Jump into a group and sweep while the shield recharges.":
    "躲在护盾后迎击洪水。跃入敌群，趁护盾冷却时横扫敌人。",
  "Sweep the ground ahead. Each Pilot hit takes 2.5s off Sluice gate.":
    "横扫前方地面。每命中一名敌方英雄，「水闸」的冷却时间缩短 2.5 秒。",
  "Pull the covers together. Slow the line with Binding pin and alternate a slide with a long leap.":
    "合拢书封。用「装订针」减速一排敌人，再交替施展滑行和远跳。",
  "Play the slow passage first. Short note strikes harder while the note lingers.":
    "先奏出舒缓的乐段。趁余音未散奏出「短音」，伤害更高。",
  "Strike the first enemy. Deal 29% more damage to slowed targets. Nearby minions take 73% damage.":
    "命中首个敌人。对已减速目标的伤害提高 29%。附近小兵受到 73% 的伤害。",
  "Set a snare, leap away and tag a Pilot to wind your jump back up. Save the last blast for the snare.":
    "设下陷阱，跃开后命中敌方英雄，缩短跳跃的冷却时间。等陷阱生效再引爆最后一击。",
  "Strike the first enemy. Each Pilot hit takes 2s off Key change. Nearby minions take 73% damage.":
    "命中首个敌人。每命中一名敌方英雄，「转调」的冷却时间缩短 2 秒。附近小兵受到 73% 的伤害。",
  "Find the gap in the lock. Vault under a haste shield and sweep the crowd for a faster way out.":
    "找准锁孔。开加速护盾翻跃进去，再横扫人群，让自己更快脱身。",
  "Sweep the ground ahead. Each Pilot hit takes 2s off Key turn.":
    "横扫前方地面。每命中一名敌方英雄，「转动钥匙」的冷却时间缩短 2 秒。",
  "Drop from the clocktower behind a shield. A direct hit on a Pilot brings your next shield closer.":
    "在护盾掩护下从钟楼跃下。直接命中敌方英雄，就能更快地再次开盾。",
  "Strike the first enemy. Each Pilot hit takes 2.5s off Belay.":
    "命中首个敌人。每命中一名敌方英雄，「绳索保护」的冷却时间缩短 2.5 秒。",
  "Set a toy trap under a slowed group. Keep them there long enough for the second blast.":
    "在减速的敌群脚下放置玩具陷阱，把他们留在原地，直到第二次爆炸。",
  "Find the longest sight line. Reveal hidden movement with Narrow lens and vault to adjust your aim.":
    "寻找最远的瞄准路线。用「窄镜片」看清隐蔽的动静，再翻跃调整射击角度。",
  "Keep the train on time. Slide into a rush and sweep through several Pilots to get moving again sooner.":
    "让列车准点发车。滑向冲上来的敌人，横扫多名敌方英雄，便能更快地再次滑行。",
  "Sweep the ground ahead. Each Pilot hit takes 2s off Turnstile.":
    "横扫前方地面。每命中一名敌方英雄，「旋转闸门」的冷却时间缩短 2 秒。",
  "Turn back a bad moment with a quick cleanse. Pierce a crowd to recover your own health.":
    "迅速解除控制，扭转危局。贯穿敌群还能为自己恢复生命值。",
  "Hold the line at the kitchen door. Slow the crowd with a sweep and let your shield burst in the middle.":
    "守住厨房门口。横扫使敌人减速，再让护盾在敌群中爆裂。",
  "Set two pulls a beat apart. Slow rivals between them and stun everyone gathered around you.":
    "将两次牵引错开一拍。在间隙减速对手，随后击晕聚到身边的所有敌人。",
  "Read the leaves beneath a retreating rival. Mark them, snare them and aim the last blast ahead.":
    "观察撤退者脚下的茶叶。标记目标，用陷阱困住对方，再把最后一击瞄准前方。",
  "Strike the first enemy. Reveal Pilots for 3s and slow targets by 20% for 1.2s. Nearby minions take 73% damage.":
    "命中首个敌人并使其减速 20%，持续 1.2 秒。命中英雄还会使其显形 3 秒。附近小兵受到 73% 的伤害。",
  "Trace a bright mark across the water. Hold a group still and send a beam through the colour.":
    "在水面划出一道亮色。禁锢敌群，沿着色带射出光束。",
  "Leap low over the reeds. Fire through several Pilots to shorten the wait for another landing.":
    "低飞掠过芦苇。贯穿多名敌方英雄，就能更快地再次起跳。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Long stride.":
    "穿透直线上的敌人。每命中一名敌方英雄，「阔步」的冷却时间缩短 2 秒。",
  "Glide across a wall before your shield bursts. Strike close and sweep to recover your vault sooner.":
    "在护盾爆裂前滑翔越墙。近身攻击后横扫敌人，缩短翻跃的冷却时间。",
  "Sweep the ground ahead. Each Pilot hit takes 2s off Flash turn.":
    "横扫前方地面。每命中一名敌方英雄，「闪转」的冷却时间缩短 2 秒。",
  "Gather a crowd at the river crossing. A direct hit on a Pilot brings your next pull closer.":
    "在渡口聚拢敌人。直接命中敌方英雄，就能更快地再次牵引。",
  "Strike the first enemy. Each Pilot hit takes 2.5s off Return mail. Nearby minions take 26% damage.":
    "命中首个敌人。每命中一名敌方英雄，「退信」的冷却时间缩短 2.5 秒。附近小兵受到 26% 的伤害。",
  "Leave a long stretch of air between you and the target. Fire at range and jump to finish the chase.":
    "与目标拉开足够远的距离。先从远处射击，再跃上前完成追击。",
  "Hold the bridge for allies behind you. Slow a rush, leap to interrupt and share a heal.":
    "为身后的队友守住桥梁。减缓冲锋，跃起打断敌人，并治疗身旁的队友。",
  "Set a healing pool before you jump. Fire through the slowed crowd to prepare another pool.":
    "起跳前先铺下治疗池。射穿已减速的敌群，让下一个治疗池更快就绪。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Sacred bloom.":
    "穿透直线上的敌人。每命中一名敌方英雄，「圣莲绽放」的冷却时间缩短 2.5 秒。",
  "Slide across the fault line. Save your heavy sweep until the front rank is wounded.":
    "滑过断层线。等前排受伤后再使出强力横扫。",
  "Open the lock to draw a group inward. Slide into their path and pierce the wounded line.":
    "开闸把敌人拉到一起。滑到他们的必经之路上，贯穿受伤的敌阵。",
  "Light a trail with your slowing shot. Leap past a rooted group and channel back across them.":
    "用减速射击点亮路径。跃过被禁锢的敌群，再转身朝他们持续喷火。",
  "Channel 5 pulses through a wide path.":
    "持续施法，沿宽阔路径发出 5 道脉冲。",
  "Spin a web of sugar with either slow. A piercing shot binds every slowed Pilot in its path.":
    "用任一种减速技能织起糖网。贯穿射击会禁锢沿途所有已减速的敌方英雄。",
  "Crack the line with a leap. Sweep nearby Pilots to vault again sooner, then land an empowered hit.":
    "一跃冲破敌阵。横扫附近的敌方英雄，加快下一次翻跃，再打出强化普攻。",
  "Sweep the ground ahead. Each Pilot hit takes 2s off Quick grind.":
    "横扫前方地面。每命中一名敌方英雄，「极速研磨」的冷却时间缩短 2 秒。",
  "Race between targets under a haste shield. Both your piercing shot and your last beam reward a late hit.":
    "借加速护盾在目标间穿梭。等敌人受伤后再用贯穿射击和终结光束，效果更好。",
  "Set two bursts to pop in sequence. Slow a group on landing and strike a Pilot to jump again sooner.":
    "安排两次爆炸依次触发。落地时减速敌群，再击中敌方英雄，让下一跳更快就绪。",
  "Strike the first enemy. Each Pilot hit takes 2s off Pop hop. Nearby minions take 26% damage.":
    "命中首个敌人。每命中一名敌方英雄，「爆跳」的冷却时间缩短 2 秒。附近小兵受到 26% 的伤害。",
  "Give the first shot room to rise. Root a target, vault back and fire from the edge of the lane.":
    "给第一击留出足够的飞行距离。禁锢目标，向后翻跃，从兵线边缘射击。",
  "Serve a heal before you jump. Sweep through Pilots to make the next one ready sooner.":
    "跳跃前先为队友送上治疗。横扫敌方英雄，就能更快地再次治疗。",
  "Sweep the ground ahead. Each Pilot hit takes 2.5s off First meal.":
    "横扫前方地面。每命中一名敌方英雄，「第一餐」的冷却时间缩短 2.5 秒。",
  "Chill the approach, then place a heal on the retreat. A direct hit brings the next heal closer.":
    "用寒意减缓来敌的脚步，在撤退路线上铺下治疗区。直接命中能让下一次治疗更快就绪。",
  "Strike the first enemy. Each Pilot hit takes 2.5s off Cold scoop.":
    "命中首个敌人。每命中一名敌方英雄，「冰勺」的冷却时间缩短 2.5 秒。",
  "Drop into a crowd from the hanging gardens. Each Pilot within your sweep restores health.":
    "从空中花园跃入敌群。横扫每击中一名敌方英雄，都能为自己恢复生命值。",
  "Gather the whole batch with a pull. Jump to stun and fire through them to shorten your next jump.":
    "一把拉拢所有敌人。跳进人群击晕他们，再贯穿敌阵，缩短跳跃的冷却时间。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Butter leap.":
    "穿透直线上的敌人。每命中一名敌方英雄，「黄油跃」的冷却时间缩短 2 秒。",
  "Draw enemies back into a bed of flowers. Chain the two slows before firing the beam.":
    "把敌人拉回花丛。接连施加两次减速，再射出光束。",
  "Write a slow line in ash. Bind the group, then land Ash mark to bring back your snare sooner.":
    "用灰烬画出减速线。禁锢敌群，再用「灰痕」命中他们，缩短禁锢技能的冷却时间。",
  "Detonate a circle after a delay. Each Pilot hit takes 2s off Smolder.":
    "短暂延迟后引爆圆形区域。每命中一名敌方英雄，「余火」的冷却时间缩短 2 秒。",
  "Dart across cover and slow the landing. A clean shot buys time on your next haste shield.":
    "迅速越过掩体，在落点施加减速。精准命中能让下一次加速护盾更快就绪。",
  "Strike the first enemy. Each Pilot hit takes 2.5s off Wing beat.":
    "命中首个敌人。每命中一名敌方英雄，「振翅」的冷却时间缩短 2.5 秒。",
  "Wait just beyond reach. Vault from cover and sweep a wounded group before sending a beam through it.":
    "在对方的攻击范围外等待。从掩体后跃出，横扫受伤的敌群，再用光束贯穿他们。",
  "Mark a Pilot with smoke. Place the delayed stun along their escape route and leap to slow them.":
    "用烟雾标记敌方英雄。在对方逃跑的路线上布下延时眩晕，再跃过去施加减速。",
  "Sight along the edge of the stone. Fire from afar, then land a slowing jump across their path.":
    "沿岩石边缘瞄准。从远处射击，再跳到目标前方，落地时使其减速。",
  "Keep the cloud bank between your allies and the chase. Pierce enemy Pilots to recover health.":
    "让云层隔开队友和追兵。贯穿敌方英雄可以恢复生命值。",
  "Guide allies back into your light. Slow a pursuit, then fire through Pilots for a quicker second slow.":
    "引导队友回到灯光下。减速追兵，再贯穿敌方英雄，更快地施加第二次减速。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Velvet dust.":
    "穿透直线上的敌人。每命中一名敌方英雄，「绒粉」的冷却时间缩短 2 秒。",
  "Carry a shield into the ruins. Swing while it holds and use your last strike on wounded targets.":
    "举盾进入废墟。趁护盾还在时挥击，把最后一击留给残血目标。",
  "Pull the group into a tight curve. Pierce several Pilots to draw them together again sooner.":
    "把敌群拉成一道紧密的弧线。贯穿多名敌方英雄，就能更快地再次聚拢他们。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Chitin net.":
    "穿透直线上的敌人。每命中一名敌方英雄，「甲壳网」的冷却时间缩短 2.5 秒。",
  "Uncover a trail with two snares. Land Shell imprint on a trapped group to prepare Stone circle sooner.":
    "用两道陷阱探清路径。以「贝壳印痕」命中被困的敌群，能让「石环」更快就绪。",
  "Detonate a circle after a delay. Each Pilot hit takes 2.5s off Stone circle.":
    "短暂延迟后引爆圆形区域。每命中一名敌方英雄，「石环」的冷却时间缩短 2.5 秒。",
  "Catch a runner in a snare and vault away. A shot through Pilots gives you a quicker return.":
    "用陷阱困住奔跑的敌人，再翻跃离开。射穿敌方英雄，就能更快地跃回战场。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Air step.":
    "穿透直线上的敌人。每命中一名敌方英雄，「踏风」的冷却时间缩短 2 秒。",
  "Leave a slow trail after a leap. Sweep across your pursuers and finish the wounded with a beam.":
    "跳跃落地，留下一道减速痕迹。横扫追兵，用光束解决残血目标。",
  "Sweep the ground ahead. Each Pilot hit takes 2s off Window vault.":
    "横扫前方地面。每命中一名敌方英雄，「翻窗」的冷却时间缩短 2 秒。",
  "Bound over the first ledge and stun on landing. Hold the longer jump for anyone who gets away.":
    "跃过第一道高台，落地时击晕敌人。留着更远的一跳追击逃脱的对手。",
  "Follow a distant target. Pin them in a circle, shoot from afar and use the landing to keep them there.":
    "追踪远处的目标。把对方困在圈内，先从远处射击，再跃过去将其留在原地。",
  "Hover outside the skirmish. Slow a target before your shot and vault away from the counterattack.":
    "盘旋在战场外围。射击前先减速目标，再翻跃躲开反击。",
  "Strike the first enemy. Deal 29% more damage to slowed targets. Nearby minions take 26% damage.":
    "命中首个敌人。对已减速目标的伤害提高 29%。附近小兵受到 26% 的伤害。",
  "Guard the gallery with two landings. Slide to stop a rush and pierce the line to recover the slide sooner.":
    "靠两次突进守护画廊。滑行拦下冲锋，再贯穿敌阵，缩短滑行的冷却时间。",
  "Pierce a line of enemies. Each Pilot hit takes 2s off Blockade.":
    "穿透直线上的敌人。每命中一名敌方英雄，「封锁」的冷却时间缩短 2 秒。",
  "Stitch a snare across the path. Heal nearby allies and recover your own health with a direct hit.":
    "在路上缝起一道陷阱。治疗附近队友，再直接命中敌方英雄，为自己恢复生命值。",
  "Secure the deck behind a shield. Sweep the boarding party and get the next shield back sooner.":
    "举盾守住甲板。横扫登船的敌人，让下一次护盾更快就绪。",
  "Sweep the ground ahead. Each Pilot hit takes 2.5s off Ship bell.":
    "横扫前方地面。每命中一名敌方英雄，「船钟」的冷却时间缩短 2.5 秒。",
  "Pull a group off the stairs and jump into its centre. Time your next stun as the first one ends.":
    "把敌人从台阶上拉下来，跃入敌群中央。第一次眩晕即将结束时，再接上第二次。",
  "Strike a low chord to slow a group. Your next shot roots a slowed Pilot for the refrain.":
    "奏出低沉的和弦使敌人减速。下一发音符能禁锢减速的敌方英雄，为副歌做准备。",
  "Strike the first enemy. Root slowed Pilots for 0.72s. Nearby minions take 73% damage.":
    "命中首个敌人，禁锢已减速的敌方英雄 0.72 秒。附近小兵受到 73% 的伤害。",
  "Mark the edge of the frame. Leap across the group to slow them before the final blast falls.":
    "标出画框的边缘。趁最后一击尚未落下，跃过敌群，减慢他们的脚步。",
  "Catch a gust with your haste shield. Vault to strike, then pierce a line of wounded targets.":
    "开启加速护盾，借风跃上前出击，再贯穿一排受伤的敌人。",
  "Sweep a slow arc across the deck. Leap to spread the slow and channel a short beam at close range.":
    "在甲板上横扫出一道减速弧线。跳跃扩大减速范围，再近身持续射出短程光束。",
  "Gather scattered targets with a pull. Back away for a longer shot and aim the last blast at their feet.":
    "把分散的目标拉到一起。后退拉开射击距离，把最后一击瞄准他们脚下。",
  "Focus the lens on slowed targets. Pierce their formation and vault to a clear angle for the beam.":
    "将镜头对准已减速的目标。贯穿敌阵，再翻跃到视野开阔的角度射出光束。",
  "Carry shelter into the fight. Heal the crew before you jump and face the next wave with a stun.":
    "带着护盾投入战斗。起跳前先治疗队友，再用眩晕迎击下一波敌人。",
  "Grow a healing reef beneath the team. Each Pilot pierced brings the next patch closer.":
    "在队友脚下培育一片能提供治疗的珊瑚礁。每贯穿一名敌方英雄，都能更快地再次培育。",
  "Pierce a line of enemies. Each Pilot hit takes 2.5s off Coral nursery.":
    "穿透直线上的敌人。每命中一名敌方英雄，「珊瑚苗圃」的冷却时间缩短 2.5 秒。",

  // Short introductions used by the selection screen.
  "Glide over a low wall and spend the stored sunlight on your next strike.":
    "滑翔越过矮墙，下一击释放积蓄的日光。",
  "Leap into a crowd, stun the front line and hold your ground behind a shield of embers.":
    "跃入敌群，击晕前排，再借余烬护盾稳住阵脚。",
  "Send a gust around a corner, then vault the wall to finish the chase.":
    "让疾风绕过墙角，再翻墙追上对手。",
  "Drop a sky bell into the lane, then spread your wings and sweep over a wall.":
    "在兵线上降下金钟，随后展翅飞越高墙。",
  "Draw enemies into orbit and catch them on the return of your ring.":
    "把敌人拉入轨道，让回旋的光环再次命中他们。",
  "Trap a narrow path and close the escape route with a barrage of flares.":
    "在狭道上布下陷阱，再用密集的信号弹封住退路。",
  "Find hidden enemies, then draw a line through their ranks from a safe distance.":
    "找出隐藏的敌人，从安全距离一击贯穿敌阵。",
  "Lead the charge with twin drums. Shield your squad while they catch up.":
    "举起双鼓率先冲锋，用护盾掩护跟进的队友。",
  "Bind enemies with silk and send paper swallows to heal your team.":
    "用丝线缠住敌人，派出纸燕治疗队友。",
  "Slip across rooftops, vanish under a veil and single out a rival.":
    "在屋顶间穿行，借夜幕隐身，伺机单独对付一名敌人。",
}

export function describe(text) {
  return Object.hasOwn(descriptions, text) ? descriptions[text] : text
}
