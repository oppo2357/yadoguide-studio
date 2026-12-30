/* YadoGuide Studio — Interactive Japanese Appliance Control SVG Panels
 * Live <text> Kanji (never rasterized), 5-language explanations (ja, en, zh-TW, zh-CN, ko).
 * Vermilion #B3261E is reserved strictly for hazard controls inside appliance diagrams:
 *   - Bath panel: 追いだき (Reheat — never press with an empty tub)
 *   - Washer-Dryer: 洗剤自動投入 (Auto-detergent — do not add extra detergent when lit)
 */

(function (globalScope) {
  'use strict';

  const APPLIANCE_LANGS = ['ja', 'en', 'zh-TW', 'zh-CN', 'ko'];

  const APPLIANCE_DATA = {
    bath: {
      id: 'bath',
      defaultControl: 'oidaki',
      title: {
        ja: '給湯器・お風呂パネル',
        en: 'Bath & Water Heater Panel',
        'zh-TW': '熱水器・浴室控制面板',
        'zh-CN': '热水器・浴室控制面板',
        ko: '보일러・욕실 제어 패널'
      },
      summary: {
        ja: '浴槽にお湯をためる・追いだき・シャワー温度調整を行う壁付けパネルです。',
        en: 'Wall-mounted control panel for hot shower water, auto bath fill, and reheating.',
        'zh-TW': '壁掛式控制面板，用於調整淋浴水溫、自動放熱水與加熱保溫。',
        'zh-CN': '壁挂式控制面板，用于调整淋浴水温、自动放热水与加热保温。',
        ko: '샤워 온수 온도 조절, 욕조 자동 급수, 재가열을 조작하는 벽면 패널입니다.'
      },
      viewBox: '0 0 360 220',
      displayText: '40℃  ふろ 41℃',
      controls: [
        {
          id: 'power',
          kanji: '運転',
          x: 20, y: 24, w: 68, h: 46,
          hazard: false,
          label: {
            ja: '電源（運転 入/切）',
            en: 'Main Power (On / Off)',
            'zh-TW': '總電源（開 / 關）',
            'zh-CN': '总电源（开 / 关）',
            ko: '전원 (켜기 / 끄기)'
          },
          desc: {
            ja: 'お湯を使う前に電源が入っているか確認してください。ランプ点灯で給湯可能です。',
            en: 'Turn this ON before using the shower or bath. Hot water flows only when the panel is powered on.',
            'zh-TW': '使用熱水或淋浴前請先開啟此電源。螢幕亮起時才會有熱水。',
            'zh-CN': '使用热水或淋浴前请先开启此电源。屏幕亮起时才会有热水。',
            ko: '샤워나 목욕 전에 이 전원 버튼을 켜 주세요. 화면이 켜져 있어야 온수가 나옵니다.'
          }
        },
        {
          id: 'auto_fill',
          kanji: 'ふろ自動',
          x: 20, y: 84, w: 102, h: 52,
          hazard: false,
          label: {
            ja: '自動お湯はり・保温',
            en: 'Auto Bath Fill & Keep Warm',
            'zh-TW': '自動放水並保溫',
            'zh-CN': '自动放水并保温',
            ko: '욕조 자동 급수 및 보온'
          },
          desc: {
            ja: '必ず浴槽の排水栓を閉めてから押してください。設定量まで自動で給湯し、完了すると音で知らせます。',
            en: 'Close the bathtub drain plug first, then press once. The tub fills to the preset level and chimes when ready.',
            'zh-TW': '請務必先蓋上浴缸排水塞再按此鍵。系統會自動放水至設定水位並在完成時提示。',
            'zh-CN': '请务必先盖上浴缸排水塞再按此键。系统会自动放水至设定水位并在完成时提示。',
            ko: '반드시 욕조 배수 마개를 닫은 뒤 눌러 주세요. 설정된 수위까지 자동으로 물을 채우고 완료되면 알림음이 울립니다.'
          }
        },
        {
          id: 'oidaki',
          kanji: '追いだき',
          x: 132, y: 84, w: 102, h: 52,
          hazard: true,
          label: {
            ja: '追いだき（空だき厳禁）',
            en: 'Reheat Bath Water — Hazard',
            'zh-TW': '重新加熱（嚴禁空燒）',
            'zh-CN': '重新加热（严禁空烧）',
            ko: '재가열 (빈 욕조 작동 금지)'
          },
          desc: {
            ja: '【注意】浴槽が空のまま絶対に押さないでください。循環口の上までお湯がある状態でのみ温め直します。',
            en: 'WARNING: Never press this with an empty tub. Only use when bath water covers the circular wall inlet.',
            'zh-TW': '【注意】浴缸無水時絕對不可按此鍵。僅能在水位高於浴缸壁循環口時用來重新加熱。',
            'zh-CN': '【注意】浴缸无水时绝对不可按此键。仅能在水位高于浴缸壁循环口时用来重新加热。',
            ko: '【주의】욕조가 비어 있을 때는 절대 누르지 마세요. 욕조 벽면 순환구 위까지 물이 차 있을 때만 재가열합니다.'
          }
        },
        {
          id: 'temp',
          kanji: '給湯温度 ▲▼',
          x: 244, y: 84, w: 96, h: 52,
          hazard: false,
          label: {
            ja: 'シャワー・蛇口の温度調整',
            en: 'Shower & Tap Water Temperature',
            'zh-TW': '淋浴與水龍頭水溫調整',
            'zh-CN': '淋浴与水龙头水温调整',
            ko: '샤워 및 수도 온수 온도 조절'
          },
          desc: {
            ja: '▲/▼でシャワーと蛇口の温度を1℃単位で変更します（標準おすすめ：40〜42℃）。',
            en: 'Adjust hot water temperature with Up/Down arrows. Recommended setting for showers is 40–42°C.',
            'zh-TW': '使用 ▲/▼ 鍵調整淋浴與水龍頭水溫，一般建議設定在 40〜42°C。',
            'zh-CN': '使用 ▲/▼ 键调整淋浴与水龙头水温，一般建议设定在 40〜42°C。',
            ko: '▲/▼ 버튼으로 샤워기와 수도의 온수 온도를 조절합니다. 권장 온도는 40~42℃입니다.'
          }
        },
        {
          id: 'call',
          kanji: '通話',
          x: 20, y: 150, w: 152, h: 46,
          hazard: false,
          label: {
            ja: '室内インターホン（フロント直通ではありません）',
            en: 'Room Intercom (Not Front Desk)',
            'zh-TW': '室內對講機（非聯繫櫃檯）',
            'zh-CN': '室内对讲机（非联系前台）',
            ko: '실내 인터폰 (프런트 연결 아님)'
          },
          desc: {
            ja: 'キッチン側パネルと浴室間の通話用です。緊急時やスタッフへの連絡には使えません。',
            en: 'Calls between the bathroom and the kitchen panel inside this unit. It does not connect to staff or emergency services.',
            'zh-TW': '僅供浴室與廚房面板之間通話使用，無法聯繫管理人員或緊急救援。',
            'zh-CN': '仅供浴室与厨房面板之间通话使用，无法联系管理人员或紧急救援。',
            ko: '욕실과 주방 패널 간의 실내 통화 버튼입니다. 숙소 관리자나 긴급 전화로 연결되지 않습니다.'
          }
        },
        {
          id: 'priority',
          kanji: '優先',
          x: 184, y: 150, w: 156, h: 46,
          hazard: false,
          label: {
            ja: '温度変更の優先切り替え',
            en: 'Panel Temperature Control Priority',
            'zh-TW': '面板溫控優先權切換',
            'zh-CN': '面板温控优先权切换',
            ko: '패널 온도 조작 우선권 전환'
          },
          desc: {
            ja: '浴室パネルから温度を変更できない場合は「優先」を押してランプを点灯させてください。',
            en: 'If temperature buttons do not respond, press this once to switch control priority to this panel.',
            'zh-TW': '若無法在此面板調整溫度，請按一次「優先」將控制權切換至本面板。',
            'zh-CN': '若无法在此面板调整温度，请按一次「优先」将控制权切换至本面板。',
            ko: '온도 버튼이 반응하지 않으면 이 버튼을 한 번 눌러 현재 패널로 제어 권한을 전환하세요.'
          }
        }
      ]
    },

    ac: {
      id: 'ac',
      defaultControl: 'cool',
      title: {
        ja: 'エアコンリモコン',
        en: 'Air Conditioner Remote',
        'zh-TW': '冷暖氣遙控器',
        'zh-CN': '空调遥控器',
        ko: '에어컨 리모컨'
      },
      summary: {
        ja: '冷房・暖房・除湿・送風の切り替えと温度調整を行います。',
        en: 'Controls Cool, Heat, Dry, Fan modes, temperature, and airflow speed.',
        'zh-TW': '可切換冷氣、暖氣、除濕、送風模式並調整溫度與風量。',
        'zh-CN': '可切换制冷、制热、除湿、送风模式并调整温度与风量。',
        ko: '냉방, 난방, 제습, 송풍 모드 전환 및 온도・풍량을 조절합니다.'
      },
      viewBox: '0 0 360 220',
      displayText: '冷房  25℃  風量自動',
      controls: [
        {
          id: 'ac_power',
          kanji: '運転/停止',
          x: 20, y: 24, w: 96, h: 46,
          hazard: false,
          label: {
            ja: '電源（運転 / 停止）',
            en: 'Power (Start / Stop)',
            'zh-TW': '電源（啟動 / 停止）',
            'zh-CN': '电源（启动 / 停止）',
            ko: '전원 (작동 / 정지)'
          },
          desc: {
            ja: '室内機に向けて押してください。外出時は停止にご協力ください。',
            en: 'Point the remote at the AC unit and press to turn ON or OFF. Please turn off when going out.',
            'zh-TW': '請對準室內機按下以開關機。外出時請關閉電源以節約能源。',
            'zh-CN': '请对准室内机按下以开关机。外出时请关闭电源以节约能源。',
            ko: '실내기를 향해 눌러 전원을 켜고 끕니다. 외출 시 전원을 꺼 주세요.'
          }
        },
        {
          id: 'cool',
          kanji: '冷房',
          x: 20, y: 84, w: 74, h: 50,
          hazard: false,
          label: {
            ja: '冷房（夏向け）',
            en: 'Cool (Air Conditioning)',
            'zh-TW': '冷氣模式',
            'zh-CN': '制冷模式',
            ko: '냉방 모드'
          },
          desc: {
            ja: '室内を冷やします。設定温度が室温より高いと冷風が出ません。',
            en: 'Cools the room. Set the target temperature lower than the current room temperature.',
            'zh-TW': '降低室溫。若設定溫度高於目前室溫，將不會吹出冷風。',
            'zh-CN': '降低室温。若设定温度高于当前室温，将不会吹出冷风。',
            ko: '실내를 시원하게 합니다. 설정 온도가 현재 실내 온도보다 낮아야 찬 바람이 나옵니다.'
          }
        },
        {
          id: 'heat',
          kanji: '暖房',
          x: 102, y: 84, w: 74, h: 50,
          hazard: false,
          label: {
            ja: '暖房（冬向け）',
            en: 'Heat (Warming)',
            'zh-TW': '暖氣模式',
            'zh-CN': '制热模式',
            ko: '난방 모드'
          },
          desc: {
            ja: '室内を暖めます。温風が出るまで予熱のため3〜5分ほどかかります。',
            en: 'Warms the room. Preheating takes 3–5 minutes before warm air begins blowing—no need to press repeatedly.',
            'zh-TW': '提高室溫。啟動後需預熱約 3 至 5 分鐘才會吹出暖風，請稍候勿重複按鍵。',
            'zh-CN': '提高室温。启动后需预热约 3 至 5 分钟才会吹出暖风，请稍候勿重复按键。',
            ko: '실내를 따뜻하게 합니다. 예열로 인해 따뜻한 바람이 나오기까지 3~5분 정도 걸릴 수 있습니다.'
          }
        },
        {
          id: 'dry',
          kanji: '除湿',
          x: 184, y: 84, w: 74, h: 50,
          hazard: false,
          label: {
            ja: '除湿（ドライ）',
            en: 'Dry (Dehumidify)',
            'zh-TW': '除濕模式',
            'zh-CN': '除湿模式',
            ko: '제습 모드'
          },
          desc: {
            ja: '梅雨や湿気が多い日に、弱めの風で湿度を下げます。',
            en: 'Removes humidity on rainy or muggy days using gentle airflow.',
            'zh-TW': '在雨天或潮濕時以弱風降低室內濕度。',
            'zh-CN': '在雨天或潮湿时以弱风降低室内湿度。',
            ko: '비 오는 날이나 습도가 높을 때 약한 바람으로 습기를 제거합니다.'
          }
        },
        {
          id: 'fan',
          kanji: '送風',
          x: 266, y: 84, w: 74, h: 50,
          hazard: false,
          label: {
            ja: '送風（冷暖房なし）',
            en: 'Fan Only (No Cooling / Heating)',
            'zh-TW': '送風（僅循環空氣）',
            'zh-CN': '送风（仅循环空气）',
            ko: '송풍 (냉난방 없음)'
          },
          desc: {
            ja: '空気を循環させるだけで、部屋を冷やしたり暖めたりはしません。',
            en: 'Circulates room air without cooling or heating.',
            'zh-TW': '僅循環室內空氣，不具備冷氣或暖氣效果。',
            'zh-CN': '仅循环室内空气，不具备制冷或制热效果。',
            ko: '실내 공기만 순환시키며 냉방이나 난방은 작동하지 않습니다.'
          }
        },
        {
          id: 'ac_temp',
          kanji: '温度 ▲▼',
          x: 20, y: 148, w: 156, h: 48,
          hazard: false,
          label: {
            ja: '設定温度の調整',
            en: 'Temperature Up / Down',
            'zh-TW': '設定溫度調整',
            'zh-CN': '设定温度调整',
            ko: '설정 온도 조절'
          },
          desc: {
            ja: '▲で温度を上げ、▼で下げます（冷房24〜26℃、暖房20〜22℃が目安です）。',
            en: 'Raise or lower the target temperature. Typical comfort range: 24–26°C for Cool, 20–22°C for Heat.',
            'zh-TW': '按 ▲ 調高溫度、▼ 調低溫度（建議冷氣 24〜26°C、暖氣 20〜22°C）。',
            'zh-CN': '按 ▲ 调高温度、▼ 调低温度（建议制冷 24〜26°C、制热 20〜22°C）。',
            ko: '▲로 온도를 올리고 ▼로 내립니다 (권장: 냉방 24~26℃, 난방 20~22℃).'
          }
        },
        {
          id: 'airflow',
          kanji: '風量',
          x: 184, y: 148, w: 156, h: 48,
          hazard: false,
          label: {
            ja: '風量切り替え（自動・弱・中・強）',
            en: 'Fan Speed (Auto / Low / Med / High)',
            'zh-TW': '風量切換（自動・弱・中・強）',
            'zh-CN': '风量切换（自动・弱・中・强）',
            ko: '풍량 조절 (자동・약・중・강)'
          },
          desc: {
            ja: '押すたびに「自動 → 弱 → 中 → 強」と切り替わります。就寝時は「自動」または「弱」が静かです。',
            en: 'Cycles through Auto, Low, Medium, and High airflow. Choose Auto or Low at night for quieter operation.',
            'zh-TW': '每按一次會循環切換「自動・弱・中・強」。睡眠時建議選擇「自動」或「弱」。',
            'zh-CN': '每按一次会循环切换「自动・弱・中・强」。睡眠时建议选择「自动」或「弱」。',
            ko: '누를 때마다 자동・약・중・강 순서로 바뀝니다. 취침 시에는 자동이나 약풍이 조용합니다.'
          }
        }
      ]
    },

    washer: {
      id: 'washer',
      defaultControl: 'auto_detergent',
      title: {
        ja: 'ドラム式洗濯乾燥機',
        en: 'Washer-Dryer Control Panel',
        'zh-TW': '滾筒洗脫烘衣機面板',
        'zh-CN': '滚筒洗烘一体机面板',
        ko: '드럼 세탁건조기 패널'
      },
      summary: {
        ja: '洗濯・乾燥コースの選択と、洗剤自動投入の注意点を確認できます。',
        en: 'Select wash/dry modes and check the auto-detergent indicator before starting.',
        'zh-TW': '選擇洗衣或烘乾行程，並於啟動前確認洗劑自動投入狀態。',
        'zh-CN': '选择洗衣或烘干程序，并在启动前确认洗涤剂自动投放状态。',
        ko: '세탁・건조 코스 선택 및 세제 자동 투입 주의사항을 확인할 수 있습니다.'
      },
      viewBox: '0 0 360 220',
      displayText: '洗濯〜乾燥  残 125分',
      controls: [
        {
          id: 'w_power',
          kanji: '電源',
          x: 20, y: 24, w: 68, h: 46,
          hazard: false,
          label: {
            ja: '電源（入 / 切）',
            en: 'Power (On / Off)',
            'zh-TW': '電源（開 / 關）',
            'zh-CN': '电源（开 / 关）',
            ko: '전원 (켜기 / 끄기)'
          },
          desc: {
            ja: 'ドアをしっかり閉めてから電源を入れ、コースを選んでください。',
            en: 'Close the drum door firmly, press Power, then pick your course.',
            'zh-TW': '請確實關緊機門後開啟電源並選擇行程。',
            'zh-CN': '请确实关紧机门后开启电源并选择程序。',
            ko: '도어를 확실히 닫은 뒤 전원을 켜고 코스를 선택해 주세요.'
          }
        },
        {
          id: 'wash_only',
          kanji: '洗濯',
          x: 20, y: 84, w: 72, h: 50,
          hazard: false,
          label: {
            ja: '洗濯のみ（乾燥なし）',
            en: 'Wash Only (No Drying)',
            'zh-TW': '僅洗衣（不烘乾）',
            'zh-CN': '仅洗衣（不烘干）',
            ko: '세탁 단독 (건조 없음)'
          },
          desc: {
            ja: '洗い〜脱水まで行います（約40分）。縮みやすい衣類におすすめです。',
            en: 'Washes and spins only (~40 min). Best for fabrics that may shrink in heat.',
            'zh-TW': '僅執行洗滌與脫水（約 40 分鐘），適合容易縮水的衣物。',
            'zh-CN': '仅执行洗涤与脱水（约 40 分钟），适合容易缩水的衣物。',
            ko: '세탁과 탈수만 진행합니다(약 40분). 열에 줄어들기 쉬운 의류에 적합합니다.'
          }
        },
        {
          id: 'wash_dry',
          kanji: '洗濯〜乾燥',
          x: 100, y: 84, w: 92, h: 50,
          hazard: false,
          label: {
            ja: '洗濯から乾燥まで連続運転',
            en: 'Wash & Dry (Continuous)',
            'zh-TW': '洗衣至烘乾一次完成',
            'zh-CN': '洗烘一体连续运行',
            ko: '세탁에서 건조까지 연속 작동'
          },
          desc: {
            ja: '洗濯後に自動で乾燥まで進みます（約2〜3時間）。乾燥を併用するときは洗濯物をドラムの半分以下にしてください。',
            en: 'Washes and dries automatically (~2–3 hours). Fill the drum to half capacity or less so clothes dry completely.',
            'zh-TW': '洗完後自動烘乾（約 2 至 3 小時）。使用烘乾時衣物請勿超過滾筒一半，以免烘不乾。',
            'zh-CN': '洗完后自动烘干（约 2 至 3 小时）。使用烘干时衣物请勿超过滚筒一半，以免烘不干。',
            ko: '세탁 후 자동으로 건조까지 진행합니다(약 2~3시간). 건조 시 빨래 양을 드럼의 절반 이하로 넣어야 잘 마릅니다.'
          }
        },
        {
          id: 'dry_only',
          kanji: '乾燥',
          x: 200, y: 84, w: 64, h: 50,
          hazard: false,
          label: {
            ja: '乾燥のみ',
            en: 'Dry Only',
            'zh-TW': '僅烘乾',
            'zh-CN': '仅烘干',
            ko: '건조 단독'
          },
          desc: {
            ja: 'すでに脱水済みの衣類を乾かします。乾燥前に上部の乾燥フィルターのほこりを取り除くと効率的です。',
            en: 'Dries already spun laundry. Clear the top lint filter if clothes feel damp after a cycle.',
            'zh-TW': '烘乾已脫水的衣物。使用前若清理上方濾網棉絮，烘乾效果會更好。',
            'zh-CN': '烘干已脱水的衣物。使用前若清理上方滤网绒毛，烘干效果会更好。',
            ko: '이미 탈수된 빨래를 건조합니다. 상단 건조 필터의 먼지를 비우면 더 잘 마릅니다.'
          }
        },
        {
          id: 'w_start',
          kanji: 'スタート',
          x: 272, y: 84, w: 68, h: 50,
          hazard: false,
          label: {
            ja: 'スタート / 一時停止',
            en: 'Start / Pause',
            'zh-TW': '開始 / 暫停',
            'zh-CN': '开始 / 暂停',
            ko: '시작 / 일시정지'
          },
          desc: {
            ja: 'コースを選んだあと押すと運転を開始します。ドアロック解除には停止後1分ほどかかることがあります。',
            en: 'Press to start or pause the selected cycle. After pausing, wait ~1 minute for the door lock to release.',
            'zh-TW': '選擇行程後按此鍵啟動。暫停後可能需等待約 1 分鐘機門才會解鎖。',
            'zh-CN': '选择程序后按此键启动。暂停后可能需等待约 1 分钟机门才会解锁。',
            ko: '코스를 선택한 뒤 눌러 작동을 시작합니다. 일시정지 후 도어 잠금 해제까지 약 1분 걸릴 수 있습니다.'
          }
        },
        {
          id: 'auto_detergent',
          kanji: '洗剤自動投入',
          x: 20, y: 148, w: 162, h: 48,
          hazard: true,
          label: {
            ja: '洗剤自動投入（追加投入に注意）',
            en: 'Auto-Detergent Dispenser — Warning',
            'zh-TW': '洗劑自動投入（注意勿重複添加）',
            'zh-CN': '洗涤剂自动投放（注意勿重复添加）',
            ko: '세제 자동 투입 (추가 투입 주의)'
          },
          desc: {
            ja: '【注意】ランプが点灯している間は洗剤が自動で入ります。手動トレイやドラム内に洗剤・ジェルボールを追加しないでください（泡あふれ・故障の原因になります）。',
            en: 'WARNING: When this indicator is lit, liquid detergent is dispensed automatically. Do NOT add extra soap or laundry pods to the drum or tray (causes overflow/errors).',
            'zh-TW': '【注意】此燈號亮起時會自動投入洗劑。請勿再向滾筒或投入口加入洗衣精或洗衣球，以免泡沫溢出導致故障。',
            'zh-CN': '【注意】此灯亮起时会自动投放洗涤剂。请勿再向滚筒或投放口加入洗衣液或洗衣凝珠，以免泡沫溢出导致故障。',
            ko: '【주의】표시등이 켜져 있으면 세제가 자동으로 투입됩니다. 세제나 캡슐 세제를 추가로 넣지 마세요(거품 넘침 및 고장 원인).'
          }
        },
        {
          id: 'child_lock',
          kanji: 'チャイルドロック',
          x: 192, y: 148, w: 148, h: 48,
          hazard: false,
          label: {
            ja: 'チャイルドロック（3秒長押し）',
            en: 'Child Lock (Hold 3 Seconds)',
            'zh-TW': '兒童安全鎖（長按 3 秒）',
            'zh-CN': '儿童安全锁（长按 3 秒）',
            ko: '어린이 보호 잠금 (3초 길게 누름)'
          },
          desc: {
            ja: '鍵マークが表示されてボタンやドアが動かないときは、このボタンを3秒間長押しして解除してください。',
            en: 'If a lock icon appears and buttons do not respond, press and hold this button for 3 seconds to unlock.',
            'zh-TW': '若螢幕出現鎖頭圖示導致無法操作或開門，請長按此鍵 3 秒解除鎖定。',
            'zh-CN': '若屏幕出现锁头图标导致无法操作或开门，请长按此键 3 秒解除锁定。',
            ko: '자물쇠 표시가 떠서 버튼이나 문이 열리지 않을 때 이 버튼을 3초간 길게 눌러 해제하세요.'
          }
        }
      ]
    },

    washlet: {
      id: 'washlet',
      defaultControl: 'stop',
      title: {
        ja: '温水洗浄便座（ウォシュレット）',
        en: 'Washlet / Bidet Toilet Panel',
        'zh-TW': '免治馬桶控制面板',
        'zh-CN': '智能马桶控制面板',
        ko: '비데 화장실 제어 패널'
      },
      summary: {
        ja: '洗浄・停止・水勢・流水音・流すボタンの位置を確認できます。',
        en: 'Shows Stop, Rear Wash, Bidet, Water Pressure, Privacy Sound, and Flush buttons.',
        'zh-TW': '顯示停止、臀部洗淨、女性洗淨、水壓調整、流水音與沖水按鍵位置。',
        'zh-CN': '显示停止、臀部洗净、女性洗净、水压调节、流水音与冲水按键位置。',
        ko: '정지, 세정, 비데, 수압, 매너음, 물내림 버튼 위치를 확인할 수 있습니다.'
      },
      viewBox: '0 0 360 220',
      controls: [
        {
          id: 'stop',
          kanji: '止',
          x: 20, y: 24, w: 72, h: 52,
          hazard: false,
          label: {
            ja: '止（すべての洗浄を停止）',
            en: 'Stop (Stops Water Spray Immediately)',
            'zh-TW': '停止（立即停止所有噴水）',
            'zh-CN': '停止（立即停止所有喷水）',
            ko: '정지 (모든 물 분사 즉시 중단)'
          },
          desc: {
            ja: 'おしり洗浄・ビデをすぐに止めます。最初にこのボタンの位置を覚えておくと安心です。',
            en: 'Stops rear wash or bidet spray immediately. Locate this button first before trying other controls.',
            'zh-TW': '立即停止臀部洗淨或女性洗淨噴水。建議使用前先確認此按鍵位置。',
            'zh-CN': '立即停止臀部洗净或女性洗净喷水。建议操作前先确认此按键位置。',
            ko: '세정이나 비데 분사를 즉시 멈춥니다. 사용 전에 이 버튼 위치부터 확인해 두세요.'
          }
        },
        {
          id: 'oshiri',
          kanji: 'おしり',
          x: 102, y: 24, w: 112, h: 52,
          hazard: false,
          label: {
            ja: 'おしり洗浄',
            en: 'Rear Wash',
            'zh-TW': '臀部洗淨',
            'zh-CN': '臀部洗净',
            ko: '세정 (뒤쪽 세척)'
          },
          desc: {
            ja: '温水でおしりを洗浄します。座っていないとセンサーが働き噴射されません。',
            en: 'Warm rear water wash. Works only while seated on the toilet seat sensor.',
            'zh-TW': '以溫水洗淨臀部。需坐於馬桶座感應區上才會啟動噴水。',
            'zh-CN': '以温水洗净臀部。需坐于马桶座感应区上才会启动喷水。',
            ko: '온수로 뒤쪽을 세척합니다. 변좌 센서에 앉아 있어야 작동합니다.'
          }
        },
        {
          id: 'bidet',
          kanji: 'ビデ',
          x: 224, y: 24, w: 116, h: 52,
          hazard: false,
          label: {
            ja: 'ビデ（女性用洗浄）',
            en: 'Bidet (Front Wash)',
            'zh-TW': '女性洗淨（柔和噴水）',
            'zh-CN': '妇洗（柔和喷水）',
            ko: '비데 (여성용 부드러운 세정)'
          },
          desc: {
            ja: 'やわらかい水流で前方から洗浄します。',
            en: 'Gentle warm front wash spray.',
            'zh-TW': '以較柔和的溫水水流進行前方洗淨。',
            'zh-CN': '以较柔和的温水水流进行前方洗净。',
            ko: '부드러운 온수 물줄기로 앞쪽을 세척합니다.'
          }
        },
        {
          id: 'pressure',
          kanji: '水勢 − ＋',
          x: 20, y: 92, w: 156, h: 48,
          hazard: false,
          label: {
            ja: '水勢の調整（弱 − / 強 ＋）',
            en: 'Water Pressure (Softer − / Stronger ＋)',
            'zh-TW': '水壓強弱調整（弱 − / 強 ＋）',
            'zh-CN': '水压强弱调节（弱 − / 强 ＋）',
            ko: '수압 조절 (약하게 − / 강하게 ＋)'
          },
          desc: {
            ja: '洗浄中に −（弱く）または ＋（強く）で水の勢いを調整できます。',
            en: 'Adjust spray strength while washing: press − for gentler pressure or ＋ for stronger pressure.',
            'zh-TW': '洗淨中可按 − 減弱水壓，或按 ＋ 增強水壓。',
            'zh-CN': '洗净中可按 − 减弱水压，或按 ＋ 增强水压。',
            ko: '세정 중 − 버튼으로 약하게, ＋ 버튼으로 강하게 수압을 조절합니다.'
          }
        },
        {
          id: 'otohime',
          kanji: '音姫・流水音',
          x: 184, y: 92, w: 156, h: 48,
          hazard: false,
          label: {
            ja: '擬音装置（水は流れません）',
            en: 'Privacy Sound (No Water Used)',
            'zh-TW': '流水遮蓋音（不會沖水）',
            'zh-CN': '流水遮盖音（不会冲水）',
            ko: '매너음 (물소리만 재생)'
          },
          desc: {
            ja: '流水音だけを約25秒間再生します。トイレの水を流すボタンではありません。',
            en: 'Plays a flushing sound for privacy without actually flushing water.',
            'zh-TW': '僅播放約 25 秒的流水聲作為遮蓋音，不會真的沖水。',
            'zh-CN': '仅播放约 25 秒的流水声作为遮盖音，不会真的冲水。',
            ko: '약 25초간 물소리만 재생하며 실제로 변기 물이 내려가지는 않습니다.'
          }
        },
        {
          id: 'flush',
          kanji: '流す 大 / 小',
          x: 20, y: 154, w: 320, h: 44,
          hazard: false,
          label: {
            ja: '水を流す（大 / 小）',
            en: 'Flush Toilet (Large 大 / Small 小)',
            'zh-TW': '沖水（大沖 大 / 小沖 小）',
            'zh-CN': '冲水（大冲 大 / 小冲 小）',
            ko: '물 내림 (대 大 / 소 小)'
          },
          desc: {
            ja: 'トイレットペーパー以外は絶対に流さないでください（ティッシュ・おしりふき・生理用品はゴミ箱へ）。',
            en: 'Press 大 (Large) or 小 (Small) to flush. Only flush toilet paper—put tissues, wipes, and sanitary items in the trash bin.',
            'zh-TW': '按「大」或「小」沖水。除了捲筒衛生紙外，請勿將面紙、濕紙巾或衛生用品丟入馬桶。',
            'zh-CN': '按「大」或「小」冲水。除了卷筒卫生纸外，请勿将纸巾、湿巾或卫生用品丢入马桶。',
            ko: '大(대) 또는 小(소)를 눌러 물을 내립니다. 화장실 휴지 외에 물티슈・티슈・위생용품은 변기에 버리지 마세요.'
          }
        }
      ]
    }
  };

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toHtmlLang(code) {
    if (code === 'zh-TW') return 'zh-Hant';
    if (code === 'zh-CN') return 'zh-Hans';
    if (code === 'ko') return 'ko';
    if (code === 'en') return 'en';
    return 'ja';
  }

  function buildApplianceSvg(appliance, selectedId, lang) {
    const hasDisplayTopRight = appliance.id === 'bath' || appliance.id === 'ac' || appliance.id === 'washer';
    let displayRect = '';

    if (hasDisplayTopRight) {
      const dx = appliance.id === 'ac' ? 128 : 98;
      const dw = appliance.id === 'ac' ? 212 : 242;
      displayRect =
        '<rect x="' + dx + '" y="24" width="' + dw + '" height="46" rx="3" fill="#E4E0D6" stroke="#151514" stroke-width="1" />' +
        '<text x="' + (dx + 12) + '" y="52" fill="#151514" font-size="14" font-weight="700" font-family="BIZ UDPGothic, sans-serif">' +
        escapeHtml(appliance.displayText) + '</text>';
    }

    const controlNodes = appliance.controls.map(function (ctrl) {
      const isSelected = ctrl.id === selectedId;
      const fill = isSelected
        ? (ctrl.hazard ? '#B3261E' : '#151514')
        : '#FFFFFF';
      const stroke = ctrl.hazard
        ? '#B3261E'
        : (isSelected ? '#151514' : '#8C877D');
      const strokeWidth = (ctrl.hazard || isSelected) ? '2' : '1';
      const textFill = isSelected
        ? '#FFFFFF'
        : (ctrl.hazard ? '#B3261E' : '#151514');
      const cx = ctrl.x + ctrl.w / 2;
      const cy = ctrl.y + ctrl.h / 2 + 5;
      const fontSize = ctrl.kanji.length >= 7 ? 12 : 13.5;

      const hazardCorner = ctrl.hazard
        ? '<rect x="' + (ctrl.x + ctrl.w - 16) + '" y="' + (ctrl.y + 4) + '" width="12" height="12" rx="2" fill="' + (isSelected ? '#FFFFFF' : '#B3261E') + '" />' +
          '<text x="' + (ctrl.x + ctrl.w - 10) + '" y="' + (ctrl.y + 13.5) + '" text-anchor="middle" fill="' + (isSelected ? '#B3261E' : '#FFFFFF') + '" font-size="10" font-weight="700" font-family="BIZ UDPGothic, sans-serif">!</text>'
        : '';

      const ariaDesc = ctrl.label[lang] || ctrl.label.en || ctrl.kanji;

      return (
        '<g class="appliance-btn-node" role="button" tabindex="0" data-control-id="' + ctrl.id + '" data-control-source="svg" ' +
        'aria-label="' + escapeHtml(ctrl.kanji + ' ' + ariaDesc) + '" aria-pressed="' + (isSelected ? 'true' : 'false') + '">' +
        '<rect x="' + ctrl.x + '" y="' + ctrl.y + '" width="' + ctrl.w + '" height="' + ctrl.h + '" rx="4" ' +
        'fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + strokeWidth + '" />' +
        hazardCorner +
        '<text x="' + cx + '" y="' + cy + '" text-anchor="middle" fill="' + textFill + '" ' +
        'font-size="' + fontSize + '" font-weight="700" font-family="BIZ UDPGothic, sans-serif">' +
        escapeHtml(ctrl.kanji) + '</text>' +
        '</g>'
      );
    }).join('');

    const svgTitle = appliance.title[lang] || appliance.title.en || appliance.title.ja;

    return (
      '<svg class="appliance-svg" viewBox="' + appliance.viewBox + '" role="group" aria-label="' + escapeHtml(svgTitle) + '">' +
      '<rect x="4" y="4" width="352" height="212" rx="4" fill="#F3EFE7" stroke="#151514" stroke-width="1.5" />' +
      displayRect +
      controlNodes +
      '</svg>'
    );
  }

  function renderWidget(container, options) {
    if (!container) return;
    const applianceId = (options && options.applianceId && APPLIANCE_DATA[options.applianceId]) ? options.applianceId : 'bath';
    const lang = (options && options.lang && APPLIANCE_LANGS.indexOf(options.lang) !== -1) ? options.lang : 'ja';
    const compact = Boolean(options && options.compact);
    const showKeyList = !(options && options.showKeyList === false);
    const appliance = APPLIANCE_DATA[applianceId];
    let selectedId = (options && options.selectedControlId) || appliance.defaultControl;
    const exists = appliance.controls.some(function (c) { return c.id === selectedId; });
    if (!exists) selectedId = appliance.defaultControl;

    const selectedCtrl = appliance.controls.find(function (c) { return c.id === selectedId; });

    const keyButtonsHtml = appliance.controls.map(function (ctrl) {
      const pressed = ctrl.id === selectedId ? 'true' : 'false';
      const hazardClass = ctrl.hazard ? ' is-hazard-key' : '';
      return (
        '<button type="button" class="appliance-key-btn' + hazardClass + '" data-control-id="' + ctrl.id + '" data-control-source="key" aria-pressed="' + pressed + '">' +
        escapeHtml(ctrl.kanji) +
        '</button>'
      );
    }).join('');

    const detailClass = selectedCtrl.hazard ? 'appliance-detail is-hazard' : 'appliance-detail';
    const descClass = selectedCtrl.hazard ? 'appliance-detail-desc appliance-hazard-text' : 'appliance-detail-desc';

    /* When the label already starts with the button name (Japanese), show it once */
    const detailLabel = selectedCtrl.label[lang] || selectedCtrl.label.en;
    const detailHead = detailLabel.indexOf(selectedCtrl.kanji) === 0
      ? '<div class="appliance-detail-kanji">' + escapeHtml(detailLabel) + '</div>'
      : '<div class="appliance-detail-kanji">' + escapeHtml(selectedCtrl.kanji) + '</div>' +
        '<div class="appliance-detail-label">' + escapeHtml(detailLabel) + '</div>';

    const keyListBlock = showKeyList
      ? ('<div class="appliance-key-list" role="group" aria-label="' + escapeHtml(appliance.title[lang] || appliance.title.en) + '">' + keyButtonsHtml + '</div>')
      : '';

    container.innerHTML =
      '<div class="appliance-widget" lang="' + toHtmlLang(lang) + '">' +
        '<div class="appliance-layout' + (compact ? ' compact' : '') + '">' +
          '<div class="appliance-svg-frame">' +
            buildApplianceSvg(appliance, selectedId, lang) +
          '</div>' +
          '<div class="' + detailClass + '" aria-live="polite">' +
            detailHead +
            '<p class="' + descClass + '">' + escapeHtml(selectedCtrl.desc[lang] || selectedCtrl.desc.en) + '</p>' +
          '</div>' +
        '</div>' +
        keyListBlock +
      '</div>';

    if (options && options.restoreFocus) {
      const selector = '[data-control-id="' + selectedId + '"][data-control-source="' + options.restoreFocus + '"]';
      const focusTarget = container.querySelector(selector);
      if (focusTarget && typeof focusTarget.focus === 'function') {
        focusTarget.focus();
      }
    }

    function selectControl(nextControlId, sourceType) {
      if (typeof options.onSelectControl === 'function') {
        options.onSelectControl(nextControlId);
      }
      renderWidget(container, {
        applianceId: applianceId,
        lang: lang,
        compact: compact,
        showKeyList: showKeyList,
        selectedControlId: nextControlId,
        restoreFocus: sourceType,
        onSelectControl: options.onSelectControl
      });
    }

    container.querySelectorAll('[data-control-id]').forEach(function (node) {
      node.addEventListener('click', function () {
        selectControl(node.getAttribute('data-control-id'), node.getAttribute('data-control-source'));
      });
      node.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectControl(node.getAttribute('data-control-id'), node.getAttribute('data-control-source'));
        }
      });
    });
  }

  /* Deterministic 21x21 sample QR matrix SVG (offline, zero external image requests) */
  function renderSampleQrSvg(className, ariaLabel) {
    const matrix = [
      '111111101010101111111',
      '100000100101001000001',
      '101110101110101011101',
      '101110100011001011101',
      '101110101010101011101',
      '100000100100101000001',
      '111111101010101111111',
      '000000001101000000000',
      '101101110010110110101',
      '010010001101001001010',
      '110101110100110111011',
      '001010001011001000100',
      '101101101101101101101',
      '000000001001010010010',
      '111111100110101101011',
      '100000101011001010100',
      '101110101100110111011',
      '101110100011001001101',
      '101110101010110110010',
      '100000100101001001101',
      '111111101011010110111'
    ];
    let rects = '';
    for (let r = 0; r < matrix.length; r += 1) {
      for (let c = 0; c < matrix[r].length; c += 1) {
        if (matrix[r][c] === '1') {
          rects += '<rect x="' + (c + 2) + '" y="' + (r + 2) + '" width="1" height="1" fill="#151514" />';
        }
      }
    }
    return (
      '<svg class="' + escapeHtml(className || 'a4-qr-svg') + '" viewBox="0 0 25 25" role="img" aria-label="' + escapeHtml(ariaLabel || 'Sample QR Code') + '">' +
      '<rect x="0" y="0" width="25" height="25" fill="#FFFFFF" />' +
      rects +
      '</svg>'
    );
  }

  const api = {
    APPLIANCE_LANGS: APPLIANCE_LANGS,
    APPLIANCE_DATA: APPLIANCE_DATA,
    renderWidget: renderWidget,
    renderSampleQrSvg: renderSampleQrSvg
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    globalScope.YadoAppliances = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
