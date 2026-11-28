// Generated from work/trip-food.json; update the master, not this copy.
window.FOOD_DATA = {
  "version": "2026-11-28-food-1.1",
  "updated": "2026-11-28",
  "baselineTotal": 700,
  "budgetMethod": "保留原餐饮700元，用户主动应用选择后，选中餐次以预算区间中值取整替换该餐原预留；未选餐次保留该餐原预留金额。酒店早餐、婚宴不重复计费。1月1日服务区晚饭与到店晚饭是同一餐的替代选择，不叠加。",
  "scope": "两人合计；推荐不新增跨城或远途驾驶。西宁选项集中索菲特/新华联/唐道/海湖万达周边，步行路径以当天导航为准。不因吃饭改变取还车或航班时间。",
  "notes": [
    "店名/地址/已列营业时间按2026年11月28日检索来源记录，不代表2027年元旦保证营业；到店前看地图营业状态或问前台，晚到先确认厨房是否接单。",
    "预算全部为筹备估算，不是当前菜单报价。标注清真的餐厅仅在来源明确时引用；其他店不作清真保证，牛羊肉/猪肉及辣度按实际菜单核对。",
    "武山早餐是可选替换：默认吃已含酒店早餐，不另付；婚宴午饭沿用主办方安排，不增加一餐。",
    "1月2日湖边冬季营业未核，出发前准备热水及简单食物；当日店不开时按可用热食解决，不为找饭增加环湖或远行。",
    "B方案1月3日午饭在兰州机场区域解决，可用12月31日T3选项；不为使用西宁市区餐馆延误09:00出发。B机场简餐与午餐避免重叠重复吃大餐。",
    "0元含早只对已查美豪房型成立；改金茂时早餐是否含价尚未核，未包含则将实际早餐费用补入，不承诺金茂免费。"
  ],
  "meals": [
    {
      "id": "lhw-dinner",
      "date": "2026-12-31",
      "title": "兰州落地简餐：取行李后、取车前",
      "baselineBudget": 100,
      "selectionNote": "17:10落地后先吃热饭。只选安检前公共区，不为吃牛肉面驶入兰州市区。",
      "options": [
        {
          "id": "mazilu",
          "name": "马子禄牛肉面（兰州中川T3安检前店）",
          "dishes": [
            "牛肉面每人1碗",
            "共享一份牛肉或小菜，按食量加蛋"
          ],
          "why": "机场内尝兰州牛肉面；到达提行李后可按公共区指引前往，再去取车。",
          "budgetMin": 60,
          "budgetMax": 100,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "马子禄牛肉面 兰州中川机场 T3",
          "address": "兰州中川T3出发大厅1号门对面，安检前",
          "status": "龙腾网点明确T3安检前位置，列06:30–20:30；12月31日实际营业/排队仍需现场确认。牛肉为主要食材；未据此推定清真资质。",
          "sourceUrls": [
            "https://network.dragonpass.com.cn/pingan/airport/detail/49"
          ],
          "routes": [
            "a",
            "b"
          ]
        },
        {
          "id": "lhw-kfc",
          "name": "肯德基（兰州中川T3店）",
          "dishes": [
            "每人1份汉堡或米饭套餐",
            "热饮按需，不额外点大桶"
          ],
          "why": "时间紧或不想吃牛羊肉时，航站楼内用简餐。",
          "budgetMin": 70,
          "budgetMax": 110,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "肯德基 兰州中川机场 T3",
          "address": "公开门店索引列：中川机场15号T3航站楼出发厅CF-01+CF-02",
          "status": "已检索到T3店址；公共区到达路径、具体营业时间和米饭供应待核，以现场指引为准。未核清真；肉类按菜单核对。",
          "sourceUrls": [
            "https://drivethruindex.com/restaurants/cn/gs/%E5%85%B0%E5%B7%9E/kfc-RDO001?lang=en"
          ],
          "routes": [
            "a",
            "b"
          ]
        }
      ]
    },
    {
      "id": "wushan-breakfast",
      "date": "2027-01-01",
      "title": "武山早餐：默认含早，外出小吃仅作替换",
      "baselineBudget": 0,
      "selectionNote": "默认使用酒店每房1份早餐。若主动外出，两人早餐实付才作为新增餐费；不再另排第二顿，午饭仍参加婚宴。",
      "options": [
        {
          "id": "included-breakfast",
          "name": "美豪酒店已含早餐",
          "dishes": [
            "每人使用自己房间的1份早餐",
            "优先热粥、面点、鸡蛋等实际供应食物"
          ],
          "why": "无需另走路或额外找店，给上午退房和婚礼留时间。",
          "budgetMin": 0,
          "budgetMax": 0,
          "budgetLabel": "已含酒店早餐，不增加本次餐饮预算",
          "mapKeyword": "美豪酒店 天水武山宁远大道店",
          "address": "武山县宁远大道1号，所住酒店内",
          "status": "所查房型每房1早；已核早餐07:30–10:00。具体菜品以当天供应为准；未核清真。若改金茂，份数和时段重核。",
          "sourceUrls": [
            "https://hotels.ctrip.com/hotels/133974168.html"
          ],
          "routes": [
            "a",
            "b"
          ],
          "hotels": [
            "mehood"
          ]
        },
        {
          "id": "mayoucai",
          "name": "马有财牛肉面（武山店）",
          "dishes": [
            "两人各1碗热牛肉面",
            "想吃肉再共享一小份牛肉；辣椒分开"
          ],
          "why": "县城内热食替换选择，不去洛门或别的乡镇找早餐。",
          "budgetMin": 35,
          "budgetMax": 60,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "马有财牛肉面 武山店 繁荣街",
          "address": "平台列：武山县繁荣街税务局对面",
          "status": "当前旅行平台仍有店名/地址条目；元旦早餐营业时段、从酒店步行路径待核。牛肉面店，不直接推定清真。若不顺路即用酒店早餐。",
          "sourceUrls": [
            "https://www.trip.com/travel-guide/destination/wushan-1446152/"
          ],
          "routes": [
            "a",
            "b"
          ],
          "hotels": [
            "mehood",
            "jinmao"
          ]
        },
        {
          "id": "wang-noodles",
          "name": "王师傅面馆",
          "dishes": [
            "两碗当日供应热面",
            "先问有无浆水面等本地面食，不承诺该菜固定供应"
          ],
          "why": "宁远大道沿线的备选，若地图显示不顺路就不专程去。",
          "budgetMin": 30,
          "budgetMax": 50,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "王师傅面馆 武山 宁远大道",
          "address": "平台列：宁远大道（武山招待所）",
          "status": "已检索店名/地址；菜品、元旦上午营业和距离均待核，未核清真。不要为店名绕行或影响婚礼。",
          "sourceUrls": [
            "https://www.trip.com/travel-guide/destination/wushan-1446152/"
          ],
          "routes": [
            "a",
            "b"
          ],
          "hotels": [
            "mehood",
            "jinmao"
          ]
        }
      ],
      "variants": {
        "jinmao": {
          "title": "武山早餐：金茂是否含早按真实订单",
          "selectionNote": "当前没有核到金茂早餐含价。订单未含/未知时先按两人40元筹备；确认已含两房各1早后才可选0元。外出小吃仅作替换，不叠加第二顿。",
          "options": [
            {
              "id": "jinmao-breakfast-paid",
              "name": "金茂酒店早餐：订单未含时先预留两人40元",
              "dishes": [
                "先问早餐是否收费及每人价格",
                "当日实际热粥、面点或其他供应食物"
              ],
              "why": "在所住酒店吃，不为早餐加车程。",
              "budgetMin": 40,
              "budgetMax": 40,
              "budgetLabel": "两人早餐筹备预留（约20元/人），实际价格及是否含早待核",
              "mapKeyword": "武山金茂大酒店",
              "address": "金茂大酒店（天水武山火车站店）内",
              "status": "目标两房报价及早餐是否含价未核。40元只是预留，不是酒店已查早餐报价；若真实订单已含两人早餐，改选0元已含选项。",
              "sourceUrls": [
                "https://hotels.ctrip.com/hotels/5758588.html"
              ],
              "routes": [
                "a",
                "b"
              ],
              "hotels": [
                "jinmao"
              ]
            },
            {
              "id": "jinmao-breakfast-confirmed-included",
              "name": "金茂真实订单已明确含两人早餐",
              "dishes": [
                "先问早餐是否收费及每人价格",
                "当日实际热粥、面点或其他供应食物"
              ],
              "why": "在所住酒店吃，不为早餐加车程。",
              "budgetMin": 0,
              "budgetMax": 0,
              "budgetLabel": "仅在真实订单明确两房各含1早后才选0元；当前尚未确认",
              "mapKeyword": "武山金茂大酒店",
              "address": "金茂大酒店（天水武山火车站店）内",
              "status": "条件选项：只有实际订单明确含两房各1早餐时才选择；否则使用40元筹备预留或填实付，不代表金茂免费。",
              "sourceUrls": [
                "https://hotels.ctrip.com/hotels/5758588.html"
              ],
              "routes": [
                "a",
                "b"
              ],
              "hotels": [
                "jinmao"
              ]
            },
            {
              "id": "mayoucai",
              "name": "马有财牛肉面（武山店）",
              "dishes": [
                "两人各1碗热牛肉面",
                "想吃肉再共享一小份牛肉；辣椒分开"
              ],
              "why": "县城内热食替换选择，不去洛门或别的乡镇找早餐。",
              "budgetMin": 35,
              "budgetMax": 60,
              "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
              "mapKeyword": "马有财牛肉面 武山店 繁荣街",
              "address": "平台列：武山县繁荣街税务局对面",
              "status": "当前旅行平台仍有店名/地址条目；元旦早餐营业时段、从酒店步行路径待核。牛肉面店，不直接推定清真。若不顺路即用酒店早餐。",
              "sourceUrls": [
                "https://www.trip.com/travel-guide/destination/wushan-1446152/"
              ],
              "routes": [
                "a",
                "b"
              ],
              "hotels": [
                "mehood",
                "jinmao"
              ]
            }
          ],
          "baselineBudget": 40
        }
      }
    },
    {
      "id": "xining-arrival-dinner",
      "date": "2027-01-01",
      "title": "西宁到店晚餐：与服务区晚饭择一",
      "baselineBudget": 140,
      "selectionNote": "原行程18点服务区有晚饭。三项是同一整晚的替代方案：在服务区吃完，或途中少量补给后抵西宁吃正餐；到店默认休息，不自动安排第二顿或宵夜。宵夜若另点须另记实付。",
      "options": [
        {
          "id": "service-dinner",
          "name": "沿途实际开放服务区热食",
          "dishes": [
            "每人1份热汤面或盖饭",
            "按需共享时蔬，热水补满"
          ],
          "why": "最省事，约18点休息时吃完，20–21点进酒店后直接休息。",
          "budgetMin": 80,
          "budgetMax": 140,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "当前导航路线 服务区 餐厅",
          "address": "武山至西宁实际导航沿途开放服务区，不固定编造店名",
          "status": "这是行程内的用餐方式，非已核品牌店；当天哪处营业、菜品和清真标识现场核。未确认清真时不作保证。",
          "sourceUrls": [],
          "routes": [
            "a",
            "b"
          ]
        },
        {
          "id": "sofitel-room",
          "name": "索菲特客房送餐",
          "dishes": [
            "向前台询问当晚可供应的热饭/热面或粥两份",
            "少量时蔬，避免饥饿后点太多"
          ],
          "why": "入住后房内吃，不再开车找餐馆；适合20–21点抵达且尚未吃晚饭。",
          "budgetMin": 140,
          "budgetMax": 240,
          "budgetLabel": "两人整晚合计筹备估算（含途中少量补给），非菜单实价；替换服务区完整晚餐，不叠加",
          "mapKeyword": "西宁新华联索菲特大酒店 客房送餐",
          "address": "西宁市城西区五四西路63号，酒店内",
          "status": "雅高有官方送餐菜单，但文件较旧、无价格，部分餐段列至23点；当前服务时间、菜品、送餐费/服务费须入住前问前台。不能保证全天或清真。",
          "sourceUrls": [
            "https://www.ahstatic.com/pdf/9567_rs_00_t_x_gb.pdf",
            "https://sofitel.accor.com/zh/hotels/9567/R003.restaurant.html"
          ],
          "routes": [
            "a",
            "b"
          ]
        },
        {
          "id": "haidilao-late",
          "name": "海底捞火锅（唐道637店）",
          "dishes": [
            "小份菌汤或鸳鸯锅",
            "牛肉/鸭血等按喜好选2–3份，蔬菜2份，主食1份"
          ],
          "why": "酒店附近唐道商圈的晚到备选，步行导航确认后就近吃，不跨城东找网红店。",
          "budgetMin": 180,
          "budgetMax": 260,
          "budgetLabel": "两人整晚合计筹备估算（含途中少量补给），非菜单实价；替换服务区完整晚餐，不叠加",
          "mapKeyword": "海底捞火锅 唐道637店",
          "address": "西关大街唐道637唐府公寓A座3层A-302号",
          "status": "携程页面列09:00–次日07:00，仍须核元旦当晚接单和排队；菜单列有猪肉制品，不作清真餐厅推荐。可选不辣锅，辣度点餐时说明。",
          "sourceUrls": [
            "https://gs.ctrip.com/html5/you/foods/fooddetail/237/130114972.html"
          ],
          "routes": [
            "a",
            "b"
          ]
        }
      ]
    },
    {
      "id": "lake-lunch",
      "date": "2027-01-02",
      "title": "二郎剑午饭：就近吃热食，冬季营业待核",
      "baselineBudget": 100,
      "selectionNote": "12:30–13:30解决。两项都是现场条件选法，未声称某家冬季已营业；若无店，使用随车食物，不额外跑黑马河或茶卡。",
      "options": [
        {
          "id": "lake-noodles",
          "name": "二郎剑入口当日营业的汤面馆",
          "dishes": [
            "两碗现做热汤面或面片",
            "共享一份当日小菜；辣椒另放"
          ],
          "why": "午饭快一些，给13:30回程留余量。",
          "budgetMin": 60,
          "budgetMax": 100,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "青海湖二郎剑景区 入口 餐厅",
          "address": "青海湖二郎剑景区入口及游客服务区周边（109国道沿线），现场选实际营业店",
          "status": "景区资料列有餐饮设施；没有核到2027年1月2日具体门店营业。菜单、明码标价、清真标识与菜品供应现场核。",
          "sourceUrls": [
            "https://sight.qunar.com/7401"
          ],
          "routes": [
            "a",
            "b"
          ],
          "lakeOnly": true
        },
        {
          "id": "lake-rice",
          "name": "二郎剑入口当日营业的家常菜馆",
          "dishes": [
            "番茄炒蛋或时蔬1份",
            "土豆/豆腐等热菜1份，米饭2份或热汤"
          ],
          "why": "两人想吃米饭时的热食选择，先问营业、上菜时间和总价。",
          "budgetMin": 90,
          "budgetMax": 150,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "青海湖二郎剑景区 家常菜",
          "address": "二郎剑景区入口就近餐饮区域，不驶离行程另找远处店",
          "status": "冬季营业未核；上菜太慢就改热面。不预设羊肉、湟鱼或特色套餐必须吃；清真与肉类按店牌/菜单核。",
          "sourceUrls": [
            "https://sight.qunar.com/7401"
          ],
          "routes": [
            "a",
            "b"
          ],
          "lakeOnly": true
        }
      ],
      "variants": {
        "city": {
          "title": "青海湖取消后的午饭：留西宁就近吃",
          "selectionNote": "执行市区备选时，不再显示湖边面馆；酒店早餐后在附近活动，午饭按当日营业选择。",
          "options": [
            {
              "id": "city-lunch-baohulu",
              "name": "宝葫芦西北茶食铺（万达店）",
              "dishes": [
                "酿皮1份共享，辣椒另放",
                "两份当日热主食或一份主食加热饮",
                "酸奶或甜醅二选一尝味"
              ],
              "why": "取消青海湖后留在索菲特附近，使用已查商圈/酒店内选项，不为吃饭重新上山。",
              "budgetMin": 60,
              "budgetMax": 100,
              "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
              "mapKeyword": "宝葫芦西北茶食铺 万达店 西宁",
              "address": "海湖新区西关大街万达广场三楼",
              "status": "携程列11:00–21:30及酿皮、甜醅、酸奶等；元旦营业及热食供应再核。未核清真。醪糟/甜醅属于发酵食品，驾驶员可改酸奶、热水，不点酒。",
              "sourceUrls": [
                "https://gs.ctrip.com/html5/you/foods/fooddetail/237/15751550.html"
              ],
              "routes": [
                "a",
                "b"
              ],
              "cityOnly": true,
              "lakeOnly": false
            },
            {
              "id": "city-lunch-hanqing-lunch",
              "name": "瀚清源清真餐厅（酒店内午饭）",
              "dishes": [
                "当日小份西北菜1道",
                "时蔬1道，米饭或面食按菜单点2份"
              ],
              "why": "取消青海湖后留在索菲特附近，使用已查商圈/酒店内选项，不为吃饭重新上山。",
              "budgetMin": 160,
              "budgetMax": 260,
              "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
              "mapKeyword": "西宁索菲特 瀚清源清真餐厅",
              "address": "五四西路63号索菲特酒店内",
              "status": "官方确认清真餐厅及西北菜定位；到访当日午餐是否开、最后接单时间、具体菜单和价格须问前台。",
              "sourceUrls": [
                "https://sofitel.accor.com/zh/hotels/9567/R003.restaurant.html"
              ],
              "routes": [
                "a",
                "b"
              ],
              "cityOnly": true,
              "lakeOnly": false
            }
          ]
        }
      }
    },
    {
      "id": "xining-local-dinner",
      "date": "2027-01-02",
      "title": "西宁晚饭：青海地方菜三选一",
      "baselineBudget": 140,
      "selectionNote": "约18点，从索菲特就近步行或短途打车；先看份量，再点一荤一素加主食。以下估算可高于原140元，只有主动应用选择后才改总预算。",
      "options": [
        {
          "id": "yajun",
          "name": "雅君羊羔肉·老字号（海湖店）",
          "dishes": [
            "小份黄焖羊羔肉1份",
            "香烤土豆片或时蔬1份",
            "狗浇尿饼等主食按实际菜单少量点"
          ],
          "why": "有明确黄焖羊羔肉菜品和西关大街店址，不用跑远处老城区。",
          "budgetMin": 180,
          "budgetMax": 280,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "雅君羊羔肉 海湖店",
          "address": "西宁市城西区西关大街128号华祥大厦一楼",
          "status": "Trip页面列11:00–22:30及黄焖羊羔肉/土豆片等；清真餐饮名录列为清真，现场仍看门店标识。以羊肉为主，能否做少辣须问；元旦营业重核。",
          "sourceUrls": [
            "https://www.trip.com/restaurant/china/xining/detail/yajunyanggaorou-63421501/",
            "https://www.yallachina.com/restaurants.php?c=Xining&lang=zh"
          ],
          "routes": [
            "a",
            "b"
          ]
        },
        {
          "id": "hanqing",
          "name": "瀚清源清真餐厅（索菲特酒店内）",
          "dishes": [
            "选当日西北牛羊肉小份菜1道",
            "时蔬1道、主食2份",
            "先问当日是否供应手抓/面片，不把它们当固定菜"
          ],
          "why": "酒店内解决地方菜，省去冬夜出门和停车。",
          "budgetMin": 180,
          "budgetMax": 300,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "西宁索菲特 瀚清源清真餐厅",
          "address": "西宁市城西区五四西路63号，索菲特酒店内",
          "status": "雅高官方明确餐厅名“瀚清源清真餐厅”、本地及传统西北菜；当前准确午晚餐时段和菜单价格待前台确认。可询问少辣，菜品以当晚菜单为准。",
          "sourceUrls": [
            "https://sofitel.accor.com/zh/hotels/9567/R003.restaurant.html"
          ],
          "routes": [
            "a",
            "b"
          ]
        },
        {
          "id": "defusheng",
          "name": "德福盛酒楼（唐道店）",
          "dishes": [
            "青海三烧1份",
            "时蔬1份，米饭2份",
            "酸辣里脊只在想吃酸辣时替换主菜，别再加一大荤"
          ],
          "why": "唐道内可尝青海家常菜，作为羊肉之外的选择。",
          "budgetMin": 140,
          "budgetMax": 220,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "德福盛酒楼 唐道店",
          "address": "西宁市城西区西关大街唐道637内；精确入口按导航",
          "status": "青海新闻网报道该店青海菜及三烧/酸辣里脊；当前地图周边名录仍有条目。营业时段、厨房和具体入口待核，未核清真；酸辣菜可要求调整但以厨房答复为准。",
          "sourceUrls": [
            "https://www.qhnews.com/newscenter/system/2023/04/24/013733143.shtml",
            "https://m.jiwu.com/xn/loupan/594649.html"
          ],
          "routes": [
            "a",
            "b"
          ]
        }
      ]
    },
    {
      "id": "xining-lunch",
      "date": "2027-01-03",
      "title": "3号午饭：酒店附近吃完再取行李",
      "baselineBudget": 100,
      "selectionNote": "A休息主线12–14点就近吃；若选塔尔寺，午饭以寺院附近当日营业热食替换，不要求返回万达。B09点已去兰州，午餐改机场公共区，不额外进入市区。",
      "options": [
        {
          "id": "baohulu",
          "name": "宝葫芦西北茶食铺（万达店）",
          "dishes": [
            "酿皮1份共享，辣椒另放",
            "两份当日热主食或一份主食加热饮",
            "酸奶或甜醅二选一尝味"
          ],
          "why": "小吃组合，适合最后半天轻松尝酿皮、酸奶等，不新增远途。",
          "budgetMin": 60,
          "budgetMax": 100,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "宝葫芦西北茶食铺 万达店 西宁",
          "address": "海湖新区西关大街万达广场三楼",
          "status": "携程列11:00–21:30及酿皮、甜醅、酸奶等；元旦营业及热食供应再核。未核清真。醪糟/甜醅属于发酵食品，驾驶员可改酸奶、热水，不点酒。",
          "sourceUrls": [
            "https://gs.ctrip.com/html5/you/foods/fooddetail/237/15751550.html"
          ],
          "routes": [
            "a"
          ],
          "temple": false
        },
        {
          "id": "hanqing-lunch",
          "name": "瀚清源清真餐厅（酒店内午饭）",
          "dishes": [
            "当日小份西北菜1道",
            "时蔬1道，米饭或面食按菜单点2份"
          ],
          "why": "退房后在酒店内吃，吃完取寄存行李即可，适合天冷不愿外出。",
          "budgetMin": 160,
          "budgetMax": 260,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "西宁索菲特 瀚清源清真餐厅",
          "address": "五四西路63号索菲特酒店内",
          "status": "官方确认清真餐厅及西北菜定位；1月3日午餐是否开、最后接单时间、具体菜单和价格须问前台。",
          "sourceUrls": [
            "https://sofitel.accor.com/zh/hotels/9567/R003.restaurant.html"
          ],
          "routes": [
            "a"
          ],
          "temple": false
        }
      ],
      "variants": {
        "b": {
          "title": "B返程午饭：中川机场公共区就近吃",
          "selectionNote": "B09点已从西宁出发，不适用万达/索菲特午饭。13点左右在机场区域吃，14:30须到原店验车；候机时不默认再加一顿。",
          "options": [
            {
              "id": "b-lunch-mazilu",
              "name": "马子禄牛肉面（兰州中川T3安检前店）（B返程午饭）",
              "dishes": [
                "牛肉面每人1碗",
                "共享一份牛肉或小菜，按食量加蛋"
              ],
              "why": "B09点从西宁跨城出发，在中川T3公共区就餐，不进入兰州市区。",
              "budgetMin": 60,
              "budgetMax": 100,
              "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
              "mapKeyword": "马子禄牛肉面 兰州中川机场 T3",
              "address": "兰州中川T3出发大厅1号门对面，安检前",
              "status": "龙腾网点明确T3安检前位置，列06:30–20:30；到访当日实际营业/排队仍需现场确认。牛肉为主要食材；未据此推定清真资质。 B需14:30到原店验车、15点前还车，时间紧就简化为快餐。",
              "sourceUrls": [
                "https://network.dragonpass.com.cn/pingan/airport/detail/49"
              ],
              "routes": [
                "b"
              ]
            },
            {
              "id": "b-lunch-lhw-kfc",
              "name": "肯德基（兰州中川T3店）（B返程午饭）",
              "dishes": [
                "每人1份汉堡或米饭套餐",
                "热饮按需，不额外点大桶"
              ],
              "why": "B09点从西宁跨城出发，在中川T3公共区就餐，不进入兰州市区。",
              "budgetMin": 70,
              "budgetMax": 110,
              "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
              "mapKeyword": "肯德基 兰州中川机场 T3",
              "address": "公开门店索引列：中川机场15号T3航站楼出发厅CF-01+CF-02",
              "status": "已检索到T3店址；公共区到达路径、具体营业时间和米饭供应待核，以现场指引为准。未核清真；肉类按菜单核对。 B需14:30到原店验车、15点前还车，时间紧就简化为快餐。",
              "sourceUrls": [
                "https://drivethruindex.com/restaurants/cn/gs/%E5%85%B0%E5%B7%9E/kfc-RDO001?lang=en"
              ],
              "routes": [
                "b"
              ]
            }
          ]
        },
        "temple": {
          "title": "可选塔尔寺午饭：入口附近就地热食",
          "selectionNote": "仅A主动开启塔尔寺时执行；10–12点游寺后就近午饭，不要求返回酒店商圈，不增加远行。",
          "options": [
            {
              "id": "temple-hotnoodles",
              "name": "塔尔寺入口附近当日营业的热汤面馆",
              "dishes": [
                "两碗热汤面或面片",
                "按需要共享一份小菜，辣椒另放"
              ],
              "why": "游寺后就近吃，不为了午饭返回万达或索菲特。",
              "budgetMin": 60,
              "budgetMax": 100,
              "budgetLabel": "两人合计筹备估算，非已核店铺菜单价",
              "mapKeyword": "塔尔寺 入口 附近 面馆",
              "address": "西宁市湟中区鲁沙尔镇，塔尔寺入口附近实际营业餐饮点",
              "status": "没有核到2027年1月3日具体门店营业；这是现场选法，不编造店名。先问开门、价格、上菜时间和清真标识；之后按实际休息地点导航机场。",
              "sourceUrls": [],
              "routes": [
                "a"
              ],
              "templeOnly": true,
              "temple": true
            },
            {
              "id": "temple-hot-rice",
              "name": "塔尔寺入口附近当日营业的家常菜馆",
              "dishes": [
                "时蔬或豆腐1份",
                "热荤菜按需要选1份，米饭2份"
              ],
              "why": "想吃米饭时就近解决，午饭后休息，15点按当天路况前往西宁机场。",
              "budgetMin": 90,
              "budgetMax": 150,
              "budgetLabel": "两人合计筹备估算，非已核店铺菜单价",
              "mapKeyword": "塔尔寺 入口 附近 家常菜",
              "address": "塔尔寺入口附近实际营业点，不为餐馆另行前往远处",
              "status": "营业、具体店名、菜单和清真均待当天确认；上菜太慢就改热面。寺院至机场不能套用酒店约40km，按实际出发位置重新导航留量。",
              "sourceUrls": [],
              "routes": [
                "a"
              ],
              "templeOnly": true,
              "temple": true
            }
          ]
        }
      }
    },
    {
      "id": "airport-home-dinner",
      "date": "2027-01-03",
      "title": "返程机场简餐：先值机安检，再就近吃",
      "baselineBudget": 80,
      "selectionNote": "A17点后、B15点后有候机时间。B午饭已在机场吃过则这项可只买轻食，不能默认再吃一顿大餐；不离开机场找店。",
      "options": [
        {
          "id": "xnn-burger",
          "name": "汉堡王（曹家堡机场店，A方案）",
          "dishes": [
            "每人1份汉堡或鸡肉简餐",
            "热饮按实际供应选，不加大桶"
          ],
          "why": "A办完值机安检后就近吃，按登机口位置选店。",
          "budgetMin": 80,
          "budgetMax": 140,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "汉堡王 曹家堡机场店 T3",
          "address": "当前平台列西宁曹家堡T3航站楼2层空侧F2DC1GF；现场按标识确认",
          "status": "现有餐厅条目给出T3空侧位置，但评论较旧，2027当日营业/具体迁移位置待机场指引确认。不是已核清真，肉类按菜单核。",
          "sourceUrls": [
            "https://you.ctrip.com/food/shanghai0/78482794-dianping.html"
          ],
          "routes": [
            "a"
          ]
        },
        {
          "id": "airport-hotmeal",
          "name": "候机区当日营业的热汤面/米饭档",
          "dishes": [
            "两份热汤面或简餐",
            "看清份量、菜单价与取餐时间后再点"
          ],
          "why": "不为固定品牌走远，适合想吃热饭或某店没开。",
          "budgetMin": 70,
          "budgetMax": 120,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "当前机场 T3 餐饮 热食",
          "address": "A曹家堡T3或B中川T3，值机安检后就近实际营业点",
          "status": "泛用备选，不是已确认具体店。B中川可按龙腾网点指引找对应登机区热食，但不可反向用安检后店作为12月31日到达餐。清真与牛羊/辣口现场核。",
          "sourceUrls": [
            "https://network.dragonpass.com.cn/pingan/airport/detail/49"
          ],
          "routes": [
            "a",
            "b"
          ]
        },
        {
          "id": "skip-extra-meal",
          "name": "午饭已吃饱，候机不另加正餐",
          "dishes": [
            "不再点完整套餐",
            "随身已有食物按需要少量吃；额外采购另记"
          ],
          "why": "B较早的18点航班尤其可选；只有确实不需机场额外用餐时才选，避免午饭和候机重复。",
          "budgetMin": 0,
          "budgetMax": 0,
          "budgetLabel": "本餐不新增消费；已吃的午饭仍保留在午餐预算",
          "mapKeyword": "当前机场 T3 候机区",
          "address": "A曹家堡T3或B中川T3候机区",
          "status": "这是用户选择不新增用餐，不代表机场餐食免费；登机时间和身体需要优先。",
          "sourceUrls": [],
          "routes": [
            "a",
            "b"
          ]
        }
      ]
    },
    {
      "id": "water-snacks",
      "date": "全程",
      "title": "水与零食：保留随车补给",
      "baselineBudget": 40,
      "selectionNote": "只算额外采购；酒店提供的瓶装水不重复计费。若把零食并入某餐实付，另一处不要再记。",
      "options": [
        {
          "id": "supermarket",
          "name": "酒店附近正规超市/便利店",
          "dishes": [
            "饮水、面包或饼干少量",
            "水果按需，酒店热水装保温杯"
          ],
          "why": "出发前备少量，不为采购单独开远路。",
          "budgetMin": 30,
          "budgetMax": 50,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "西宁索菲特 附近 超市",
          "address": "武山所住酒店或西宁索菲特附近，按地图选实际营业门店",
          "status": "泛用补给方案，非已核特定店；商品价格、营业时间以现场为准。",
          "sourceUrls": [],
          "routes": [
            "a",
            "b"
          ]
        },
        {
          "id": "service-snacks",
          "name": "沿途服务区或机场便利店",
          "dishes": [
            "只买当天缺的水和简单食物",
            "保留票据，避免和正餐重复记账"
          ],
          "why": "路上确有需要时补齐，不为找超市驶离主路线。",
          "budgetMin": 40,
          "budgetMax": 70,
          "budgetLabel": "两人合计筹备估算，非已核菜单价；不含酒水和交通",
          "mapKeyword": "当前路线 服务区 便利店",
          "address": "实际停靠的服务区或航站楼内",
          "status": "泛用备选，具体门店当日营业待核；不宣称供应或固定价格。",
          "sourceUrls": [],
          "routes": [
            "a",
            "b"
          ]
        }
      ]
    }
  ]
};
