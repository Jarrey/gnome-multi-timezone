// 可选时区城市列表（参考 GlobalTimeZone/timezones.js 整理）。
// 每条记录：
//   zone          IANA 时区 ID（用于计算时间与夏令时）
//   en / zh       英文 / 中文城市名
//   offset        下拉列表中显示的参考 UTC 偏移
//   weatherCityId OpenWeatherMap 城市 ID；null 表示该地暂无可用城市 ID
export const CITIES = [
    {zone: 'Pacific/Midway', en: 'Midway', zh: '中途岛', offset: 'UTC-11:00', weatherCityId: null},

    {zone: 'Pacific/Honolulu', en: 'Honolulu', zh: '夏威夷-檀香山', offset: 'UTC-10:00', weatherCityId: 5856195},

    {zone: 'America/Anchorage', en: 'Anchorage', zh: '安克雷奇', offset: 'UTC-09:00', weatherCityId: 5879400},

    {zone: 'America/Los_Angeles', en: 'Los Angeles', zh: '洛杉矶', offset: 'UTC-08:00', weatherCityId: 5368361},
    {zone: 'America/Los_Angeles', en: 'San Francisco', zh: '旧金山', offset: 'UTC-08:00', weatherCityId: 5391959},
    {zone: 'America/Los_Angeles', en: 'San Diego', zh: '圣地亚哥', offset: 'UTC-08:00', weatherCityId: 5391811},
    {zone: 'America/Los_Angeles', en: 'Seattle', zh: '西雅图', offset: 'UTC-08:00', weatherCityId: 5809844},
    {zone: 'America/Los_Angeles', en: 'Portland', zh: '波特兰', offset: 'UTC-08:00', weatherCityId: 5746545},
    {zone: 'America/Los_Angeles', en: 'Las Vegas', zh: '拉斯维加斯', offset: 'UTC-08:00', weatherCityId: 5506956},
    {zone: 'America/Los_Angeles', en: 'San Jose', zh: '圣何塞', offset: 'UTC-08:00', weatherCityId: 5392171},
    {zone: 'America/Los_Angeles', en: 'Sacramento', zh: '萨克拉门托', offset: 'UTC-08:00', weatherCityId: 5389489},
    {zone: 'America/Los_Angeles', en: 'Oakland', zh: '奥克兰', offset: 'UTC-08:00', weatherCityId: 5378538},
    {zone: 'America/Los_Angeles', en: 'Anaheim', zh: '阿纳海姆', offset: 'UTC-08:00', weatherCityId: 5323810},
    {zone: 'America/Los_Angeles', en: 'Irvine', zh: '欧文', offset: 'UTC-08:00', weatherCityId: 5359777},
    {zone: 'America/Los_Angeles', en: 'Long Beach', zh: '长滩', offset: 'UTC-08:00', weatherCityId: 5367929},
    {zone: 'America/Los_Angeles', en: 'Santa Ana', zh: '圣安娜', offset: 'UTC-08:00', weatherCityId: 5392900},

    {zone: 'America/Vancouver', en: 'Vancouver', zh: '温哥华', offset: 'UTC-08:00', weatherCityId: 6173331},

    {zone: 'America/Denver', en: 'Denver', zh: '丹佛', offset: 'UTC-07:00', weatherCityId: 5419384},
    {zone: 'America/Denver', en: 'Salt Lake City', zh: '盐湖城', offset: 'UTC-07:00', weatherCityId: 5780993},
    {zone: 'America/Denver', en: 'Albuquerque', zh: '阿尔伯克基', offset: 'UTC-07:00', weatherCityId: 5454711},

    {zone: 'America/Boise', en: 'Boise', zh: '博伊西', offset: 'UTC-07:00', weatherCityId: 5586437},

    {zone: 'America/Denver', en: 'Colorado Springs', zh: '科罗拉多斯普林斯', offset: 'UTC-07:00', weatherCityId: 5417598},
    {zone: 'America/Denver', en: 'Fort Collins', zh: '柯林斯堡', offset: 'UTC-07:00', weatherCityId: 5577147},
    {zone: 'America/Denver', en: 'Cheyenne', zh: '夏延', offset: 'UTC-07:00', weatherCityId: 5821086},
    {zone: 'America/Denver', en: 'Grand Junction', zh: '大章克申', offset: 'UTC-07:00', weatherCityId: 5423573},

    {zone: 'America/Phoenix', en: 'Phoenix', zh: '菲尼克斯', offset: 'UTC-07:00', weatherCityId: 5308655},
    {zone: 'America/Phoenix', en: 'Tucson', zh: '图森', offset: 'UTC-07:00', weatherCityId: 5318313},

    {zone: 'America/Chicago', en: 'Chicago', zh: '芝加哥', offset: 'UTC-06:00', weatherCityId: 4887398},
    {zone: 'America/Chicago', en: 'Houston', zh: '休斯顿', offset: 'UTC-06:00', weatherCityId: 4699066},
    {zone: 'America/Chicago', en: 'Dallas', zh: '达拉斯', offset: 'UTC-06:00', weatherCityId: 4684888},
    {zone: 'America/Chicago', en: 'Minneapolis', zh: '明尼阿波利斯', offset: 'UTC-06:00', weatherCityId: 5037649},
    {zone: 'America/Chicago', en: 'Kansas City', zh: '堪萨斯城', offset: 'UTC-06:00', weatherCityId: 4393217},
    {zone: 'America/Chicago', en: 'New Orleans', zh: '新奥尔良', offset: 'UTC-06:00', weatherCityId: 4335045},
    {zone: 'America/Chicago', en: 'Nashville', zh: '纳什维尔', offset: 'UTC-06:00', weatherCityId: 4644585},
    {zone: 'America/Chicago', en: 'St. Louis', zh: '圣路易斯', offset: 'UTC-06:00', weatherCityId: 4407066},
    {zone: 'America/Chicago', en: 'Milwaukee', zh: '密尔沃基', offset: 'UTC-06:00', weatherCityId: 5263045},
    {zone: 'America/Chicago', en: 'St. Paul', zh: '圣保罗', offset: 'UTC-06:00', weatherCityId: 5045360},
    {zone: 'America/Chicago', en: 'Omaha', zh: '奥马哈', offset: 'UTC-06:00', weatherCityId: 5074472},
    {zone: 'America/Chicago', en: 'Wichita', zh: '威奇托', offset: 'UTC-06:00', weatherCityId: 4281730},
    {zone: 'America/Chicago', en: 'Tulsa', zh: '塔尔萨', offset: 'UTC-06:00', weatherCityId: 4553433},
    {zone: 'America/Chicago', en: 'Oklahoma City', zh: '俄克拉荷马城', offset: 'UTC-06:00', weatherCityId: 4544349},
    {zone: 'America/Chicago', en: 'Des Moines', zh: '得梅因', offset: 'UTC-06:00', weatherCityId: 4853828},
    {zone: 'America/Chicago', en: 'Memphis', zh: '孟菲斯', offset: 'UTC-06:00', weatherCityId: 4641239},

    {zone: 'America/Mexico_City', en: 'Mexico City', zh: '墨西哥城', offset: 'UTC-06:00', weatherCityId: 3530597},

    {zone: 'America/Toronto', en: 'Toronto', zh: '多伦多', offset: 'UTC-05:00', weatherCityId: 6167863},

    {zone: 'America/New_York', en: 'New York', zh: '纽约', offset: 'UTC-05:00', weatherCityId: 5128581},
    {zone: 'America/New_York', en: 'Boston', zh: '波士顿', offset: 'UTC-05:00', weatherCityId: 4930956},
    {zone: 'America/New_York', en: 'Philadelphia', zh: '费城', offset: 'UTC-05:00', weatherCityId: 4560349},
    {zone: 'America/New_York', en: 'Washington', zh: '华盛顿', offset: 'UTC-05:00', weatherCityId: 4140963},
    {zone: 'America/New_York', en: 'Atlanta', zh: '亚特兰大', offset: 'UTC-05:00', weatherCityId: 4180439},
    {zone: 'America/New_York', en: 'Miami', zh: '迈阿密', offset: 'UTC-05:00', weatherCityId: 4164138},
    {zone: 'America/New_York', en: 'Charlotte', zh: '夏洛特', offset: 'UTC-05:00', weatherCityId: 4460243},
    {zone: 'America/New_York', en: 'Baltimore', zh: '巴尔的摩', offset: 'UTC-05:00', weatherCityId: 4347778},
    {zone: 'America/New_York', en: 'Columbus', zh: '哥伦布', offset: 'UTC-05:00', weatherCityId: 4509177},
    {zone: 'America/New_York', en: 'Cincinnati', zh: '辛辛那提', offset: 'UTC-05:00', weatherCityId: 4508722},
    {zone: 'America/New_York', en: 'Pittsburgh', zh: '匹兹堡', offset: 'UTC-05:00', weatherCityId: 5206379},
    {zone: 'America/New_York', en: 'Buffalo', zh: '布法罗', offset: 'UTC-05:00', weatherCityId: 5110629},
    {zone: 'America/New_York', en: 'Rochester', zh: '罗切斯特', offset: 'UTC-05:00', weatherCityId: 5134086},
    {zone: 'America/New_York', en: 'Albany', zh: '奥尔巴尼', offset: 'UTC-05:00', weatherCityId: 5106834},
    {zone: 'America/New_York', en: 'Providence', zh: '普罗维登斯', offset: 'UTC-05:00', weatherCityId: 5224151},
    {zone: 'America/New_York', en: 'Hartford', zh: '哈特福德', offset: 'UTC-05:00', weatherCityId: 4835797},
    {zone: 'America/New_York', en: 'Tampa', zh: '坦帕', offset: 'UTC-05:00', weatherCityId: 4174757},
    {zone: 'America/New_York', en: 'Orlando', zh: '奥兰多', offset: 'UTC-05:00', weatherCityId: 4167147},
    {zone: 'America/New_York', en: 'Jacksonville', zh: '杰克逊维尔', offset: 'UTC-05:00', weatherCityId: 4160021},
    {zone: 'America/New_York', en: 'Richmond', zh: '里士满', offset: 'UTC-05:00', weatherCityId: 4781708},
    {zone: 'America/New_York', en: 'Norfolk', zh: '诺福克', offset: 'UTC-05:00', weatherCityId: 4776222},
    {zone: 'America/New_York', en: 'Charleston', zh: '查尔斯顿', offset: 'UTC-05:00', weatherCityId: 4574324},
    {zone: 'America/New_York', en: 'Savannah', zh: '萨凡纳', offset: 'UTC-05:00', weatherCityId: 4221552},

    {zone: 'America/Bogota', en: 'Bogotá', zh: '波哥大', offset: 'UTC-05:00', weatherCityId: 3688689},

    {zone: 'America/Lima', en: 'Lima', zh: '利马', offset: 'UTC-05:00', weatherCityId: 3936456},

    {zone: 'America/Guayaquil', en: 'Quito', zh: '基多', offset: 'UTC-05:00', weatherCityId: 3652462},

    {zone: 'America/Detroit', en: 'Detroit', zh: '底特律', offset: 'UTC-05:00', weatherCityId: 4990729},

    {zone: 'America/Indiana/Indianapolis', en: 'Indianapolis', zh: '印第安纳波利斯', offset: 'UTC-05:00', weatherCityId: 4259418},

    {zone: 'America/Halifax', en: 'Halifax', zh: '哈利法克斯', offset: 'UTC-04:00', weatherCityId: 6324729},

    {zone: 'America/Caracas', en: 'Caracas', zh: '加拉加斯', offset: 'UTC-04:30', weatherCityId: 3646738},

    {zone: 'America/Santiago', en: 'Santiago', zh: '圣地亚哥', offset: 'UTC-04:00', weatherCityId: 3871336},

    {zone: 'America/La_Paz', en: 'La Paz', zh: '拉巴斯', offset: 'UTC-04:00', weatherCityId: 3911925},

    {zone: 'America/Asuncion', en: 'Asunción', zh: '亚松森', offset: 'UTC-04:00', weatherCityId: 3439389},

    {zone: 'America/Sao_Paulo', en: 'São Paulo', zh: '圣保罗', offset: 'UTC-03:00', weatherCityId: 3448439},
    {zone: 'America/Sao_Paulo', en: 'Rio de Janeiro', zh: '里约热内卢', offset: 'UTC-03:00', weatherCityId: 3451190},
    {zone: 'America/Sao_Paulo', en: 'Brasília', zh: '巴西利亚', offset: 'UTC-03:00', weatherCityId: 3469058},
    {zone: 'America/Sao_Paulo', en: 'Salvador', zh: '萨尔瓦多', offset: 'UTC-03:00', weatherCityId: 6321026},

    {zone: 'America/Argentina/Buenos_Aires', en: 'Córdoba', zh: '科尔多瓦', offset: 'UTC-03:00', weatherCityId: 3860259},
    {zone: 'America/Argentina/Buenos_Aires', en: 'Buenos Aires', zh: '布宜诺斯艾利斯', offset: 'UTC-03:00', weatherCityId: 3435910},

    {zone: 'America/Montevideo', en: 'Montevideo', zh: '蒙得维的亚', offset: 'UTC-03:00', weatherCityId: 3441572},

    {zone: 'Europe/London', en: 'London', zh: '伦敦', offset: 'UTC+00:00', weatherCityId: 2643743},
    {zone: 'Europe/London', en: 'Manchester', zh: '曼彻斯特', offset: 'UTC+00:00', weatherCityId: 2643123},
    {zone: 'Europe/London', en: 'Edinburgh', zh: '爱丁堡', offset: 'UTC+00:00', weatherCityId: 2650225},

    {zone: 'Europe/Dublin', en: 'Dublin', zh: '都柏林', offset: 'UTC+00:00', weatherCityId: 2964574},
    {zone: 'Europe/Dublin', en: 'Cork', zh: '科克', offset: 'UTC+00:00', weatherCityId: 2965140},

    {zone: 'Europe/Lisbon', en: 'Lisbon', zh: '里斯本', offset: 'UTC+00:00', weatherCityId: 6458923},
    {zone: 'Europe/Lisbon', en: 'Porto', zh: '波尔图', offset: 'UTC+00:00', weatherCityId: 2735943},

    {zone: 'Europe/Paris', en: 'Paris', zh: '巴黎', offset: 'UTC+01:00', weatherCityId: 2988507},
    {zone: 'Europe/Paris', en: 'Marseille', zh: '马赛', offset: 'UTC+01:00', weatherCityId: 2995469},
    {zone: 'Europe/Paris', en: 'Lyon', zh: '里昂', offset: 'UTC+01:00', weatherCityId: 2996944},
    {zone: 'Europe/Paris', en: 'Nice', zh: '尼斯', offset: 'UTC+01:00', weatherCityId: 2990440},
    {zone: 'Europe/Paris', en: 'Toulouse', zh: '图卢兹', offset: 'UTC+01:00', weatherCityId: 2972315},
    {zone: 'Europe/Paris', en: 'Lille', zh: '里尔', offset: 'UTC+01:00', weatherCityId: 2998324},
    {zone: 'Europe/Paris', en: 'Strasbourg', zh: '斯特拉斯堡', offset: 'UTC+01:00', weatherCityId: 2973783},
    {zone: 'Europe/Paris', en: 'Nantes', zh: '南特', offset: 'UTC+01:00', weatherCityId: 2990969},
    {zone: 'Europe/Paris', en: 'Bordeaux', zh: '波尔多', offset: 'UTC+01:00', weatherCityId: 3031582},
    {zone: 'Europe/Paris', en: 'Montpellier', zh: '蒙彼利埃', offset: 'UTC+01:00', weatherCityId: 2992166},

    {zone: 'Europe/Berlin', en: 'Berlin', zh: '柏林', offset: 'UTC+01:00', weatherCityId: 2950159},
    {zone: 'Europe/Berlin', en: 'Hamburg', zh: '汉堡', offset: 'UTC+01:00', weatherCityId: 2911298},
    {zone: 'Europe/Berlin', en: 'Munich', zh: '慕尼黑', offset: 'UTC+01:00', weatherCityId: 2867714},
    {zone: 'Europe/Berlin', en: 'Düsseldorf', zh: '杜塞尔多夫', offset: 'UTC+01:00', weatherCityId: 2934246},
    {zone: 'Europe/Berlin', en: 'Frankfurt', zh: '法兰克福', offset: 'UTC+01:00', weatherCityId: 2925533},
    {zone: 'Europe/Berlin', en: 'Cologne', zh: '科隆', offset: 'UTC+01:00', weatherCityId: 2886242},
    {zone: 'Europe/Berlin', en: 'Stuttgart', zh: '斯图加特', offset: 'UTC+01:00', weatherCityId: 2825297},
    {zone: 'Europe/Berlin', en: 'Leipzig', zh: '莱比锡', offset: 'UTC+01:00', weatherCityId: 2879139},
    {zone: 'Europe/Berlin', en: 'Dresden', zh: '德累斯顿', offset: 'UTC+01:00', weatherCityId: 2935022},
    {zone: 'Europe/Berlin', en: 'Hannover', zh: '汉诺威', offset: 'UTC+01:00', weatherCityId: 2910831},
    {zone: 'Europe/Berlin', en: 'Bremen', zh: '不来梅', offset: 'UTC+01:00', weatherCityId: 2944388},

    {zone: 'Europe/Amsterdam', en: 'Amsterdam', zh: '阿姆斯特丹', offset: 'UTC+01:00', weatherCityId: 2759794},
    {zone: 'Europe/Amsterdam', en: 'Rotterdam', zh: '鹿特丹', offset: 'UTC+01:00', weatherCityId: 2747891},
    {zone: 'Europe/Amsterdam', en: 'The Hague', zh: '海牙', offset: 'UTC+01:00', weatherCityId: 2747373},
    {zone: 'Europe/Amsterdam', en: 'Utrecht', zh: '乌得勒支', offset: 'UTC+01:00', weatherCityId: 2745912},

    {zone: 'Europe/Zurich', en: 'Zurich', zh: '苏黎世', offset: 'UTC+01:00', weatherCityId: 2657896},
    {zone: 'Europe/Zurich', en: 'Geneva', zh: '日内瓦', offset: 'UTC+01:00', weatherCityId: 2660646},
    {zone: 'Europe/Zurich', en: 'Basel', zh: '巴塞尔', offset: 'UTC+01:00', weatherCityId: 2661604},
    {zone: 'Europe/Zurich', en: 'Bern', zh: '伯尔尼', offset: 'UTC+01:00', weatherCityId: 2661552},
    {zone: 'Europe/Zurich', en: 'Lausanne', zh: '洛桑', offset: 'UTC+01:00', weatherCityId: 2659994},
    {zone: 'Europe/Zurich', en: 'Lucerne', zh: '卢塞恩', offset: 'UTC+01:00', weatherCityId: 2659811},

    {zone: 'Europe/Madrid', en: 'Madrid', zh: '马德里', offset: 'UTC+01:00', weatherCityId: 3117735},
    {zone: 'Europe/Madrid', en: 'Barcelona', zh: '巴塞罗那', offset: 'UTC+01:00', weatherCityId: 3128760},
    {zone: 'Europe/Madrid', en: 'Valencia', zh: '瓦伦西亚', offset: 'UTC+01:00', weatherCityId: 2509954},

    {zone: 'Europe/Rome', en: 'Rome', zh: '罗马', offset: 'UTC+01:00', weatherCityId: 3169070},
    {zone: 'Europe/Rome', en: 'Milan', zh: '米兰', offset: 'UTC+01:00', weatherCityId: 3173435},
    {zone: 'Europe/Rome', en: 'Venice', zh: '威尼斯', offset: 'UTC+01:00', weatherCityId: 6542284},
    {zone: 'Europe/Rome', en: 'Naples', zh: '那不勒斯', offset: 'UTC+01:00', weatherCityId: 3172394},
    {zone: 'Europe/Rome', en: 'Florence', zh: '佛罗伦萨', offset: 'UTC+01:00', weatherCityId: 6542285},
    {zone: 'Europe/Rome', en: 'Turin', zh: '都灵', offset: 'UTC+01:00', weatherCityId: 3165524},
    {zone: 'Europe/Rome', en: 'Palermo', zh: '巴勒莫', offset: 'UTC+01:00', weatherCityId: 6542127},
    {zone: 'Europe/Rome', en: 'Genoa', zh: '热那亚', offset: 'UTC+01:00', weatherCityId: 3176219},
    {zone: 'Europe/Rome', en: 'Bologna', zh: '博洛尼亚', offset: 'UTC+01:00', weatherCityId: 3181928},
    {zone: 'Europe/Rome', en: 'Bari', zh: '巴里', offset: 'UTC+01:00', weatherCityId: 6542001},

    {zone: 'Europe/Stockholm', en: 'Stockholm', zh: '斯德哥尔摩', offset: 'UTC+01:00', weatherCityId: 2673730},

    {zone: 'Europe/Oslo', en: 'Oslo', zh: '奥斯陆', offset: 'UTC+01:00', weatherCityId: 3143244},

    {zone: 'Europe/Copenhagen', en: 'Copenhagen', zh: '哥本哈根', offset: 'UTC+01:00', weatherCityId: 2618425},

    {zone: 'Europe/Prague', en: 'Prague', zh: '布拉格', offset: 'UTC+01:00', weatherCityId: 3067696},
    {zone: 'Europe/Prague', en: 'Brno', zh: '布尔诺', offset: 'UTC+01:00', weatherCityId: 3078610},
    {zone: 'Europe/Prague', en: 'Ostrava', zh: '奥斯特拉发', offset: 'UTC+01:00', weatherCityId: 3068799},

    {zone: 'Europe/Brussels', en: 'Brussels', zh: '布鲁塞尔', offset: 'UTC+01:00', weatherCityId: 2800866},
    {zone: 'Europe/Brussels', en: 'Antwerp', zh: '安特卫普', offset: 'UTC+01:00', weatherCityId: 2803138},
    {zone: 'Europe/Brussels', en: 'Ghent', zh: '根特', offset: 'UTC+01:00', weatherCityId: 2797656},
    {zone: 'Europe/Brussels', en: 'Bruges', zh: '布鲁日', offset: 'UTC+01:00', weatherCityId: 2800931},

    {zone: 'Europe/Vienna', en: 'Vienna', zh: '维也纳', offset: 'UTC+01:00', weatherCityId: 2761369},
    {zone: 'Europe/Vienna', en: 'Graz', zh: '格拉茨', offset: 'UTC+01:00', weatherCityId: 2778067},
    {zone: 'Europe/Vienna', en: 'Innsbruck', zh: '因斯布鲁克', offset: 'UTC+01:00', weatherCityId: 2775220},
    {zone: 'Europe/Vienna', en: 'Salzburg', zh: '萨尔茨堡', offset: 'UTC+01:00', weatherCityId: 2766824},
    {zone: 'Europe/Vienna', en: 'Linz', zh: '林茨', offset: 'UTC+01:00', weatherCityId: 2772400},

    {zone: 'Europe/Budapest', en: 'Budapest', zh: '布达佩斯', offset: 'UTC+01:00', weatherCityId: 3054643},

    {zone: 'Europe/Warsaw', en: 'Warsaw', zh: '华沙', offset: 'UTC+01:00', weatherCityId: 756135},
    {zone: 'Europe/Warsaw', en: 'Krakow', zh: '克拉科夫', offset: 'UTC+01:00', weatherCityId: 3094802},
    {zone: 'Europe/Warsaw', en: 'Gdansk', zh: '格但斯克', offset: 'UTC+01:00', weatherCityId: 3099434},
    {zone: 'Europe/Warsaw', en: 'Wroclaw', zh: '弗罗茨瓦夫', offset: 'UTC+01:00', weatherCityId: 3081368},
    {zone: 'Europe/Warsaw', en: 'Poznan', zh: '波兹南', offset: 'UTC+01:00', weatherCityId: 3088171},
    {zone: 'Europe/Warsaw', en: 'Lublin', zh: '卢布林', offset: 'UTC+01:00', weatherCityId: 765876},

    {zone: 'Europe/Zagreb', en: 'Zagreb', zh: '萨格勒布', offset: 'UTC+01:00', weatherCityId: 3186886},

    {zone: 'Europe/Belgrade', en: 'Belgrade', zh: '贝尔格莱德', offset: 'UTC+01:00', weatherCityId: 792680},

    {zone: 'Europe/Bratislava', en: 'Bratislava', zh: '布拉迪斯拉发', offset: 'UTC+01:00', weatherCityId: 3060972},

    {zone: 'Europe/Ljubljana', en: 'Ljubljana', zh: '卢布尔雅那', offset: 'UTC+01:00', weatherCityId: 3196359},

    {zone: 'Europe/Athens', en: 'Athens', zh: '雅典', offset: 'UTC+02:00', weatherCityId: 8133876},
    {zone: 'Europe/Athens', en: 'Thessaloniki', zh: '塞萨洛尼基', offset: 'UTC+02:00', weatherCityId: 734077},
    {zone: 'Europe/Athens', en: 'Patras', zh: '帕特雷', offset: 'UTC+02:00', weatherCityId: 255683},

    {zone: 'Europe/Helsinki', en: 'Helsinki', zh: '赫尔辛基', offset: 'UTC+02:00', weatherCityId: 658225},
    {zone: 'Europe/Helsinki', en: 'Tampere', zh: '坦佩雷', offset: 'UTC+02:00', weatherCityId: 634963},
    {zone: 'Europe/Helsinki', en: 'Oulu', zh: '乌卢', offset: 'UTC+02:00', weatherCityId: 643492},

    {zone: 'Europe/Bucharest', en: 'Bucharest', zh: '布加勒斯特', offset: 'UTC+02:00', weatherCityId: 683506},

    {zone: 'Europe/Sofia', en: 'Sofia', zh: '索非亚', offset: 'UTC+02:00', weatherCityId: 727011},

    {zone: 'Europe/Riga', en: 'Riga', zh: '里加', offset: 'UTC+02:00', weatherCityId: 456172},

    {zone: 'Europe/Tallinn', en: 'Tallinn', zh: '塔林', offset: 'UTC+02:00', weatherCityId: 588409},
    {zone: 'Europe/Tallinn', en: 'Tartu', zh: '塔尔图', offset: 'UTC+02:00', weatherCityId: 588335},

    {zone: 'Europe/Vilnius', en: 'Vilnius', zh: '维尔纽斯', offset: 'UTC+02:00', weatherCityId: 593116},
    {zone: 'Europe/Vilnius', en: 'Kaunas', zh: '考纳斯', offset: 'UTC+02:00', weatherCityId: 598316},

    {zone: 'Europe/Kyiv', en: 'Kyiv', zh: '基辅', offset: 'UTC+02:00', weatherCityId: 703448},
    {zone: 'Europe/Kyiv', en: 'Odesa', zh: '敖德萨', offset: 'UTC+02:00', weatherCityId: 698740},
    {zone: 'Europe/Kyiv', en: 'Lviv', zh: '利沃夫', offset: 'UTC+02:00', weatherCityId: 702550},
    {zone: 'Europe/Kyiv', en: 'Kharkiv', zh: '哈尔科夫', offset: 'UTC+02:00', weatherCityId: 706483},
    {zone: 'Europe/Kyiv', en: 'Dnipro', zh: '迪尼普罗', offset: 'UTC+02:00', weatherCityId: 709930},

    {zone: 'Europe/Istanbul', en: 'Istanbul', zh: '伊斯坦布尔', offset: 'UTC+03:00', weatherCityId: 745044},
    {zone: 'Europe/Istanbul', en: 'Ankara', zh: '安卡拉', offset: 'UTC+03:00', weatherCityId: 323786},
    {zone: 'Europe/Istanbul', en: 'Izmir', zh: '伊兹密尔', offset: 'UTC+03:00', weatherCityId: 311046},
    {zone: 'Europe/Istanbul', en: 'Antalya', zh: '安塔利亚', offset: 'UTC+03:00', weatherCityId: 323777},
    {zone: 'Europe/Istanbul', en: 'Bursa', zh: '布尔萨', offset: 'UTC+03:00', weatherCityId: 750269},
    {zone: 'Europe/Istanbul', en: 'Adana', zh: '阿达纳', offset: 'UTC+03:00', weatherCityId: 325363},

    {zone: 'Europe/Moscow', en: 'Moscow', zh: '莫斯科', offset: 'UTC+03:00', weatherCityId: 524901},
    {zone: 'Europe/Moscow', en: 'Saint Petersburg', zh: '圣彼得堡', offset: 'UTC+03:00', weatherCityId: 536203},
    {zone: 'Europe/Moscow', en: 'Kazan', zh: '喀山', offset: 'UTC+03:00', weatherCityId: 551487},
    {zone: 'Europe/Moscow', en: 'Nizhny Novgorod', zh: '下诺夫哥罗德', offset: 'UTC+03:00', weatherCityId: 520555},

    {zone: 'Europe/Minsk', en: 'Minsk', zh: '明斯克', offset: 'UTC+03:00', weatherCityId: 625143},

    {zone: 'Africa/Dakar', en: 'Dakar', zh: '达喀尔', offset: 'UTC+00:00', weatherCityId: 2253354},

    {zone: 'Africa/Accra', en: 'Accra', zh: '阿克拉', offset: 'UTC+00:00', weatherCityId: 2306104},

    {zone: 'Africa/Lagos', en: 'Lagos', zh: '拉各斯', offset: 'UTC+01:00', weatherCityId: 2332459},

    {zone: 'Africa/Algiers', en: 'Algiers', zh: '阿尔及尔', offset: 'UTC+01:00', weatherCityId: 2507480},

    {zone: 'Africa/Tunis', en: 'Tunis', zh: '突尼斯', offset: 'UTC+01:00', weatherCityId: 2464470},

    {zone: 'Africa/Kinshasa', en: 'Kinshasa', zh: '金沙萨', offset: 'UTC+01:00', weatherCityId: 2314302},

    {zone: 'Africa/Cairo', en: 'Cairo', zh: '开罗', offset: 'UTC+02:00', weatherCityId: 360630},

    {zone: 'Africa/Khartoum', en: 'Khartoum', zh: '喀土穆', offset: 'UTC+02:00', weatherCityId: 379252},

    {zone: 'Africa/Johannesburg', en: 'Johannesburg', zh: '约翰内斯堡', offset: 'UTC+02:00', weatherCityId: 993800},
    {zone: 'Africa/Johannesburg', en: 'Cape Town', zh: '开普敦', offset: 'UTC+02:00', weatherCityId: 3369157},

    {zone: 'Africa/Addis_Ababa', en: 'Addis Ababa', zh: '亚的斯亚贝巴', offset: 'UTC+03:00', weatherCityId: 344979},

    {zone: 'Africa/Nairobi', en: 'Nairobi', zh: '内罗毕', offset: 'UTC+03:00', weatherCityId: 184745},

    {zone: 'Asia/Jerusalem', en: 'Jerusalem', zh: '耶路撒冷', offset: 'UTC+02:00', weatherCityId: 281184},
    {zone: 'Asia/Jerusalem', en: 'Tel Aviv', zh: '特拉维夫', offset: 'UTC+02:00', weatherCityId: 293397},

    {zone: 'Asia/Riyadh', en: 'Riyadh', zh: '利雅得', offset: 'UTC+03:00', weatherCityId: 108410},
    {zone: 'Asia/Riyadh', en: 'Doha', zh: '多哈', offset: 'UTC+03:00', weatherCityId: 290030},
    {zone: 'Asia/Riyadh', en: 'Kuwait City', zh: '科威特城', offset: 'UTC+03:00', weatherCityId: 285787},
    {zone: 'Asia/Riyadh', en: 'Baghdad', zh: '巴格达', offset: 'UTC+03:00', weatherCityId: 98182},

    {zone: 'Asia/Tehran', en: 'Tehran', zh: '德黑兰', offset: 'UTC+03:30', weatherCityId: 112931},

    {zone: 'Europe/Samara', en: 'Samara', zh: '萨马拉', offset: 'UTC+04:00', weatherCityId: 499099},

    {zone: 'Asia/Dubai', en: 'Dubai', zh: '迪拜', offset: 'UTC+04:00', weatherCityId: 292224},

    {zone: 'Asia/Muscat', en: 'Muscat', zh: '马斯喀特', offset: 'UTC+04:00', weatherCityId: 287286},

    {zone: 'Asia/Baku', en: 'Baku', zh: '巴库', offset: 'UTC+04:00', weatherCityId: 587084},

    {zone: 'Asia/Karachi', en: 'Karachi', zh: '卡拉奇', offset: 'UTC+05:00', weatherCityId: 1174872},
    {zone: 'Asia/Karachi', en: 'Lahore', zh: '拉合尔', offset: 'UTC+05:00', weatherCityId: 1172451},

    {zone: 'Asia/Tashkent', en: 'Tashkent', zh: '塔什干', offset: 'UTC+05:00', weatherCityId: 1512569},

    {zone: 'Asia/Yekaterinburg', en: 'Yekaterinburg', zh: '叶卡捷琳堡', offset: 'UTC+05:00', weatherCityId: 1486209},

    {zone: 'Asia/Kolkata', en: 'New Delhi', zh: '新德里', offset: 'UTC+05:30', weatherCityId: 1273294},
    {zone: 'Asia/Kolkata', en: 'Mumbai', zh: '孟买', offset: 'UTC+05:30', weatherCityId: 1275339},
    {zone: 'Asia/Kolkata', en: 'Bangalore', zh: '班加罗尔', offset: 'UTC+05:30', weatherCityId: 1277333},
    {zone: 'Asia/Kolkata', en: 'Chennai', zh: '清奈', offset: 'UTC+05:30', weatherCityId: 1264527},
    {zone: 'Asia/Kolkata', en: 'Hyderabad', zh: '海得拉巴', offset: 'UTC+05:30', weatherCityId: 1269843},
    {zone: 'Asia/Kolkata', en: 'Ahmedabad', zh: '艾哈迈达巴德', offset: 'UTC+05:30', weatherCityId: 1279233},
    {zone: 'Asia/Kolkata', en: 'Pune', zh: '浦那', offset: 'UTC+05:30', weatherCityId: 1259229},

    {zone: 'Asia/Colombo', en: 'Colombo', zh: '科伦坡', offset: 'UTC+05:30', weatherCityId: 1248991},

    {zone: 'Asia/Kathmandu', en: 'Kathmandu', zh: '加德满都', offset: 'UTC+05:45', weatherCityId: 1283240},

    {zone: 'Asia/Dhaka', en: 'Dhaka', zh: '达卡', offset: 'UTC+06:00', weatherCityId: 1185241},
    {zone: 'Asia/Dhaka', en: 'Chittagong', zh: '吉大港', offset: 'UTC+06:00', weatherCityId: 1205733},

    {zone: 'Asia/Almaty', en: 'Almaty', zh: '阿拉木图', offset: 'UTC+06:00', weatherCityId: 1526384},

    {zone: 'Asia/Omsk', en: 'Omsk', zh: '鄂木斯克', offset: 'UTC+06:00', weatherCityId: 1496153},

    {zone: 'Asia/Novosibirsk', en: 'Novosibirsk', zh: '新西伯利亚', offset: 'UTC+06:00', weatherCityId: 1496747},

    {zone: 'Asia/Urumqi', en: 'Urumqi', zh: '乌鲁木齐', offset: 'UTC+06:00', weatherCityId: 1529102},

    {zone: 'Asia/Yangon', en: 'Yangon', zh: '仰光', offset: 'UTC+06:30', weatherCityId: 1298824},

    {zone: 'Asia/Bangkok', en: 'Bangkok', zh: '曼谷', offset: 'UTC+07:00', weatherCityId: 1609350},

    {zone: 'Asia/Jakarta', en: 'Jakarta', zh: '雅加达', offset: 'UTC+07:00', weatherCityId: 1642911},

    {zone: 'Asia/Ho_Chi_Minh', en: 'Ho Chi Minh City', zh: '胡志明市', offset: 'UTC+07:00', weatherCityId: 1580578},

    {zone: 'Asia/Krasnoyarsk', en: 'Krasnoyarsk', zh: '克拉斯诺亚尔斯克', offset: 'UTC+07:00', weatherCityId: 1502026},

    {zone: 'Asia/Manila', en: 'Manila', zh: '马尼拉', offset: 'UTC+08:00', weatherCityId: 1701668},
    {zone: 'Asia/Manila', en: 'Cebu', zh: '宿雾', offset: 'UTC+08:00', weatherCityId: 1717512},

    {zone: 'Asia/Shanghai', en: 'Beijing', zh: '北京', offset: 'UTC+08:00', weatherCityId: 1816670},
    {zone: 'Asia/Shanghai', en: 'Shanghai', zh: '上海', offset: 'UTC+08:00', weatherCityId: 1796236},
    {zone: 'Asia/Shanghai', en: 'Guangzhou', zh: '广州', offset: 'UTC+08:00', weatherCityId: 1809858},
    {zone: 'Asia/Shanghai', en: 'Shenzhen', zh: '深圳', offset: 'UTC+08:00', weatherCityId: 1795565},
    {zone: 'Asia/Shanghai', en: 'Chengdu', zh: '成都', offset: 'UTC+08:00', weatherCityId: 1815286},
    {zone: 'Asia/Shanghai', en: 'Wuhan', zh: '武汉', offset: 'UTC+08:00', weatherCityId: 1791247},
    {zone: 'Asia/Shanghai', en: 'Xi\'an', zh: '西安', offset: 'UTC+08:00', weatherCityId: 1790630},
    {zone: 'Asia/Shanghai', en: 'Hangzhou', zh: '杭州', offset: 'UTC+08:00', weatherCityId: 1808926},
    {zone: 'Asia/Shanghai', en: 'Nanjing', zh: '南京', offset: 'UTC+08:00', weatherCityId: 1799962},
    {zone: 'Asia/Shanghai', en: 'Tianjin', zh: '天津', offset: 'UTC+08:00', weatherCityId: 1792947},
    {zone: 'Asia/Shanghai', en: 'Shenyang', zh: '沈阳', offset: 'UTC+08:00', weatherCityId: 2034937},
    {zone: 'Asia/Shanghai', en: 'Harbin', zh: '哈尔滨', offset: 'UTC+08:00', weatherCityId: 2037013},
    {zone: 'Asia/Shanghai', en: 'Kunming', zh: '昆明', offset: 'UTC+08:00', weatherCityId: 1804651},
    {zone: 'Asia/Shanghai', en: 'Zhengzhou', zh: '郑州', offset: 'UTC+08:00', weatherCityId: 1784658},
    {zone: 'Asia/Shanghai', en: 'Jinan', zh: '济南', offset: 'UTC+08:00', weatherCityId: 1805753},
    {zone: 'Asia/Shanghai', en: 'Qingdao', zh: '青岛', offset: 'UTC+08:00', weatherCityId: 1797929},
    {zone: 'Asia/Shanghai', en: 'Dalian', zh: '大连', offset: 'UTC+08:00', weatherCityId: 1814087},
    {zone: 'Asia/Shanghai', en: 'Fuzhou', zh: '福州', offset: 'UTC+08:00', weatherCityId: 1810821},
    {zone: 'Asia/Shanghai', en: 'Xiamen', zh: '厦门', offset: 'UTC+08:00', weatherCityId: 1790645},
    {zone: 'Asia/Shanghai', en: 'Suzhou', zh: '苏州', offset: 'UTC+08:00', weatherCityId: 1886760},
    {zone: 'Asia/Shanghai', en: 'Changsha', zh: '长沙', offset: 'UTC+08:00', weatherCityId: 1815577},
    {zone: 'Asia/Shanghai', en: 'Changchun', zh: '长春', offset: 'UTC+08:00', weatherCityId: 2038180},
    {zone: 'Asia/Shanghai', en: 'Nanning', zh: '南宁', offset: 'UTC+08:00', weatherCityId: 1799869},
    {zone: 'Asia/Shanghai', en: 'Hefei', zh: '合肥', offset: 'UTC+08:00', weatherCityId: 1808722},
    {zone: 'Asia/Shanghai', en: 'Wuxi', zh: '无锡', offset: 'UTC+08:00', weatherCityId: 1790923},
    {zone: 'Asia/Shanghai', en: 'Ningbo', zh: '宁波', offset: 'UTC+08:00', weatherCityId: 1799397},
    {zone: 'Asia/Shanghai', en: 'Zhuhai', zh: '珠海', offset: 'UTC+08:00', weatherCityId: 1790437},
    {zone: 'Asia/Shanghai', en: 'Dongguan', zh: '东莞', offset: 'UTC+08:00', weatherCityId: 1812545},
    {zone: 'Asia/Shanghai', en: 'Foshan', zh: '佛山', offset: 'UTC+08:00', weatherCityId: 1811103},
    {zone: 'Asia/Shanghai', en: 'Nanchang', zh: '南昌', offset: 'UTC+08:00', weatherCityId: 1800163},
    {zone: 'Asia/Shanghai', en: 'Changzhou', zh: '常州', offset: 'UTC+08:00', weatherCityId: 1815456},
    {zone: 'Asia/Shanghai', en: 'Xuzhou', zh: '徐州', offset: 'UTC+08:00', weatherCityId: 1804668},
    {zone: 'Asia/Shanghai', en: 'Lanzhou', zh: '兰州', offset: 'UTC+08:00', weatherCityId: 1804430},
    {zone: 'Asia/Shanghai', en: 'Taiyuan', zh: '太原', offset: 'UTC+08:00', weatherCityId: 1793511},
    {zone: 'Asia/Shanghai', en: 'Shijiazhuang', zh: '石家庄', offset: 'UTC+08:00', weatherCityId: 1795270},
    {zone: 'Asia/Shanghai', en: 'Haikou', zh: '海口', offset: 'UTC+08:00', weatherCityId: 1809078},
    {zone: 'Asia/Shanghai', en: 'Sanya', zh: '三亚', offset: 'UTC+08:00', weatherCityId: 1796556},
    {zone: 'Asia/Shanghai', en: 'Lhasa', zh: '拉萨', offset: 'UTC+08:00', weatherCityId: 1280737},
    {zone: 'Asia/Shanghai', en: 'Yinchuan', zh: '银川', offset: 'UTC+08:00', weatherCityId: 1786657},
    {zone: 'Asia/Shanghai', en: 'Xining', zh: '西宁', offset: 'UTC+08:00', weatherCityId: 1788852},
    {zone: 'Asia/Shanghai', en: 'Guiyang', zh: '贵阳', offset: 'UTC+08:00', weatherCityId: 1809461},
    {zone: 'Asia/Shanghai', en: 'Hohhot', zh: '呼和浩特', offset: 'UTC+08:00', weatherCityId: 2036892},
    {zone: 'Asia/Shanghai', en: 'Weifang', zh: '潍坊', offset: 'UTC+08:00', weatherCityId: 1791681},
    {zone: 'Asia/Shanghai', en: 'Yantai', zh: '烟台', offset: 'UTC+08:00', weatherCityId: 1787093},
    {zone: 'Asia/Shanghai', en: 'Wenzhou', zh: '温州', offset: 'UTC+08:00', weatherCityId: 1791388},
    {zone: 'Asia/Shanghai', en: 'Nantong', zh: '南通', offset: 'UTC+08:00', weatherCityId: 1799722},
    {zone: 'Asia/Shanghai', en: 'Yangzhou', zh: '扬州', offset: 'UTC+08:00', weatherCityId: 1787227},
    {zone: 'Asia/Shanghai', en: 'Taizhou', zh: '台州', offset: 'UTC+08:00', weatherCityId: 1793505},
    {zone: 'Asia/Shanghai', en: 'Shaoxing', zh: '绍兴', offset: 'UTC+08:00', weatherCityId: 1795855},
    {zone: 'Asia/Shanghai', en: 'Jiaxing', zh: '嘉兴', offset: 'UTC+08:00', weatherCityId: 1805953},
    {zone: 'Asia/Shanghai', en: 'Huzhou', zh: '湖州', offset: 'UTC+08:00', weatherCityId: 1806535},
    {zone: 'Asia/Shanghai', en: 'Quzhou', zh: '衢州', offset: 'UTC+08:00', weatherCityId: 1797264},
    {zone: 'Asia/Shanghai', en: 'Zhoushan', zh: '舟山', offset: 'UTC+08:00', weatherCityId: 1886762},
    {zone: 'Asia/Shanghai', en: 'Lianyungang', zh: '连云港', offset: 'UTC+08:00', weatherCityId: 1800154},
    {zone: 'Asia/Shanghai', en: 'Yancheng', zh: '盐城', offset: 'UTC+08:00', weatherCityId: 1787746},
    {zone: 'Asia/Shanghai', en: 'Zhenjiang', zh: '镇江', offset: 'UTC+08:00', weatherCityId: 1784642},
    {zone: 'Asia/Shanghai', en: 'Huaian', zh: '淮安', offset: 'UTC+08:00', weatherCityId: 1797873},
    {zone: 'Asia/Shanghai', en: 'Suqian', zh: '宿迁', offset: 'UTC+08:00', weatherCityId: 1793771},
    {zone: 'Asia/Shanghai', en: 'Jinhua', zh: '金华', offset: 'UTC+08:00', weatherCityId: 1805528},
    {zone: 'Asia/Shanghai', en: 'Lishui', zh: '丽水', offset: 'UTC+08:00', weatherCityId: 1803245},
    {zone: 'Asia/Shanghai', en: 'Quanzhou', zh: '泉州', offset: 'UTC+08:00', weatherCityId: 1797353},
    {zone: 'Asia/Shanghai', en: 'Zhangzhou', zh: '漳州', offset: 'UTC+08:00', weatherCityId: 1785018},
    {zone: 'Asia/Shanghai', en: 'Putian', zh: '莆田', offset: 'UTC+08:00', weatherCityId: 1798449},
    {zone: 'Asia/Shanghai', en: 'Nanping', zh: '南平', offset: 'UTC+08:00', weatherCityId: 1799846},
    {zone: 'Asia/Shanghai', en: 'Sanming', zh: '三明', offset: 'UTC+08:00', weatherCityId: 1796663},
    {zone: 'Asia/Shanghai', en: 'Ningde', zh: '宁德', offset: 'UTC+08:00', weatherCityId: 1806097},
    {zone: 'Asia/Shanghai', en: 'Longyan', zh: '龙岩', offset: 'UTC+08:00', weatherCityId: 1802276},
    {zone: 'Asia/Shanghai', en: 'Zibo', zh: '淄博', offset: 'UTC+08:00', weatherCityId: 1785286},
    {zone: 'Asia/Shanghai', en: 'Jining', zh: '济宁', offset: 'UTC+08:00', weatherCityId: 1805518},
    {zone: 'Asia/Shanghai', en: 'Taian', zh: '泰安', offset: 'UTC+08:00', weatherCityId: 1793724},
    {zone: 'Asia/Shanghai', en: 'Dezhou', zh: '德州', offset: 'UTC+08:00', weatherCityId: 1812955},
    {zone: 'Asia/Shanghai', en: 'Zaozhuang', zh: '枣庄', offset: 'UTC+08:00', weatherCityId: 1785453},
    {zone: 'Asia/Shanghai', en: 'Linyi', zh: '临沂', offset: 'UTC+08:00', weatherCityId: 1803318},
    {zone: 'Asia/Shanghai', en: 'Dongying', zh: '东营', offset: 'UTC+08:00', weatherCityId: 1812101},
    {zone: 'Asia/Shanghai', en: 'Binzhou', zh: '滨州', offset: 'UTC+08:00', weatherCityId: 1816336},
    {zone: 'Asia/Shanghai', en: 'Rizhao', zh: '日照', offset: 'UTC+08:00', weatherCityId: 1797132},
    {zone: 'Asia/Shanghai', en: 'Heze', zh: '菏泽', offset: 'UTC+08:00', weatherCityId: 1808198},
    {zone: 'Asia/Shanghai', en: 'Weihai', zh: '威海', offset: 'UTC+08:00', weatherCityId: 1791673},
    {zone: 'Asia/Shanghai', en: 'Luoyang', zh: '洛阳', offset: 'UTC+08:00', weatherCityId: 1801792},
    {zone: 'Asia/Shanghai', en: 'Kaifeng', zh: '开封', offset: 'UTC+08:00', weatherCityId: 1804879},
    {zone: 'Asia/Shanghai', en: 'Xinxiang', zh: '新乡', offset: 'UTC+08:00', weatherCityId: 1788572},
    {zone: 'Asia/Shanghai', en: 'Jiaozuo', zh: '焦作', offset: 'UTC+08:00', weatherCityId: 1805987},
    {zone: 'Asia/Shanghai', en: 'Nanyang', zh: '南阳', offset: 'UTC+08:00', weatherCityId: 1799629},
    {zone: 'Asia/Shanghai', en: 'Shangqiu', zh: '商丘', offset: 'UTC+08:00', weatherCityId: 1783934},
    {zone: 'Asia/Shanghai', en: 'Zhumadian', zh: '驻马店', offset: 'UTC+08:00', weatherCityId: 1783873},
    {zone: 'Asia/Shanghai', en: 'Puyang', zh: '濮阳', offset: 'UTC+08:00', weatherCityId: 1798425},
    {zone: 'Asia/Shanghai', en: 'Anyang', zh: '安阳', offset: 'UTC+08:00', weatherCityId: 1785294},
    {zone: 'Asia/Shanghai', en: 'Zhoukou', zh: '周口', offset: 'UTC+08:00', weatherCityId: 1784130},
    {zone: 'Asia/Shanghai', en: 'Xinyang', zh: '信阳', offset: 'UTC+08:00', weatherCityId: 1788534},
    {zone: 'Asia/Shanghai', en: 'Yichang', zh: '宜昌', offset: 'UTC+08:00', weatherCityId: 1786764},
    {zone: 'Asia/Shanghai', en: 'Xiangyang', zh: '襄阳', offset: 'UTC+08:00', weatherCityId: 1790587},
    {zone: 'Asia/Shanghai', en: 'Jingzhou', zh: '荆州', offset: 'UTC+08:00', weatherCityId: 1805540},
    {zone: 'Asia/Shanghai', en: 'Huangshi', zh: '黄石', offset: 'UTC+08:00', weatherCityId: 1807234},
    {zone: 'Asia/Shanghai', en: 'Shiyan', zh: '十堰', offset: 'UTC+08:00', weatherCityId: 1794903},
    {zone: 'Asia/Shanghai', en: 'Ezhou', zh: '鄂州', offset: 'UTC+08:00', weatherCityId: 7895338},
    {zone: 'Asia/Shanghai', en: 'Xiaogan', zh: '孝感', offset: 'UTC+08:00', weatherCityId: 1790254},
    {zone: 'Asia/Shanghai', en: 'Suizhou', zh: '随州', offset: 'UTC+08:00', weatherCityId: 1793879},
    {zone: 'Asia/Shanghai', en: 'Zhuzhou', zh: '株洲', offset: 'UTC+08:00', weatherCityId: 1783763},
    {zone: 'Asia/Shanghai', en: 'Xiangtan', zh: '湘潭', offset: 'UTC+08:00', weatherCityId: 1790492},
    {zone: 'Asia/Shanghai', en: 'Hengyang', zh: '衡阳', offset: 'UTC+08:00', weatherCityId: 1808370},
    {zone: 'Asia/Shanghai', en: 'Yueyang', zh: '岳阳', offset: 'UTC+08:00', weatherCityId: 1927639},
    {zone: 'Asia/Shanghai', en: 'Changde', zh: '常德', offset: 'UTC+08:00', weatherCityId: 1791121},
    {zone: 'Asia/Shanghai', en: 'Zhangjiajie', zh: '张家界', offset: 'UTC+08:00', weatherCityId: 1813171},
    {zone: 'Asia/Shanghai', en: 'Loudi', zh: '娄底', offset: 'UTC+08:00', weatherCityId: 1802238},
    {zone: 'Asia/Shanghai', en: 'Yiyang', zh: '益阳', offset: 'UTC+08:00', weatherCityId: 1808316},
    {zone: 'Asia/Shanghai', en: 'Chenzhou', zh: '郴州', offset: 'UTC+08:00', weatherCityId: 1815059},
    {zone: 'Asia/Shanghai', en: 'Shaoyang', zh: '邵阳', offset: 'UTC+08:00', weatherCityId: 1784090},
    {zone: 'Asia/Shanghai', en: 'Jingdezhen', zh: '景德镇', offset: 'UTC+08:00', weatherCityId: 1805680},
    {zone: 'Asia/Shanghai', en: 'Yingtan', zh: '鹰潭', offset: 'UTC+08:00', weatherCityId: 1786577},
    {zone: 'Asia/Shanghai', en: 'Jiujiang', zh: '九江', offset: 'UTC+08:00', weatherCityId: 1805179},
    {zone: 'Asia/Shanghai', en: 'Ganzhou', zh: '赣州', offset: 'UTC+08:00', weatherCityId: 1810638},
    {zone: 'Asia/Shanghai', en: 'Shangrao', zh: '上饶', offset: 'UTC+08:00', weatherCityId: 1787858},
    {zone: 'Asia/Shanghai', en: 'Yichun', zh: '宜春', offset: 'UTC+08:00', weatherCityId: 1786746},
    {zone: 'Asia/Shanghai', en: 'Pingxiang', zh: '萍乡', offset: 'UTC+08:00', weatherCityId: 1798654},
    {zone: 'Asia/Shanghai', en: 'Xinyu', zh: '新余', offset: 'UTC+08:00', weatherCityId: 1788508},
    {zone: 'Asia/Shanghai', en: 'Liuzhou', zh: '柳州', offset: 'UTC+08:00', weatherCityId: 1803300},
    {zone: 'Asia/Shanghai', en: 'Guilin', zh: '桂林', offset: 'UTC+08:00', weatherCityId: 1809498},
    {zone: 'Asia/Shanghai', en: 'Wuzhou', zh: '梧州', offset: 'UTC+08:00', weatherCityId: 1790840},
    {zone: 'Asia/Shanghai', en: 'Beihai', zh: '北海', offset: 'UTC+08:00', weatherCityId: 1816705},
    {zone: 'Asia/Shanghai', en: 'Qinzhou', zh: '钦州', offset: 'UTC+08:00', weatherCityId: 1797551},
    {zone: 'Asia/Shanghai', en: 'Fangchenggang', zh: '防城港', offset: 'UTC+08:00', weatherCityId: 1797551},
    {zone: 'Asia/Shanghai', en: 'Yulin', zh: '玉林', offset: 'UTC+08:00', weatherCityId: 1785781},
    {zone: 'Asia/Shanghai', en: 'Hezhou', zh: '贺州', offset: 'UTC+08:00', weatherCityId: 1817858},
    {zone: 'Asia/Shanghai', en: 'Baise', zh: '百色', offset: 'UTC+08:00', weatherCityId: 1816269},
    {zone: 'Asia/Shanghai', en: 'Zunyi', zh: '遵义', offset: 'UTC+08:00', weatherCityId: 1783621},
    {zone: 'Asia/Shanghai', en: 'Anshun', zh: '安顺', offset: 'UTC+08:00', weatherCityId: 1817968},
    {zone: 'Asia/Shanghai', en: 'Tongren', zh: '铜仁', offset: 'UTC+08:00', weatherCityId: 1797091},
    {zone: 'Asia/Shanghai', en: 'Bijie', zh: '毕节', offset: 'UTC+08:00', weatherCityId: 1816373},
    {zone: 'Asia/Shanghai', en: 'Liupanshui', zh: '六盘水', offset: 'UTC+08:00', weatherCityId: 1816028},
    {zone: 'Asia/Shanghai', en: 'Yuxi', zh: '玉溪', offset: 'UTC+08:00', weatherCityId: 1784185},
    {zone: 'Asia/Shanghai', en: 'Qujing', zh: '曲靖', offset: 'UTC+08:00', weatherCityId: 1797318},
    {zone: 'Asia/Shanghai', en: 'Chuxiong', zh: '楚雄', offset: 'UTC+08:00', weatherCityId: 1814760},
    {zone: 'Asia/Shanghai', en: 'Lijiang', zh: '丽江', offset: 'UTC+08:00', weatherCityId: 1813253},
    {zone: 'Asia/Shanghai', en: 'Baoshan', zh: '保山', offset: 'UTC+08:00', weatherCityId: 1816917},
    {zone: 'Asia/Shanghai', en: 'Zhaotong', zh: '昭通', offset: 'UTC+08:00', weatherCityId: 1784841},
    {zone: 'Asia/Shanghai', en: 'Puer', zh: '普洱', offset: 'UTC+08:00', weatherCityId: 1794209},
    {zone: 'Asia/Shanghai', en: 'Dali', zh: '大理', offset: 'UTC+08:00', weatherCityId: 1814093},
    {zone: 'Asia/Shanghai', en: 'Lincang', zh: '临沧', offset: 'UTC+08:00', weatherCityId: 1803590},

    {zone: 'Asia/Chongqing', en: 'Chongqing', zh: '重庆', offset: 'UTC+08:00', weatherCityId: 1814906},

    {zone: 'Asia/Hong_Kong', en: 'Hong Kong', zh: '香港', offset: 'UTC+08:00', weatherCityId: 1819729},
    {zone: 'Asia/Hong_Kong', en: 'Macau', zh: '澳门', offset: 'UTC+08:00', weatherCityId: 1821274},

    {zone: 'Asia/Taipei', en: 'Taipei', zh: '台北', offset: 'UTC+08:00', weatherCityId: 1668341},
    {zone: 'Asia/Taipei', en: 'Kaohsiung', zh: '高雄', offset: 'UTC+08:00', weatherCityId: 1673820},

    {zone: 'Asia/Kuala_Lumpur', en: 'Kuala Lumpur', zh: '吉隆坡', offset: 'UTC+08:00', weatherCityId: 1735161},

    {zone: 'Asia/Singapore', en: 'Singapore', zh: '新加坡', offset: 'UTC+08:00', weatherCityId: 1880252},

    {zone: 'Australia/Perth', en: 'Perth', zh: '珀斯', offset: 'UTC+08:00', weatherCityId: 2063523},

    {zone: 'Asia/Seoul', en: 'Seoul', zh: '首尔', offset: 'UTC+09:00', weatherCityId: 1835848},
    {zone: 'Asia/Seoul', en: 'Busan', zh: '釜山', offset: 'UTC+09:00', weatherCityId: 1838524},
    {zone: 'Asia/Seoul', en: 'Incheon', zh: '仁川', offset: 'UTC+09:00', weatherCityId: 1843564},

    {zone: 'Asia/Tokyo', en: 'Tokyo', zh: '东京', offset: 'UTC+09:00', weatherCityId: 1850144},
    {zone: 'Asia/Tokyo', en: 'Osaka', zh: '大阪', offset: 'UTC+09:00', weatherCityId: 1853909},
    {zone: 'Asia/Tokyo', en: 'Kyoto', zh: '京都', offset: 'UTC+09:00', weatherCityId: 1857910},

    {zone: 'Asia/Yakutsk', en: 'Yakutsk', zh: '雅库茨克', offset: 'UTC+09:00', weatherCityId: 2013159},

    {zone: 'Australia/Adelaide', en: 'Adelaide', zh: '阿德莱德', offset: 'UTC+09:30', weatherCityId: 2078025},

    {zone: 'Australia/Darwin', en: 'Darwin', zh: '达尔文', offset: 'UTC+09:30', weatherCityId: 2073124},

    {zone: 'Australia/Sydney', en: 'Sydney', zh: '悉尼', offset: 'UTC+10:00', weatherCityId: 2147714},

    {zone: 'Australia/Canberra', en: 'Canberra', zh: '堪培拉', offset: 'UTC+10:00', weatherCityId: 2172517},

    {zone: 'Australia/Hobart', en: 'Hobart', zh: '霍巴特', offset: 'UTC+10:00', weatherCityId: 2163355},

    {zone: 'Australia/Melbourne', en: 'Melbourne', zh: '墨尔本', offset: 'UTC+10:00', weatherCityId: 2158177},

    {zone: 'Australia/Brisbane', en: 'Brisbane', zh: '布里斯班', offset: 'UTC+10:00', weatherCityId: 2174003},

    {zone: 'Pacific/Guam', en: 'Guam', zh: '关岛', offset: 'UTC+10:00', weatherCityId: 4043988},

    {zone: 'Pacific/Port_Moresby', en: 'Port Moresby', zh: '莫尔兹比港', offset: 'UTC+10:00', weatherCityId: 2088122},

    {zone: 'Asia/Vladivostok', en: 'Vladivostok', zh: '符拉迪沃斯托克', offset: 'UTC+10:00', weatherCityId: 2013348},
    {zone: 'Asia/Vladivostok', en: 'Khabarovsk', zh: '哈巴罗夫斯克', offset: 'UTC+10:00', weatherCityId: 2022890},

    {zone: 'Pacific/Noumea', en: 'Nouméa', zh: '努美阿', offset: 'UTC+11:00', weatherCityId: 2139521},

    {zone: 'Pacific/Auckland', en: 'Auckland', zh: '奥克兰', offset: 'UTC+12:00', weatherCityId: 2193734},
    {zone: 'Pacific/Auckland', en: 'Wellington', zh: '惠灵顿', offset: 'UTC+12:00', weatherCityId: 2179537},
    {zone: 'Pacific/Auckland', en: 'Christchurch', zh: '基督城', offset: 'UTC+12:00', weatherCityId: 2192362},

    {zone: 'Pacific/Fiji', en: 'Suva', zh: '斐济-苏瓦', offset: 'UTC+12:00', weatherCityId: 2198148},

    {zone: 'Pacific/Tongatapu', en: 'Nukuʻalofa', zh: '努库阿洛法', offset: 'UTC+13:00', weatherCityId: 4032402},
];

export function cityDisplayLabel(city) {
    return `(${city.offset}) ${city.en} / ${city.zh}`;
}

export function cityDefaultLabel(city) {
    return city.zh || city.en;
}
