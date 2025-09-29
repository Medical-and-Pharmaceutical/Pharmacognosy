const shoyakuList = [
    { japanese: "麻黄", latin: "Ephedrae Herba", info: "マオウ科の Ephedra sinica などの地上茎。主成分はアルカロイドの(-)-エフェドリンなどで、交感神経興奮作用を示す。発汗、鎮咳、鎮痛などを目的に葛根湯や麻黄湯などに配合される。" },
    { japanese: "桂皮", latin: "Cinnamomi Cortex", info: "クスノキ科 Cinnamomum cassia の樹皮。主成分は精油のケイヒアルデヒド。体を温める作用があり、軽い発汗、冷えの改善、鎮痛などを目的に桂枝湯や葛根湯などに配合される。香辛料のシナモンとしても知られる。" },
    { japanese: "生姜・乾生姜", latin: "Zingiberis Rhizoma", info: "ショウガ科 Zingiber officinale の根茎。辛味成分は[6]-ギンゲロールなど。体を温めて発汗を促す作用（辛温解表）があり、葛根湯などに配合される。また、芳香性健胃薬としても用いられる。" },
    { japanese: "葛根", latin: "Puerariae Radix", info: "マメ科クズ Pueraria lobata の周皮を除いた根。主成分はイソフラボン誘導体のプエラリン。穏やかに発汗させ、熱を冷ます作用（辛涼解表）があり、代表的な処方に葛根湯がある。鎮痙作用や血管拡張作用も報告されている。" },
    { japanese: "大黄", latin: "Rhei Rhizoma", info: "タデ科ダイオウ類の Rheum palmatum などの根茎。瀉下（下剤）作用のあるセンノシド類を含む。便秘改善のほか、熱を冷まし血の巡りを良くする目的で大黄甘草湯や桃核承気湯などに配合される。" },
    { japanese: "人参", latin: "Ginseng Radix", info: "ウコギ科オタネニンジン Panax ginseng の根。「高麗人参」とも呼ばれる。サポニンの一種であるギンセノシド類を含み、強壮作用で知られる。体力低下や食欲不振の改善を目的に人参湯などに配合される。" },
    { japanese: "紅参", latin: "Ginseng Radix Rubra", info: "ウコギ科オタネニンジンの根を蒸したもの。蒸す修治により、人参にはないギンセノシドRg3などが生成される。人参よりも身体のエネルギーや体液を補う作用が強いとされ、単味で処方されることも多い。" },
    { japanese: "竹節人参", latin: "Panacis Japonici Rhizoma", info: "ウコギ科トチバニンジン Panax japonicus の根茎を湯通ししたもの。オレアナン型サポニンのチクセツサポニン類を含む。人参の代用品として用いられ、鎮咳去痰作用や健胃作用、抗炎症作用が認められている。" },
    { japanese: "甘草", latin: "Glycyrrhizae Radix", info: "マメ科 Glycyrrhiza uralensis などの根およびストロン。主成分は甘味のあるグリチルリチン酸。漢方薬の約7割に配合され、鎮痛や諸薬の調和を目的に用いられる。多量摂取で偽アルドステロン症の副作用に注意が必要。" },
    { japanese: "黄耆", latin: "Astragali Radix", info: "マメ科キバナオウギ Astragalus membranaceus などの根。トリテルペンサポニンのアストラガロシド類を含む。身体のエネルギーを補い（補気）、免疫力を高める作用があるとされ、滋養強壮や止汗、利尿に用いられる。" },
    { japanese: "晋耆・紅耆", latin: "Hedysari Radix", info: "マメ科 Hedysarum polybotrys の根。中国では黄耆の良品として使用されてきたが、基原植物は異なる属の植物である。薬能や性味は黄耆と同一とされる。" },
    { japanese: "大棗", latin: "Ziziphi Fructus", info: "クロウメモドキ科ナツメ Ziziphus jujuba の果実。糖類のほか、サポニンやサイクリックAMPを高含量に含有する。胃腸機能を整え、精神を安定させる目的で、生姜・甘草と共に多くの漢方薬に配合される。" },
    { japanese: "枳実", latin: "Aurantii Fructus Immaturus", info: "ミカン科ダイダイ Citrus aurantium などの未熟果実を乾燥させたもの。主成分はフラボノイドのナリンギンなど。気の滞りによる胸腹部のつかえや痛みを改善し、消化不良などに用いられる。" },
    { japanese: "陳皮", latin: "Citri Unshiu Pericarpium", info: "ミカン科ウンシュウミカン Citrus unshiu の成熟した果皮を乾燥させたもの。主成分は精油の(+)−リモネンやフラボノイドのヘスペリジン。気の巡りを良くし、胃腸機能を整え、食欲不振や嘔吐などに用いられる。" },
    { japanese: "厚朴", latin: "Magnoliae Cortex", info: "モクレン科ホオノキ Magnolia obovata の樹皮。主成分はリグナン系のマグノロールやホオノキオール。中枢性の筋弛緩作用や鎮静作用が報告されている。気の滞りによる腹部の膨満感や不安神経症、喘息などに用いられる。" },
    { japanese: "茯苓", latin: "Poria", info: "サルノコシカケ科マツホド Wolfiporia cocos の菌核を乾燥させたもの。マツの根に寄生する。成分の90%以上が多糖類のβ-グルカン。利水作用があり、むくみやめまい、下痢などに用いられる。精神安定作用も報告されている。" },
    { japanese: "猪苓", latin: "Polyporus", info: "サルノコシカケ科チョレイマイタケ Polyporus umbellatus の菌核を乾燥させたもの。主成分はステロイドのエルゴステロールや多糖類。茯苓より強い利水作用を持つとされ、排尿困難やむくみなどに用いられる。" },
    { japanese: "沢瀉", latin: "Alismatis Tuber", info: "オモダカ科サジオモダカ Alisma orientale の塊茎で、通例、周皮を除いたもの。主成分はトリテルペン類のアリソールAなど。利水作用があり、尿量増加や血中コレステロール低下作用が報告され、めまいやむくみ、排尿困難に用いられる。" },
    { japanese: "白朮", latin: "Atractylodis Rhizoma", info: "キク科オケラ Atractylodes japonica の根茎。精油成分としてアトラクチロンなどを含む。胃腸機能を高め（健脾）、水分代謝を調整する（利水）作用があるため、食欲不振、下痢、むくみなどに用いられる。" },
    { japanese: "蒼朮", latin: "Atractylodis Lanceae Rhizoma", info: "キク科ホソバオケラ Atractylodes lancea の根茎。精油成分としてβ-オイデスモールなどを含む。白朮よりも湿気を取り除く作用（燥湿）が強く、胃腸炎や関節リウマチなどに応用される。発汗作用もある。" },
    { japanese: "麦門冬", latin: "Ophiopogonis Radix", info: "ユリ科ジャノヒゲ Ophiopogon japonicus の根の膨大部。主成分はステロイドサポニンのオフィオポゴニン類。体を潤す作用（滋陰）があり、乾いた咳、痰の切れが悪い症状、口の渇きなどに用いられる。血糖降下作用も報告されている。" },
    { japanese: "地黄", latin: "Rehmanniae Radix", info: "ゴマノハグサ科アカヤジオウ Rehmannia glutinosa などの根。そのまま乾燥したものを「乾地黄」、蒸して加工したものを「熟地黄」と呼ぶ。主成分はイリドイド配糖体のカタルポールなど。血を補い（補血）、体を潤す（滋陰）作用がある。" },
    { japanese: "芍薬", latin: "Paeoniae Radix", info: "ボタン科シャクヤク Paeonia lactiflora の根。主成分はモノテルペンのペオニフロリン。鎮痛、鎮痙作用があり、筋肉のけいれんや月経痛などに用いられる。血を補う作用（補血）もあるとされ、婦人科系の要薬の一つ。" },
    { japanese: "当帰", latin: "Angelicae Acutilobae Radix", info: "セリ科トウキ Angelica acutiloba の根。血行を良くし、血を補う作用（補血・活血）があり、特に婦人科系の疾患で多用される。鎮痛、鎮静作用も持ち、冷え症や月経不順、更年期障害などに用いられる。" },
    { japanese: "川芎", latin: "Cnidii Rhizoma", info: "セリ科センキュウ Cnidium officinale の根茎。血行を促進する作用（活血）が強く、頭痛や生理痛などの痛みを改善する。主成分はフタリド類のリグスチリドなど。" },
    { japanese: "牡丹皮", latin: "Moutan Cortex", info: "ボタン科ボタン Paeonia suffruticosa の根皮。主成分はフェノール類のペオノール。血の滞り（瘀血）を改善し、炎症を鎮める（清熱涼血）作用がある。月経不順や打撲、皮膚の化膿などに用いられる。" },
    { japanese: "桃仁", latin: "Persicae Semen", info: "バラ科モモ Prunus persica の種子。主成分は青酸配糖体のアミグダリン。血の滞り（瘀血）を改善する作用があり、月経不順や便秘（潤腸作用による）に用いられる。" },
    { japanese: "延胡索", latin: "Corydalis Tuber", info: "ケシ科エンゴサク Corydalis turtschaninovii の塊茎。アルカロイドのコリダリンなどを含む。優れた鎮痛作用があり、「活血止痛」の要薬として様々な痛みに応用される。" },
    { japanese: "黄連", latin: "Coptidis Rhizoma", info: "キンポウゲ科オウレン Coptis japonica などの根茎。主成分はアルカロイドのベルベリン。非常に苦い。強い消炎、解毒、抗菌作用（清熱燥湿）があり、消化器系の感染症や精神不安に用いられる。" },
    { japanese: "黄柏", latin: "Phellodendri Cortex", info: "ミカン科キハダ Phellodendron amurense の樹皮。黄連と同様にベルベリンを含み、強い消炎、抗菌作用がある。特に下半身の炎症や湿疹、おりものなどに用いられることが多い。" },
    { japanese: "黄芩", latin: "Scutellariae Radix", info: "シソ科コガネバナ Scutellaria baicalensis の根。フラボノイドのバイカリンなどを含む。消炎、解熱作用（清熱）があり、特に肺や消化器の炎症、高熱、アレルギー性疾患に用いられる。" },
    { japanese: "柴胡", latin: "Bupleuri Radix", info: "セリ科ミシマサイコ Bupleurum falcatum の根。主成分はサイコサポニン類。解熱作用や抗炎症作用があり、胸脇部の張りや痛み、往来寒熱（熱が出たり下がったりする症状）を改善する。ストレス緩和にも働く。" },
    { japanese: "山梔子", latin: "Gardeniae Fructus", info: "アカネ科クチナシ Gardenia jasminoides の果実。イリドイド配糖体のゲニポシドを含む。熱を冷まし（清熱）、湿気を取り除く作用があり、炎症、黄疸、精神的なイライラ、不眠などに用いられる。" },
    { japanese: "加工ブシ", latin: "Aconiti Radix Processa", info: "キンポウゲ科ハナトリカブト Aconitum carmichaelii の子根を減毒加工したもの。主成分はアコニチン系アルカロイド。体を温め、新陳代謝を高める作用が非常に強く、冷えによる痛みに用いられる。毒性が強い。" },
    { japanese: "乾姜", latin: "Zingiberis Rhizoma Processum", info: "ショウガ科ショウガの根茎を蒸したもの。辛味成分の[6]-ショーガオールを多く含む。生姜よりも体を内部から温める作用（温中）が強く、腹部の冷え、嘔吐、下痢などに用いられる。" },
    { japanese: "杏仁", latin: "Armeniacae Semen", info: "バラ科アンズ Prunus armeniaca の種子。主成分はアミグダリン。咳を鎮め、痰を切りやすくする作用（鎮咳去痰）がある。腸を潤し、便通を良くする効果もある。" },
    { japanese: "半夏", latin: "Pinelliae Tuber", info: "サトイモ科カラスビシャク Pinellia ternata の塊茎。吐き気を鎮める作用（鎮吐・止嘔）が代表的で、つわりや乗り物酔い、胃の不快感による嘔吐に用いられる。痰を取り除く作用もある。" },
    { japanese: "五味子", latin: "Schisandrae Fructus", info: "マツブサ科チョウセンゴミシ Schisandra chinensis の果実。酸味、甘味、苦味、辛味、塩味の五つの味を持つ。咳を鎮め（鎮咳）、消耗した体液を補い（収斂）、寝汗や下痢を止める作用がある。" },
    { japanese: "桔梗根", latin: "Platycodi Radix", info: "キキョウ科キキョウ Platycodon grandiflorus の根。サポニンを多く含む。痰を出しやすくし（去痰）、膿を排出する作用（排膿）があるため、のどの痛みや腫れ、咳、痰が絡む症状に用いられる。" },
    { japanese: "遠志", latin: "Polygalae Radix", info: "ヒメハギ科イトヒメハギ Polygala tenuifolia の根。精神を安定させ（安神）、記憶力を改善する（益智）作用があるとされる。去痰作用もあり、咳にも用いられる。" },
    { japanese: "阿膠", latin: "Asini Corii Collas", info: "ウマ科ロバ Equus asinus の皮を煮て製した膠（にかわ）。主成分はコラーゲン。血を補い（補血）、出血を止める（止血）作用がある。また、体を潤す作用（滋陰）も持つ。" },
    { japanese: "威霊仙", latin: "Clematidis Radix", info: "キンポウゲ科 Clematis chinensis などの根および根茎。関節の痛みやしびれを取り除く作用があり、特に関節リウマチなどの治療に用いられてきた。" },
    { japanese: "茵蔯蒿・茵陳蒿", latin: "Artemisiae Capillaris Flos", info: "キク科カワラヨモギ Artemisia capillaris の花穂。肝臓の熱をとり、湿気を排出する作用で知られ、黄疸の治療の要薬とされる。皮膚のかゆみにも応用される。" },
    { japanese: "淫羊藿", latin: "Epimedii Herba", info: "メギ科イカリソウ Epimedium grandiflorum などの地上部。体を温め、強壮作用があり、インポテンツや足腰の衰え、頻尿などに用いられる。" },
    { japanese: "茴香", latin: "Foeniculi Fructus", info: "セリ科ウイキョウ Foeniculum vulgare の果実。腹部を温め、気の巡りを良くして痛みを止める作用がある。胃腸薬や香辛料（フェンネル）として用いられる。" },
    { japanese: "鬱金", latin: "Curcumae Longae Rhizoma", info: "ショウガ科ウコン Curcuma longa の根茎。気の巡りを良くし、血の滞り（瘀血）を改善する。肝機能を高め、精神を安定させる作用もある。カレー粉の原料。" },
    { japanese: "烏薬・天文烏薬", latin: "Linderae Radix", info: "クスノキ科テンダイウヤク Lindera aggregata の根。気の巡りを良くし、体を温めて痛みを止める作用がある。特に腹部の冷えや痛み、頻尿に用いられる。" },
    { japanese: "黄精", latin: "Polygonati Rhizoma", info: "ユリ科カギクルマバナルコユリ Polygonatum sibiricum の根茎。体力と体液を補い、体を潤す作用がある。病後の衰弱や空咳、糖尿病の口渇などに用いられる。" },
    { japanese: "桜皮", latin: "Pruni Cortex", info: "バラ科ヤマザクラ Prunus jamasakura などの樹皮。解毒作用や皮膚病の改善に用いられ、民間薬として十味敗毒散の代わりに使われることがある。" },
    { japanese: "艾葉", latin: "Artemisiae Argyi Folium", info: "キク科ヨモギ Artemisia argyi の葉。体を温め、出血を止める（温経止血）作用があり、不正出血や下腹部の冷え、痛みに用いられる。お灸のもぐさの原料。" },
    { japanese: "夏枯草", latin: "Prunellae Spica", info: "シソ科ウツボグサ Prunella vulgaris の花穂。炎症や腫れを鎮める作用（清熱瀉火）があり、リンパ節の腫れ、目の充血、高血圧などに用いられる。" },
    { japanese: "何首烏", latin: "Polygoni Multiflori Radix", info: "タデ科ツルドクダミ Polygonum multiflorum の塊根。肝臓や腎臓の働きを補い、白髪を黒くし、足腰を丈夫にするとされる。便通を良くする作用もある。" },
    { japanese: "莪朮・莪蒁", latin: "Curcumae Rhizoma", info: "ショウガ科ガジュツ Curcuma zedoaria の根茎。血の滞り（瘀血）を改善し、気の巡りを良くする作用が非常に強く、強い腹痛や生理痛、腫瘤などに用いられる。" },
    { japanese: "藿香・広藿香", latin: "Pogostemoni Herba", info: "シソ科パチョリ Pogostemon cablin の地上部。胃腸の湿気を取り除き、吐き気や下痢を止める作用がある。夏風邪や食あたりに用いられる。" },
    { japanese: "滑石・軟滑石", latin: "Kasseki", info: "含水ケイ酸アルミニウムおよびマグネシウム鉱物（タルク）。利水作用と解熱作用があり、排尿困難やむくみ、夏の暑気あたりに用いられる。ベビーパウダーの原料。" },
    { japanese: "栝楼根", latin: "Trichosanthis Radix", info: "ウリ科キカラスウリ Trichosanthes kirilowii の根。熱を冷まし、体液を生み出して渇きを癒す。糖尿病による口渇や、咳、痰の治療に用いられる。" },
    { japanese: "菊花", latin: "Chrysanthemi Flos", info: "キク科シマカンギク Chrysanthemum indicum の花。体の表面の熱を発散させ、特に目や頭部の熱を冷ます作用に優れる。目の充血や痛み、頭痛、めまいに用いられる。" },
    { japanese: "羌活", latin: "Notopterygii Rhizoma", info: "セリ科 Notopterygium incisum の根茎および根。体の表面の痛み、特に上半身や後頭部、背中の風邪による痛みに用いられる。発汗作用も持つ。" },
    { japanese: "枸杞子", latin: "Lycii Fructus", info: "ナス科クコ Lycium barbarum の果実。肝臓や腎臓の働きを補い、目に栄養を与える（明目）作用で知られる。目の疲れや視力低下、足腰のだるさに用いられる。" },
    { japanese: "苦参", latin: "Sophorae Radix", info: "マメ科クララ Sophora flavescens の根。強い抗菌作用と抗炎症作用があり、体の熱や湿気を取り除く。皮膚のかゆみ、湿疹、水虫などに外用・内服で用いられる。" },
    { japanese: "荊芥穂", latin: "Schizonepetae Spica", info: "シソ科ケイガイ Schizonepeta tenuifolia の花穂。穏やかな発汗作用で体の表面の邪気を発散させる（発表）。風邪の初期症状や皮膚のかゆみに用いられる。" },
    { japanese: "決明子", latin: "Cassiae Semen", info: "マメ科エビスグサ Cassia obtusifolia の種子。便通を良くする作用（緩下）と、目の熱を冷まして機能を改善する作用（清肝明目）がある。ハブ茶として知られる。" },
    { japanese: "牽牛子", latin: "Pharbitidis Semen", info: "ヒルガオ科アサガオ Pharbitis nil の種子。非常に強い瀉下作用と利水作用があり、重篤な便秘やむくみに用いられるが、作用が激しいため注意が必要。" },
    { japanese: "紅花", latin: "Carthami Flos", info: "キク科ベニバナ Carthamus tinctorius の花。血行を促進し、血の滞り（瘀血）を取り除く作用が強い。月経痛、産後の腹痛、打撲傷などに用いられる。" },
    { japanese: "香附子", latin: "Cyperi Rhizoma", info: "カヤツリグサ科ハマスゲ Cyperus rotundus の根茎。気の巡りを良くする作用（理気）に優れ、「気病の総司」と称される。ストレスによる腹痛や生理不順、胸のつかえなどに用いられる。" },
    { japanese: "粳米", latin: "Oryzae Fructus", info: "イネ科イネ Oryza sativa の種子（うるち米）。胃腸の働きを助け、他の生薬の刺激性を緩和する目的で白虎湯などに配合される。" },
    { japanese: "牛黄", latin: "Bezoar Bovis", info: "ウシ科ウシ Bos taurus domesticus の胆石。非常に強い解熱、解毒、鎮痙作用があり、高熱、意識障害、痙攣など重篤な症状に用いられる。非常に高価。" },
    { japanese: "牛膝", latin: "Achyranthis Radix", info: "ヒユ科ヒナタイノコズチ Achyranthes fauriei の根。血の巡りを良くし、瘀血を取り除く。また、肝腎を補い足腰を丈夫にする作用があり、関節痛や月経不順に用いられる。" },
    { japanese: "呉茱萸", latin: "Euodiae Fructus", info: "ミカン科ゴシュユ Euodia officinalis の果実。体を温める作用が非常に強く、特に胃の冷えによる吐き気や、寒さによる頭痛に用いられる。鎮痛作用も持つ。" },
    { japanese: "牛蒡子", latin: "Arctii Fructus", info: "キク科ゴボウ Arctium lappa の果実。解毒作用があり、風邪によるのどの痛みや腫れ、皮膚の化膿、発疹などに用いられる。" },
    { japanese: "胡麻", latin: "Sesami Semen", info: "ゴマ科ゴマ Sesamum indicum の種子。体を潤し（滋陰）、便通を良くする（潤腸）作用がある。栄養価が高く、病後の体力回復にも良いとされる。" },
    { japanese: "細辛", latin: "Asiasari Radix", info: "ウマノスズクサ科ウスバサイシン Asiasarum sieboldii の根および根茎。体を温め、寒さによる頭痛や鼻水、関節の痛みに用いられる。鎮咳作用もある。" },
    { japanese: "山査子", latin: "Crataegi Fructus", info: "バラ科サンザシ Crataegus cuneata の果実。消化を助ける作用があり、特に肉類や脂肪分の多い食事による消化不良に効果的。血行を改善する作用もある。" },
    { japanese: "山茱萸", latin: "Corni Fructus", info: "ミズキ科サンシュユ Cornus officinalis の果肉。肝臓や腎臓の働きを補い、体液や精気の漏れを防ぐ（収斂）作用がある。頻尿、多汗、めまいなどに用いられる。" },
    { japanese: "山椒", latin: "Zanthoxyli Pericarpium", info: "ミカン科サンショウ Zanthoxylum piperitum の果皮。腹部を温め、冷えによる痛みを止める。殺虫作用もあり、回虫駆除にも使われた。" },
    { japanese: "酸棗仁", latin: "Ziziphi Semen", info: "クロウメモドキ科サネブトナツメ Ziziphus jujuba var. spinosa の種子。精神を安定させる作用（養心安神）があり、不眠、動悸、物忘れなどに用いられる。寝汗を止める効果もある。" },
    { japanese: "山薬", latin: "Dioscoreae Rhizoma", info: "ヤマノイモ科ヤマノイモ Dioscorea japonica などの根茎。滋養強壮作用があり、食欲不振、下痢、疲労倦怠感などに用いられる。体を潤す作用も持つ。" },
    { japanese: "紫根", latin: "Lithospermi Radix", info: "ムラサキ科ムラサキ Lithospermum erythrorhizon の根。解熱、解毒、血行促進作用があり、皮膚病、湿疹、火傷などに用いられる。染料としても有名。" },
    { japanese: "蒺藜子", latin: "Tribuli Fructus", info: "ハマビシ科ハマビシ Tribulus terrestris の果実。肝機能の亢進を抑え、めまいや目の充血、頭痛に用いられる。皮膚のかゆみを止める作用もある。" },
    { japanese: "柿蒂", latin: "Kaki Calyx", info: "カキノキ科カキ Diospyros kaki のヘタ。気の流れを下に降ろす作用があり、しゃっくりを止める効果で知られている。" },
    { japanese: "蛇床子", latin: "Cnidii Monnieris Fructus", info: "セリ科オカゼリ Cnidium monnieri の果実。体を温め、湿気を取り除く。インポテンツや帯下（おりもの）、皮膚のかゆみ（湿疹）などに用いられる。" },
    { japanese: "車前子", latin: "Plantaginis Semen", info: "オオバコ科オオバコ Plantago asiatica の種子。利尿作用（利水）があり、むくみや排尿困難に用いられる。咳を鎮め（止咳）、目の充血を改善する（明目）作用もある。" },
    { japanese: "縮砂", latin: "Amomi Semen", info: "ショウガ科シュクシャ Amomum villosum などの果実。胃腸を温め、湿気を取り除き、消化を助ける。食欲不振、腹部の張り、吐き気などに用いられ、安胎作用もあるとされる。" },
    { japanese: "小豆蔲", latin: "Cardamomi Fructus", info: "ショウガ科ショウズク Elettaria cardamomum の果実。縮砂と同様に胃腸を温め、消化を促進する。香辛料のカルダモンとして有名。" },
    { japanese: "升麻", latin: "Cimicifugae Rhizoma", info: "キンポウゲ科サラシナショウマ Cimicifuga foetida などの根茎。解熱、解毒作用とともに、下に落ち込んだ気を持ち上げる（升提）作用が特徴。内臓下垂や脱肛に用いられる。" },
    { japanese: "辛夷", latin: "Magnoliae Flos", info: "モクレン科タムシバ Magnolia salicifolia などのつぼみ。鼻の通りを良くする作用（通竅）に優れ、鼻づまり、蓄膿症、アレルギー性鼻炎などに用いられる。" },
    { japanese: "神麯", latin: "Massa Medicata Fermentata", info: "小麦粉や赤小豆などを混ぜて、数種類の生薬の葉で包んで発酵させたもの。消化を助ける作用があり、特に穀類の消化不良、食欲不振に用いられる。" },
    { japanese: "石膏", latin: "Gypsum Fibrosum", info: "天然の含水硫酸カルシウム。非常に強い解熱作用（清熱瀉火）があり、高熱やひどい喉の渇き、多量の発汗を伴う感染症などに用いられる。" },
    { japanese: "前胡", latin: "Peucedani Radix", info: "セリ科ハクサンボウフウ Peucedanum praeruptorum などの根。体の表面の熱を発散させると同時に、肺の気の流れを良くして咳を鎮め、痰を出しやすくする。" },
    { japanese: "川骨", latin: "Nupharis Rhizoma", info: "スイレン科コウホネ Nupharis japonica の根茎。血の滞り（瘀血）を改善し、腫れや痛みを和らげる作用がある。打撲傷や月経痛に用いられる。" },
    { japanese: "蟾酥", latin: "Bufonis Crustis", info: "ヒキガエル科アジアヒキガエル Bufo gargarizans などの毒腺の分泌物を乾燥させたもの。強力な強心作用、鎮痛作用、解毒作用があり、気つけ薬や皮膚病の薬に配合される。" },
    { japanese: "蝉退", latin: "Cicadae Periostracum", info: "セミ科アブラゼミ Cryptotympana facialis などの抜け殻。体の表面の熱や邪気を発散させる。皮膚のかゆみや発疹、目の充血、声がれなどに用いられる。" },
    { japanese: "桑白皮", latin: "Mori Cortex", info: "クワ科マグワ Morus alba の根皮。肺の熱を冷まし、咳を鎮める作用（清肺平喘）と、利尿作用によりむくみを改善する作用（利水消腫）がある。" },
    { japanese: "蘇木", latin: "Sappan Lignum", info: "マメ科スオウ Caesalpinia sappan の心材。血行を促進し、血の滞り（瘀血）を取り除く作用があり、打撲による腫れや痛み、月経痛などに用いられる。" },
    { japanese: "紫蘇葉", latin: "Perillae Herba", info: "シソ科シソ Perilla frutescens var. crispa の葉。発汗を促し、気の巡りを良くする。魚介類の毒を消す作用もあるとされ、刺身のつまとしても有名。風邪の初期症状や気分のふさぎ込みに用いられる。" },
    { japanese: "丹参", latin: "Salviae Miltiorrhizae Radix", info: "シソ科タンジン Salvia miltiorrhiza の根。血行を促進し、瘀血を取り除く作用が強く、狭心症や生理不順、肝臓の疾患などに用いられる。精神安定作用もある。" },
    { japanese: "竹筎", latin: "Bambusae Caulis", info: "イネ科ハチク Bambusa textilis などの内層。熱を冷まし、痰を取り除く（清熱化痰）。胃の熱による吐き気を鎮める作用もあり、つわりや二日酔いにも応用される。" },
    { japanese: "知母", latin: "Anemarrhenae Rhizoma", info: "ユリ科ハナスゲ Anemarrhena asphodeloides の根茎。体の熱を冷まし、体液を生み出して潤す（滋陰）作用がある。糖尿病の口渇や、熱病によるほてり、空咳などに用いられる。" },
    { japanese: "茶葉", latin: "Camelliae Sinensis Folium", info: "ツバキ科チャ Camellia sinensis の葉。覚醒作用、利尿作用、解熱作用がある。" },
    { japanese: "丁子・丁香", latin: "Caryophylli Flos", info: "フトモモ科チョウジ Syzygium aromaticum のつぼみ。体を温める作用が強く、特に胃の冷えによる痛みや嘔吐、しゃっくりに用いられる。香辛料のクローブ。" },
    { japanese: "釣藤鈎", latin: "Uncariae Uncis Cum Ramulus", info: "アカネ科カギカズラ Uncaria rhynchophylla の若枝のトゲ。鎮痙作用があり、肝臓の機能亢進による内風（めまい、痙攣など）を鎮める。高血圧による頭痛やめまいに用いられる。" },
    { japanese: "天南星", latin: "Arisaematis Tuber", info: "サトイモ科テンナンショウ Arisaema heterophyllum などの塊茎。痰を取り除き、痙攣を鎮める作用があるが、毒性も強い。めまい、しびれ、中風などに用いられる。" },
    { japanese: "天麻", latin: "Gastrodiae Tuber", info: "ラン科オニノヤガラ Gastrodia elata の塊茎。めまいや痙攣を鎮める作用があり、特に内風（めまい、痙攣など）による症状の要薬とされる。頭痛、高血圧、半身不随などにも応用。" },
    { japanese: "天門冬", latin: "Asparagi Radix", info: "ユリ科クサスギカズラ Asparagus cochinchinensis の根。体を潤す作用（滋陰）が非常に強く、空咳、口の渇き、便秘などを改善する。" },
    { japanese: "冬瓜子", latin: "Benincasae Semen", info: "ウリ科トウガン Benincasa hispida の種子。利尿作用や、痰を排出しやすくする作用がある。肺の膿瘍や腸の炎症（虫垂炎など）にも用いられる。" },
    { japanese: "党参", latin: "Codonopsis Radix", info: "キキョウ科ヒカゲノツルニンジンの Codonopsis pilosula の根。人参に似た補気作用があり、安価なため人参の代用品として使われることがある。体力や消化機能を高める。" },
    { japanese: "杜仲", latin: "Eucommiae Cortex", info: "トチュウ科トチュウ Eucommia ulmoides の樹皮。肝臓や腎臓の働きを補い、足腰を丈夫にする（強筋骨）。血圧降下作用もあり、高血圧の治療にも用いられる。安胎作用もある。" },
    { japanese: "独活", latin: "Araliae Cordatae Rhizoma", info: "ウコギ科ウド Aralia cordata の根茎。関節の痛みや筋肉痛、特に下半身の風邪や湿気による痺れや痛みに用いられる。" },
    { japanese: "忍冬", latin: "Lonicerae Folium Cum Caulis", info: "スイカズラ科スイカズラ Lonicera japonica の茎葉。解熱、解毒作用があり、皮膚の化膿や初期の風邪、関節の熱や痛みに用いられる。花の部分は金銀花と呼ばれ薬効が強い。" },
    { japanese: "貝母", latin: "Fritillariae Bulbus", info: "ユリ科アミガサユリ Fritillaria verticillata などの鱗茎。咳を鎮め、痰を取り除く作用がある。特に、熱による乾いた咳や、粘り気の強い痰を伴う咳に効果的。" },
    { japanese: "麦芽", latin: "Hordei Fructus Germinatus", info: "イネ科オオムギ Hordeum vulgare の発芽した果実。消化を助ける作用があり、特にデンプン類の消化不良による食欲不振、腹部の張りに効果的。" },
    { japanese: "薄荷", latin: "Menthae Herba", info: "シソ科ハッカ Mentha arvensis var. piperascens の地上部。体の表面の熱をスーッと発散させる。風邪による頭痛やのどの痛み、目の充血、皮膚のかゆみなどに用いられる。" },
    { japanese: "防風", latin: "Saposhnikoviae Radix", info: "セリ科ボウフウ Saposhnikovia divaricata の根。風邪による痛みや関節痛、皮膚のかゆみに用いられる。「風薬の潤剤」と呼ばれ、効き目が穏やか。" },
    { japanese: "百合", latin: "Lilii Bulbus", info: "ユリ科ハカタユリ Lilium lancifolium などの鱗茎。精神を安定させる作用（安神）と、肺を潤して咳を止める作用がある。不眠、動悸、空咳などに用いられる。" },
    { japanese: "白芷", latin: "Angelicae Dahuricae Radix", info: "セリ科ヨロイグサ Angelica dahurica の根。頭痛、特に前頭部の痛みや鼻づまりに用いられる。皮膚の化膿を改善する作用もある。" },
    { japanese: "枇杷葉", latin: "Eriobotryae Folium", info: "バラ科ビワ Eriobotrya japonica の葉。肺の熱を冷まして咳を止め、胃の熱を冷まして吐き気を鎮める。喘息や胃の不快感に用いられる。" },
    { japanese: "檳榔子", latin: "Arecae Semen", info: "ヤシ科ビンロウ Areca catechu の種子。駆虫作用で知られるほか、消化管の運動を促進して気の滞りを改善する。腹部の張りや便秘にも用いられる。" },
    { japanese: "扁豆", latin: "Lablab Semen", info: "マメ科フジマメ Dolichos lablab の種子。消化機能を高め、夏バテによる下痢や食欲不振、吐き気などに用いられる。暑気あたりを解消する効果もある。" },
    { japanese: "防已", latin: "Sinomeni Caulis Et Rhizoma", info: "ツヅラフジ科オオツヅラフジ Sinomenium acutum の茎および根茎。利水作用と鎮痛作用があり、関節の腫れや痛み、特にリウマチなどに応用される。" },
    { japanese: "芒硝", latin: "Sal Mirabilis", info: "天然の含水硫酸ナトリウム。便を軟化させて排出する強い瀉下作用（潤下）があり、熱を冷ます作用も併せ持つ。熱がこもった重度の便秘に用いられる。" },
    { japanese: "樸樕", latin: "Quercus Cortex", info: "ブナ科クヌギ Quercus acutissima の樹皮。収れん作用があり、下痢止めに用いられる。" },
    { japanese: "牡蛎", latin: "Ostreae Testa", info: "イタボガキ科カキ Ostrea gigas などの貝殻。精神を安定させる作用（安神）と、汗や精液の漏れを防ぐ収れん作用がある。動悸、不眠、寝汗などに用いられる。" },
    { japanese: "海人草", latin: "Digenea", info: "フジマツモ科マクリ Digenea simplex の藻体。主成分のカイニン酸に回虫駆除作用がある。" },
    { japanese: "火麻仁・麻子仁", latin: "Cannabis Fructus", info: "アサ科アサ Cannabis sativa の果実。油脂を多く含み、腸を潤して便通を良くする（潤腸通便）。特に高齢者や産後など、体液が不足した便秘に用いられる。" },
    { japanese: "木通", latin: "Akebiae Caulis", info: "アケビ科アケビ Akebia quinata などの蔓性の茎。利尿作用（利水）があり、排尿障害やむくみ、関節の痛みなどに用いられる。" },
    { japanese: "木香", latin: "Saussureae Radix", info: "キク科サッスレア Saussurea lappa の根。気の巡りを良くし、腹部の痛みや張りを改善する。消化不良や下痢にも用いられる。" },
    { japanese: "益智", latin: "Alpiniae Fructus", info: "ショウガ科ヤクチ Alpinia oxyphylla の果実。体を温め、腎臓の機能を補強する。夜間頻尿、尿失禁、よだれなど、体の締まりが悪くなった症状に用いられる。" },
    { japanese: "益母草", latin: "Leonuri Herba", info: "シソ科メハジキ Leonurus japonicus の地上部。血行を促進し、血の滞り（瘀血）を取り除く。生理不順、生理痛、産後の腹痛など婦人科系疾患に多用される。" },
    { japanese: "熊胆", latin: "Fell Ursi", info: "クマ科ヒグマ Ursus arctos などの胆汁を乾燥させたもの。解熱、解毒作用があり、目の病気、痙攣、打撲傷などに用いられる。非常に高価。" },
    { japanese: "薏苡仁", latin: "Coicis Semen", info: "イネ科ハトムギ Coix lacryma-jobi var. ma-yuen の種皮を除いた種子。利水作用、抗炎症作用があり、いぼや皮膚の荒れ、むくみ、関節痛などに用いられる。" },
    { japanese: "竜眼肉", latin: "Longan Arillus", info: "ムクロジ科リュウガン Dimocarpus longan の仮種皮。精神安定作用と滋養作用があり、心と体の両方を補う。不眠、物忘れ、貧血、病後の衰弱に用いられる。" },
    { japanese: "竜骨", latin: "Fossilia Ossis Mastodi", info: "古代の大型哺乳動物の化石化した骨。精神を安定させる作用（安神）があり、動悸、不眠、不安感に用いられる。汗や精液の漏れを防ぐ収れん作用も持つ。" },
    { japanese: "竜胆", latin: "Gentianae Scabrae Radix", info: "リンドウ科トウリンドウ Gentiana scabra などの根および根茎。強い苦味で、肝臓や胆のうの熱や湿気を取り除く。目の充血、口の苦み、陰部のかゆみなどに用いられる。" },
    { japanese: "良姜", latin: "Alpiniae Officinari Rhizoma", info: "ショウガ科リョウキョウ Alpinia officinarum の根茎。胃を温め、冷えによる腹痛を和らげる作用が強い。香辛料のガランガル。" },
    { japanese: "連翹", latin: "Forsythiae Fructus", info: "モクセイ科レンギョウ Forsythia suspensa の果実。解熱、解毒、消炎作用があり、「瘡家の聖薬」として知られる。皮膚の化膿性疾患や、風邪による発熱、のどの痛みに用いられる。" },
    { japanese: "蓮肉", latin: "Nelumbinis Semen", info: "ハス科ハス Nelumbo nucifera の種子。滋養作用と精神安定作用があり、下痢や不正出血、遺精などを止める収れん作用も併せ持つ。" },
    { japanese: "営実", latin: "Rosae Fructus", info: "バラ科ノイバラ Rosa multiflora の偽果。利尿作用と瀉下作用があり、便秘やむくみに用いられる。" },
    { japanese: "キササゲ", latin: "Catalpae Fructus", info: "ノウゼンカズラ科キササゲ Catalpa ovata の果実。利尿作用があり、むくみ、特にネフローゼ症候群などに用いられてきた。" },
    { japanese: "ゲンノショウコ", latin: "Geranii Herba", info: "フウロソウ科フウロソウ Geranium thunbergii の地上部。タンニンを含み、収れん作用によって下痢を止める。代表的な民間薬で、整腸薬としても用いられる。" },
    { japanese: "十薬", latin: "Houttuyniae Herba", info: "ドクダミ科ドクダミ Houttuynia cordata の地上部。解毒作用、利尿作用があり、「十の薬効がある」ことから名付けられた。蓄膿症や皮膚の化膿、むくみなどに用いられる。" },
    { japanese: "当薬", latin: "Swertiae Herba", info: "リンドウ科センブリ Swertia japonica の花期の全草。非常に強い苦味で、消化不良や食欲不振を改善する。「当（まさ）に薬になる」ことから名付けられた。" },
    { japanese: "阿片", latin: "Opium", info: "ケシ科ケシ Papaver somniferum の未熟果実から得た乳液の乾燥物。モルヒネやコデインを含み、強力な鎮痛、鎮咳作用があるが、麻薬性で依存性が強い。" },
    { japanese: "アロエ", latin: "Aloe", info: "ユリ科アロエ Aloe ferox などの葉の液汁の乾燥物。アロインなどの成分が瀉下作用を示し、便秘薬として用いられる。" },
    { japanese: "ウワウルシ", latin: "Uvae Ursi Folium", info: "ツツジ科クマコケモモ Arctostaphylos uva-ursi の葉。主成分アルブチンが体内でヒドロキノンに変わり、尿路での殺菌作用を示す。膀胱炎などの尿路感染症に用いられる。" },
    { japanese: "ゲンチアナ", latin: "Gentianae Radix", info: "リンドウ科ゲンチアナ Gentiana lutea などの根および根茎。強い苦味で、唾液や胃液の分泌を促進し、健胃薬として用いられる。竜胆とは基原植物が異なる。" },
    { japanese: "サフラン", latin: "Crocus", info: "アヤメ科サフラン Crocus sativus のめしべ。血行促進作用、鎮静作用があり、婦人病やうつ症状に用いられる。非常に高価な香辛料としても知られる。" },
    { japanese: "セネガ", latin: "Senegae Radix", info: "ヒメハギ科セネガ Polygala senega の根。サポニンを含み、気道の粘液分泌を促進して痰を出しやすくする。去痰薬として用いられる。" },
    { japanese: "センナ", latin: "Sennae Folium", info: "マメ科 Cassia angustifolia などの小葉。主成分のセンノシドが大腸を刺激して排便を促す。便秘薬として広く用いられる。" },
    { japanese: "蕃椒", latin: "Capsici Fructus", info: "ナス科トウガラシ Capsicum annuum の果実。カプサイシンを含み、血行を促進し、体を温める。外用では局所の血行を良くして痛みを和らげる。" },
    { japanese: "橙皮", latin: "Aurantii Pericarpium", info: "ミカン科ダイダイ Citrus aurantium の成熟した果皮。気の巡りを良くし、健胃作用がある。陳皮と似るが、より穏やか。香料としても用いられる。" },
    { japanese: "吐根", latin: "Ipecacuanhae Radix", info: "" },
    { japanese: "ホミカ", latin: "Strychni Semen", info: "" },
    { japanese: "ロートコン", latin: "Scopoliae Rhizoma", info: "" },
    { japanese: "ベラドンナコン", latin: "Belladonnae Radix", info: "" },
];


const dom = {};
const NEXT_QUESTION_DELAY = 1500;

let gameState = {};

function init() {
  gameState = {
    mode: '',
    score: 0,
    questionNumber: 0,
    currentWords: [],
    currentQuestion: null,
    isAnswered: false,
  };
  showScreen('main-menu');
}

/**
 * 画面表示を切り替える関数
 * @param {string} screenId 表示する画面のID
 */
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(el => el.style.display = 'none');
    const domKey = screenId.replace(/-(\w)/g, (m, c) => c.toUpperCase());
    if (dom[domKey]) {
        dom[domKey].style.display = 'flex';
    }
}

function startGame(mode) {
  gameState.mode = mode;
  gameState.questionNumber = 0;
  gameState.score = 0;
  // クイズの問題数を50問に制限する場合
  gameState.currentWords = shuffleArray([...shoyakuList]).slice(0, 50);
  showScreen('game-view');
  loadNextQuestion();
}

function endGame() {
    const total = gameState.questionNumber;
    if (total > 0) {
        const accuracy = ((gameState.score / total) * 100).toFixed(0);
        dom.resultSummary.innerHTML = `
            問題数: <span>${total}</span> 問<br>
            正解数: <span>${gameState.score}</span> 問<br>
            正答率: <span>${accuracy}%</span>
        `;
    } else {
         dom.resultSummary.innerHTML = "クイズはプレイされませんでした。";
    }
    showScreen('result-view');
}

function loadNextQuestion() {
  dom.feedbackArea.textContent = '';
  dom.choicesArea.innerHTML = '';
  gameState.isAnswered = false;

  if (gameState.currentWords.length === 0) {
    // 全単語を一周したら終了
    endGame();
    return;
  }

  gameState.questionNumber++;
  gameState.currentQuestion = gameState.currentWords.pop();

  dom.questionCounter.textContent = `問題: ${gameState.questionNumber}`;
  dom.scoreCounter.textContent = `スコア: ${gameState.score}`;
  
  const isJpToLatin = gameState.mode === 'jp-to-latin';
  const questionText = isJpToLatin ? gameState.currentQuestion.japanese : gameState.currentQuestion.latin;
  dom.questionArea.textContent = questionText;

  const correctAnswer = isJpToLatin ? gameState.currentQuestion.latin : gameState.currentQuestion.japanese;
  let choices = new Set([correctAnswer]);
  
  const distractors = shoyakuList.filter(word => {
      const distractorText = isJpToLatin ? word.latin : word.japanese;
      return distractorText !== correctAnswer;
  });
  
  while (choices.size < 4 && distractors.length > 0) {
      const randomIndex = Math.floor(Math.random() * distractors.length);
      const distractorText = isJpToLatin ? distractors[randomIndex].latin : distractors[randomIndex].japanese;
      choices.add(distractorText);
      distractors.splice(randomIndex, 1);
  }

  const shuffledChoices = shuffleArray(Array.from(choices));

  shuffledChoices.forEach(choice => {
    const button = document.createElement('button');
    button.textContent = choice;
    button.onclick = () => checkAnswer(choice);
    dom.choicesArea.appendChild(button);
  });
}

function checkAnswer(selectedAnswer) {
  if (gameState.isAnswered) return;
  gameState.isAnswered = true;

  const isJpToLatin = gameState.mode === 'jp-to-latin';
  const correctAnswer = isJpToLatin ? gameState.currentQuestion.latin : gameState.currentQuestion.japanese;
  const isCorrect = selectedAnswer === correctAnswer;
  
  if (isCorrect) {
    gameState.score++;
    dom.feedbackArea.textContent = '✅ 正解！';
    dom.scoreCounter.textContent = `スコア: ${gameState.score}`;
  } else {
    dom.feedbackArea.textContent = `❌ 不正解... (正解は「${correctAnswer}」)`;
  }

  Array.from(dom.choicesArea.children).forEach(button => {
    button.disabled = true;
    if (button.textContent === correctAnswer) {
      button.classList.add('correct');
    } else if (button.textContent === selectedAnswer) {
      button.classList.add('incorrect');
    }
  });
  
  setTimeout(loadNextQuestion, NEXT_QUESTION_DELAY);
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/**
 * 生薬一覧をカード形式で生成する関数
 */
function createWordbookList() {
    const container = dom.wordList;
    if (!container) return;
    container.innerHTML = ''; // 既存のコンテンツをクリア

    // 日本語名のあいうえお順でソート
    const sortedList = [...shoyakuList].sort((a, b) => {
        return a.japanese.localeCompare(b.japanese, 'ja');
    });

    sortedList.forEach(word => {
        const card = document.createElement('div');
        card.className = 'word-card';
        card.innerHTML = `
            <p class="word-card-japanese">${word.japanese}</p>
            <p class="word-card-latin">${word.latin}</p>
        `;
        container.appendChild(card);
    });
}

/**
 * 生薬一覧の検索フィルタリング機能
 */
function filterWords() {
    const filterText = dom.wordbookSearch.value.toLowerCase();
    const wordCards = document.querySelectorAll('#word-list .word-card');

    wordCards.forEach(card => {
        const latinText = card.querySelector('.word-card-latin').textContent.toLowerCase();
        const japaneseText = card.querySelector('.word-card-japanese').textContent.toLowerCase();

        if (latinText.includes(filterText) || japaneseText.includes(filterText)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}


document.addEventListener('DOMContentLoaded', () => {
  // DOM要素をキャッシュ
  const ids = [
    'main-menu', 'game-view', 'result-view', 'wordbook-view',
    'question-counter', 'score-counter', 'question-area', 'choices-area', 
    'feedback-area', 'result-summary', 'word-list', 'wordbook-search'
  ];
  ids.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
          dom[id.replace(/-(\w)/g, (m, c) => c.toUpperCase())] = element;
      }
  });
  
  // イベントリスナーを設定
  dom.mainMenu.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    
    const mode = e.target.dataset.mode;
    if (mode) {
      startGame(mode);
    } else if (e.target.id === 'view-wordbook-btn') {
      createWordbookList();
      showScreen('wordbook-view');
    }
  });
  
  // 戻るボタンなどの汎用的なイベントリスナー
  document.querySelectorAll('.home-btn').forEach(btn => btn.addEventListener('click', init));
  document.getElementById('retry-btn').addEventListener('click', () => startGame(gameState.mode));
  
  // 単語帳の検索イベント
  if (dom.wordbookSearch) {
      dom.wordbookSearch.addEventListener('keyup', filterWords);
  }
  
  // 初期化
  init();
});