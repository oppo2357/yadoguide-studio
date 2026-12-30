/* YadoGuide Studio — Free 4-Language Guest Reply Template Utility
 * Scenarios: bath, ac, washer, luggage, rules, latecheckout, taxfree, review
 * Languages: English (en), Traditional Chinese / Taiwan (zh-TW), Simplified Chinese (zh-CN), Korean (ko) + live JA back-translation.
 * Zero bracket leaks: optional blank fields omit their sentence/clause cleanly.
 */

(function (globalScope) {
  'use strict';

  const LANGS = [
    { id: 'en', label: 'English', htmlLang: 'en' },
    { id: 'zh-TW', label: '繁體中文', htmlLang: 'zh-Hant' },
    { id: 'zh-CN', label: '简体中文', htmlLang: 'zh-Hans' },
    { id: 'ko', label: '한국어', htmlLang: 'ko' }
  ];

  const BRIDGES = {
    guide: {
      heading: '同じ質問に、毎回返信していませんか',
      body: '給湯器・エアコン・洗濯機・ごみ分別などの説明を、5言語の案内ページにまとめます。お客様は客室に置いたA4のQRポスターから読めます。',
      price: '1物件 19,800円（税込・買い切り・5物件以上割引あり）',
      detailLabel: '館内案内の内容を見る',
      detailHref: './minpaku-house-guide.html',
      quoteLabel: '見積もりを依頼する',
      quoteHref: './index.html?service=guide#quote-form'
    },
    taxfree: {
      heading: '免税の説明を、レジ横に置いておけます',
      body: '2026年11月開始のリファンド方式を、4言語のQRページとA4のレジ横POPで案内します。税込払い・預け荷物前の空港税関確認・90日期限を店頭で正確に伝えられます。',
      price: '1店舗 14,800円（税込・買い切り）',
      detailLabel: '免税POPの内容を見る',
      detailHref: './tax-free-2026-pop.html',
      quoteLabel: '見積もりを依頼する',
      quoteHref: './index.html?service=taxfree#quote-form'
    },
    review: {
      heading: '口コミの返信文を、自施設用に用意できます',
      body: '外国語口コミの傾向を言語・テーマ別に整理し、改善優先順位と自施設向けの多言語返信文例をまとめます。※評価の改善や口コミ削除を約束するものではありません。',
      price: '1施設 24,800円（税込・買い切り）',
      detailLabel: '口コミ分析の内容を見る',
      detailHref: './inbound-review-audit.html',
      quoteLabel: '見積もりを依頼する',
      quoteHref: './index.html?service=review#quote-form'
    }
  };

  function cleanVal(value) {
    return String(value || '').replace(/\s+/g, ' ').trim();
  }

  function joinParagraphs(list) {
    return list.filter(function (part) {
      return Boolean(part && String(part).trim());
    }).join('\n\n');
  }

  const SCENARIOS = [
    {
      id: 'bath',
      shortLabel: '給湯器・お湯が出ない／「追いだき」空だき注意',
      summary: '給湯パネルの電源確認、ふろ自動の手順、および空の浴槽での「追いだき」禁止を案内します。',
      bridgeKey: 'guide',
      hazardNote: '浴槽が空のまま「追いだき」を押すと、空だきによる故障や事故につながります。例文には、お湯が循環口より上にあるときだけ使うよう書いてあります。',
      controls: [
        {
          type: 'text',
          name: 'contact',
          label: 'スタッフ連絡先・対応時間（任意）',
          placeholder: '例：Ext. 9 / 090-xxxx-xxxx'
        }
      ],
      render: function (lang, values) {
        const contact = cleanVal(values.contact);

        if (lang === 'en') {
          return joinParagraphs([
            'Thank you for letting us know. For hot water in the shower or bathtub, please check that the wall water-heater panel is turned ON by pressing "運転" (Power) so the screen lights up. Recommended shower temperature is around 40–42°C.',
            'To fill the bathtub, close the drain plug first and press "ふろ自動" (Auto Fill). IMPORTANT: Never press "追いだき" (Reheat) when the bathtub is empty—only use it when water already covers the circular wall inlet.',
            contact ? ('If hot water still does not come out, please contact us at ' + contact + '.') : 'If hot water still does not come out after turning the panel on, please send us a message right away.'
          ]);
        }

        if (lang === 'zh-TW') {
          return joinParagraphs([
            '感謝您的通知。若淋浴或浴缸沒有熱水，請先確認牆面熱水器控制面板是否已開啟，請按下「運転」（總電源）讓螢幕亮起，一般淋浴建議設定在 40〜42°C。',
            '欲放熱水泡澡時，請務必先蓋緊浴缸排水塞，再按「ふろ自動」（自動放水）。重要提醒：浴缸無水時切勿按下「追いだき」（重新加熱），僅能在水位高於浴缸壁循環口時使用。',
            contact ? ('若開啟電源後仍無熱水，請透過以下方式聯繫我們：' + contact + '。') : '若開啟電源後仍無熱水，請隨時傳訊息告訴我們。'
          ]);
        }

        if (lang === 'zh-CN') {
          return joinParagraphs([
            '感谢您的告知。如淋浴或浴缸没有热水，请先确认墙面热水器面板是否已开机，请按下「運転」（总电源）使屏幕亮起，淋浴建议温度为 40〜42°C。',
            '需要放水泡澡时，请务必先盖好浴缸排水塞，再按「ふろ自動」（自动放水）。重要提示：浴缸无水时切勿按下「追いだき」（重新加热），仅可在水位高于浴缸壁循环口时使用。',
            contact ? ('如开机后仍无热水，请通过以下方式联系我们：' + contact + '。') : '如开机后仍无热水，请随时发消息告知我们。'
          ]);
        }

        if (lang === 'ko') {
          return joinParagraphs([
            '연락해 주셔서 감사합니다. 샤워기나 욕조에서 온수가 나오지 않을 때는 벽면 온수기 패널의 「運転」(전원) 버튼을 눌러 화면이 켜져 있는지 확인해 주세요. 샤워 권장 온도는 40~42℃입니다.',
            '욕조에 물을 받으실 때는 먼저 배수 마개를 닫고 「ふろ自動」(자동 급수) 버튼을 눌러 주세요. 중요 안내: 욕조가 비어 있을 때는 「追いだき」(재가열) 버튼을 절대 누르지 마세요. 욕조 벽면 순환구 위까지 물이 차 있을 때만 사용하실 수 있습니다.',
            contact ? ('전원을 켠 뒤에도 온수가 나오지 않으면 다음 연락처로 문의해 주세요: ' + contact + '.') : '전원을 켠 뒤에도 온수가 나오지 않으면 언제든 메시지로 알려 주세요.'
          ]);
        }

        return joinParagraphs([
          'ご連絡ありがとうございます。シャワーや浴槽のお湯が出ない場合は、壁の給湯器パネルの「運転」ボタンを押して画面が点灯しているかご確認ください（シャワーの目安温度は40〜42℃です）。',
          '浴槽にお湯をためる際は、先に排水栓を閉めてから「ふろ自動」を押してください。【重要】浴槽が空のまま「追いだき」ボタンは絶対に押さないでください（循環口の上までお湯がある状態でのみ使用します）。',
          contact ? ('電源を入れてもお湯が出ない場合は、' + contact + ' までご連絡ください。') : '電源を入れてもお湯が出ない場合は、すぐにメッセージでお知らせください。'
        ]);
      }
    },

    {
      id: 'ac',
      shortLabel: 'エアコンが暖まらない・冷えない（冷房／暖房切替）',
      summary: '冷房・暖房・除湿・送風の漢字表記と、冬場の予熱・霜取り一時停止を説明します。',
      bridgeKey: 'guide',
      controls: [
        {
          type: 'text',
          name: 'temp',
          label: 'おすすめ設定温度（任意）',
          placeholder: '例：22℃'
        }
      ],
      render: function (lang, values) {
        const temp = cleanVal(values.temp);

        if (lang === 'en') {
          return joinParagraphs([
            'Thank you for reaching out. Please check the mode shown on the air conditioner remote: "冷房" is Cool, "暖房" is Heat, "除湿" is Dry, and "送風" is Fan only (which does not heat or cool).',
            temp
              ? ('After selecting the desired mode, please try setting the temperature to around ' + temp + ' using the ▲/▼ buttons.')
              : 'After selecting the desired mode, please adjust the target temperature using the ▲/▼ buttons.',
            'When using Heat ("暖房") in colder weather, the unit normally pauses for 3–5 minutes to warm up or defrost before blowing warm air—this is normal operation. Please let us know if it still does not respond after 10 minutes.'
          ]);
        }

        if (lang === 'zh-TW') {
          return joinParagraphs([
            '感謝您的聯繫。請先確認冷暖氣遙控器螢幕顯示的模式：「冷房」為冷氣、「暖房」為暖氣、「除湿」為除濕、「送風」僅為送風（不會降溫或加溫）。',
            temp
              ? ('切換至所需模式後，請先使用 ▲/▼ 鍵將溫度設定在 ' + temp + ' 左右。')
              : '切換至所需模式後，請使用 ▲/▼ 鍵調整至合適的溫度。',
            '冬季使用暖氣（「暖房」）時，機器啟動預熱或自動除霜時會暫停送風約 3 至 5 分鐘，屬正常現象請稍候片刻。若超過 10 分鐘仍無反應，請再通知我們。'
          ]);
        }

        if (lang === 'zh-CN') {
          return joinParagraphs([
            '感谢您的联系。请先确认空调遥控器屏幕上显示的模式：「冷房」为制冷、「暖房」为制热、「除湿」为除湿、「送風」仅为送风（不会制冷或制热）。',
            temp
              ? ('切换到所需模式后，请先按 ▲/▼ 键将温度设定在 ' + temp + ' 左右。')
              : '切换到所需模式后，请按 ▲/▼ 键调节至合适温度。',
            '冬季使用制热（「暖房」）时，机器启动预热或自动化霜会暂停吹风约 3 至 5 分钟，属于正常现象，请稍等片刻。如超过 10 分钟仍无反应，请随时告知我们。'
          ]);
        }

        if (lang === 'ko') {
          return joinParagraphs([
            '문의해 주셔서 감사합니다. 에어컨 리모컨 화면의 운전 모드를 확인해 주세요. 「冷房」은 냉방, 「暖房」은 난방, 「除湿」은 제습, 「送風」은 송풍(냉난방 없음)입니다.',
            temp
              ? ('원하시는 모드를 선택한 뒤 ▲/▼ 버튼으로 설정 온도를 ' + temp + ' 정도로 맞춰 보시기 바랍니다.')
              : '원하시는 모드를 선택한 뒤 ▲/▼ 버튼으로 희망 온도를 조절해 주세요.',
            '겨울철 난방(「暖房」) 작동 시에는 예열이나 자동 제상(성에 제거)으로 인해 3~5분 정도 바람이 잠시 멈출 수 있으며 정상 작동입니다. 10분 후에도 반응이 없으면 다시 알려 주세요.'
          ]);
        }

        return joinParagraphs([
          'ご連絡ありがとうございます。エアコンリモコンの運転モードをご確認ください。「冷房」は冷やす、「暖房」は暖める、「除湿」はドライ、「送風」は空気循環のみ（冷暖房なし）です。',
          temp
            ? ('ご希望のモードを選んだあと、▲/▼ボタンで設定温度を ' + temp + ' 前後に合わせてみてください。')
            : 'ご希望のモードを選んだあと、▲/▼ボタンで設定温度を調整してください。',
          '冬場の「暖房」運転時は、予熱や霜取りのため3〜5分ほど送風が一時停止することがありますが故障ではありません。10分経っても動かない場合はお知らせください。'
        ]);
      }
    },

    {
      id: 'washer',
      shortLabel: '洗濯乾燥機の使い方（洗剤自動投入・乾燥容量）',
      summary: '洗剤自動投入の有無を切り替えて、洗濯〜乾燥のコース選択と乾燥容量の目安を案内します。',
      bridgeKey: 'guide',
      controls: [
        {
          type: 'toggle',
          name: 'autoDetergent',
          label: '洗剤の投入方式',
          options: [
            { value: 'auto', label: '洗剤自動投入あり' },
            { value: 'manual', label: '別途洗剤を用意' }
          ]
        }
      ],
      render: function (lang, values) {
        const isAuto = values.autoDetergent !== 'manual';

        if (lang === 'en') {
          return joinParagraphs([
            'To use the washer-dryer, close the door firmly, press "電源" (Power), select "洗濯" (Wash only) or "洗濯〜乾燥" (Wash & Dry), and press "スタート" (Start).',
            isAuto
              ? 'This machine dispenses detergent automatically when "洗剤自動投入" is lit. Please do NOT add extra liquid detergent or laundry pods to the drum or tray, as excess suds can cause errors.'
              : 'Please place the provided detergent into the detergent dispenser tray (or follow the pouch directions) before pressing "スタート" (Start).',
            'When using the drying function ("洗濯〜乾燥"), please keep laundry to about half the drum capacity so clothes dry thoroughly (roughly 2–3 hours).'
          ]);
        }

        if (lang === 'zh-TW') {
          return joinParagraphs([
            '使用洗脫烘衣機時，請先確實關緊機門並按「電源」，選擇「洗濯」（僅洗衣）或「洗濯〜乾燥」（洗脫烘一次完成），再按「スタート」（開始）。',
            isAuto
              ? '本機已設定自動投入洗劑（「洗剤自動投入」亮燈時會自動加入）。請勿再自行添加洗衣精或洗衣球，以免泡沫過多導致機台異常。'
              : '啟動前請先將我們準備的洗劑放入洗劑投入口，再按下「スタート」（開始）。',
            '若使用烘乾行程（「洗濯〜乾燥」），請將衣物量控制在滾筒的一半以下，以免烘不乾（全程約需 2 至 3 小時）。'
          ]);
        }

        if (lang === 'zh-CN') {
          return joinParagraphs([
            '使用洗烘一体机时，请先关紧机门并按「電源」，选择「洗濯」（仅洗衣）或「洗濯〜乾燥」（洗烘一体），再按「スタート」（开始）。',
            isAuto
              ? '本机支持洗涤剂自动投放（「洗剤自動投入」指示灯亮起时会自动投放）。请勿再额外添加洗衣液或洗衣凝珠，以免泡沫溢出导致故障。'
              : '启动前请先将提供的洗涤剂倒入投放槽，再按下「スタート」（开始）。',
            '使用烘干功能（「洗濯〜乾燥」）时，请将衣物量控制在滚筒一半以下，以确保充分烘干（全程约需 2 至 3 小时）。'
          ]);
        }

        if (lang === 'ko') {
          return joinParagraphs([
            '세탁건조기를 사용하실 때는 문을 확실히 닫고 「電源」(전원)을 누른 뒤, 「洗濯」(세탁 단독) 또는 「洗濯〜乾燥」(세탁~건조) 코스를 선택하고 「スタート」(시작)를 눌러 주세요.',
            isAuto
              ? '이 세탁기는 「洗剤自動投入」 표시등이 켜져 있으면 세제가 자동으로 투입됩니다. 거품 넘침 및 오류 방지를 위해 세제나 캡슐 세제를 추가로 넣지 마세요.'
              : '작동 전에 비치된 세제를 세제 투입구에 넣은 뒤 「スタート」(시작) 버튼을 눌러 주세요.',
            '건조(「洗濯〜乾燥」)까지 함께 사용하실 때는 빨래가 잘 마르도록 드럼의 절반 이하로 넣어 주세요(약 2~3시간 소요).'
          ]);
        }

        return joinParagraphs([
          '洗濯乾燥機はドアをしっかり閉めて「電源」を押し、「洗濯」（洗濯のみ）または「洗濯〜乾燥」を選んで「スタート」を押してください。',
          isAuto
            ? '「洗剤自動投入」ランプ点灯中は洗剤が自動で入ります。泡あふれ・エラー防止のため、洗剤やジェルボールを追加投入しないでください。'
            : '運転開始前に、備え付けの洗剤を洗剤投入口に入れてから「スタート」を押してください。',
          '乾燥（「洗濯〜乾燥」）を使う場合は、しっかり乾かすため洗濯物をドラムの半分以下にしてご利用ください（所要約2〜3時間）。'
        ]);
      }
    },

    {
      id: 'luggage',
      shortLabel: 'チェックイン前の荷物預かり',
      summary: '荷物預かりの可否を切り替え、可能な場合は開始時刻・場所、不可の場合はコインロッカーを案内します。',
      bridgeKey: 'guide',
      controls: [
        {
          type: 'toggle',
          name: 'allowed',
          label: 'チェックイン前の荷物預かり',
          options: [
            { value: 'yes', label: '預かり可能' },
            { value: 'no', label: '預かり不可' }
          ]
        },
        {
          type: 'text',
          name: 'startTime',
          label: '預かり開始時刻（任意）',
          placeholder: '例：11:00',
          showWhen: { field: 'allowed', equals: 'yes' }
        },
        {
          type: 'text',
          name: 'location',
          label: '預かり場所（任意）',
          placeholder: '例：1F Front Desk',
          showWhen: { field: 'allowed', equals: 'yes' }
        }
      ],
      render: function (lang, values) {
        const isAllowed = values.allowed !== 'no';
        const startTime = cleanVal(values.startTime);
        const location = cleanVal(values.location);

        if (!isAllowed) {
          if (lang === 'en') {
            return joinParagraphs([
              'Thank you for your inquiry. We are sorry, but we are unable to store luggage before check-in time due to room cleaning and staffing schedules.',
              'We recommend using coin lockers or staffed luggage storage counters at the nearest station before arriving. We look forward to welcoming you at check-in time.'
            ]);
          }
          if (lang === 'zh-TW') {
            return joinParagraphs([
              '感謝您的詢問。很抱歉，因清掃作業與現場人力安排，入住時間前無法提供寄放行李服務。',
              '建議您抵達前先使用鄰近車站的寄物櫃或人工行李寄放處。期待於入住時間迎接您的到來。'
            ]);
          }
          if (lang === 'zh-CN') {
            return joinParagraphs([
              '感谢您的咨询。非常抱歉，由于清扫安排及现场人员原因，入住时间前无法提供行李寄存服务。',
              '建议您先使用附近车站的寄存柜或人工行李寄存处。期待在入住时间迎接您的到来。'
            ]);
          }
          if (lang === 'ko') {
            return joinParagraphs([
              '문의해 주셔서 감사합니다. 죄송하지만 객실 청소 및 운영 일정상 체크인 시간 전에는 수하물 보관이 어렵습니다.',
              '도착 전 가까운 역의 코인라커 또는 유인 수하물 보관소를 이용해 주시기 바랍니다. 체크인 시간에 뵙겠습니다.'
            ]);
          }
          return joinParagraphs([
            'お問い合わせありがとうございます。誠に恐れ入りますが、清掃およびスタッフ配置の都合により、チェックイン時刻前のお荷物お預かりは承っておりません。',
            'ご到着前は最寄り駅のコインロッカーや手荷物一時預かりサービスをご利用いただけますと幸いです。チェックイン時刻にお待ちしております。'
          ]);
        }

        if (lang === 'en') {
          let detail = 'Yes, we can store your luggage before check-in';
          if (startTime) detail += ' starting from ' + startTime;
          if (location) detail += ' at ' + location;
          detail += '.';
          return joinParagraphs([
            'Thank you for contacting us. ' + detail,
            'Please let us know your approximate arrival time in advance, and keep valuables such as passports and cash with you. We look forward to welcoming you.'
          ]);
        }

        if (lang === 'zh-TW') {
          let detail = '可以的，入住前可為您寄放行李';
          if (startTime) detail += '（受理時間自 ' + startTime + ' 起）';
          if (location) detail += '，寄放地點為：' + location;
          detail += '。';
          return joinParagraphs([
            '感謝您的聯繫。' + detail,
            '煩請事先告知預計抵達時間，並請自行隨身保管護照與現金等貴重物品。期待您的光臨。'
          ]);
        }

        if (lang === 'zh-CN') {
          let detail = '可以的，入住前可以为您寄存行李';
          if (startTime) detail += '（受理时间自 ' + startTime + ' 起）';
          if (location) detail += '，寄存地点为：' + location;
          detail += '。';
          return joinParagraphs([
            '感谢您的联系。' + detail,
            '请提前告知预计到达时间，护照和现金等贵重物品请随身保管。期待您的光临。'
          ]);
        }

        if (lang === 'ko') {
          let detail = '네, 체크인 전에 수하물을 보관해 드릴 수 있습니다';
          if (startTime) detail += ' (' + startTime + '부터 가능)';
          if (location) detail += '. 보관 장소는 ' + location + '입니다';
          detail += '.';
          return joinParagraphs([
            '문의해 주셔서 감사합니다. ' + detail,
            '대략적인 도착 예정 시간을 미리 알려 주시고, 여권・현금 등 귀중품은 직접 휴대해 주세요. 곧 뵙겠습니다.'
          ]);
        }

        let jaDetail = 'はい、チェックイン前にお荷物をお預かりできます';
        if (startTime) jaDetail += '（' + startTime + 'から対応）';
        if (location) jaDetail += '。お預かり場所は「' + location + '」です';
        jaDetail += '。';
        return joinParagraphs([
          'お問い合わせありがとうございます。' + jaDetail,
          'およそのご到着予定時刻を事前にお知らせください。パスポートや現金などの貴重品はご自身でお持ちください。お待ちしております。'
        ]);
      }
    },

    {
      id: 'rules',
      shortLabel: 'ゴミ分別と静粛時間のお願い',
      summary: '日本のゴミ分別ルール・廊下放置禁止・夜間の静粛時間への協力を丁寧にお願いします。',
      bridgeKey: 'guide',
      controls: [
        {
          type: 'text',
          name: 'quietHours',
          label: '静粛時間（任意）',
          placeholder: '例：22:00〜8:00'
        },
        {
          type: 'text',
          name: 'trashSpot',
          label: 'ゴミ置き場（任意）',
          placeholder: '例：1F Trash Room / under the sink'
        }
      ],
      render: function (lang, values) {
        const quietHours = cleanVal(values.quietHours);
        const trashSpot = cleanVal(values.trashSpot);

        if (lang === 'en') {
          return joinParagraphs([
            'Thank you for staying with us. We kindly ask for your cooperation with two house rules so neighbors and all guests can enjoy a comfortable stay.',
            quietHours
              ? ('Quiet hours are from ' + quietHours + '. Please keep voices, music, and suitcase noise low during these hours, especially in the hallways and entrance.')
              : 'Please keep voices, music, and suitcase noise low at night and early morning, especially in the hallways and entrance.',
            trashSpot
              ? ('For trash, please sort into burnable, plastics, and bottles/cans and place them in ' + trashSpot + '. Please do not leave garbage bags outside in the hallway.')
              : 'For trash, please sort into burnable, plastics, and bottles/cans inside the room bins. Please do not leave garbage bags outside in the hallway.'
          ]);
        }

        if (lang === 'zh-TW') {
          return joinParagraphs([
            '感謝您入住本館。為維護鄰居與其他旅客的舒適環境，敬請配合以下兩項住宿規定。',
            quietHours
              ? ('安靜時段為 ' + quietHours + '，此時段內請放低交談、音樂與拖曳行李的音量，進出走廊時也請輕聲慢行。')
              : '夜間與清晨時段請放低交談、音樂與拖曳行李的音量，進出走廊時也請輕聲慢行。',
            trashSpot
              ? ('垃圾請依「可燃垃圾」「塑膠類」「寶特瓶與罐類」分類後放置於「' + trashSpot + '」，切勿將垃圾袋放在公共走廊。')
              : '垃圾請依「可燃垃圾」「塑膠類」「寶特瓶與罐類」分類投入室內垃圾桶，切勿將垃圾袋放在公共走廊。'
          ]);
        }

        if (lang === 'zh-CN') {
          return joinParagraphs([
            '感谢您入住本馆。为了维护邻居及其他客人的舒适环境，请您配合以下两项入住规定。',
            quietHours
              ? ('安静时段为 ' + quietHours + '，在此期间请放低交谈、音乐及拖拉行李的声音，进出走廊时也请保持安静。')
              : '夜间及清晨请放低交谈、音乐及拖拉行李的声音，进出走廊时也请保持安静。',
            trashSpot
              ? ('垃圾请按「可燃垃圾」「塑料类」「塑料瓶与易拉罐」分类后放置于「' + trashSpot + '」，请勿将垃圾袋放在公共走廊。')
              : '垃圾请按「可燃垃圾」「塑料类」「塑料瓶与易拉罐」分类投入室内垃圾桶，请勿将垃圾袋放在公共走廊。'
          ]);
        }

        if (lang === 'ko') {
          return joinParagraphs([
            '저희 숙소에 머물러 주셔서 감사합니다. 이웃 주민과 다른 투숙객의 편안한 휴식을 위해 아래 두 가지 규칙에 협조를 부탁드립니다.',
            quietHours
              ? ('정숙 시간은 ' + quietHours + '입니다. 이 시간대에는 대화, 음악, 캐리어 이동 소리를 줄여 주시고 복도에서도 조용히 이동해 주세요.')
              : '야간 및 이른 아침에는 대화, 음악, 캐리어 이동 소리를 줄여 주시고 복도에서도 조용히 이동해 주세요.',
            trashSpot
              ? ('쓰레기는 타는 쓰레기, 플라스틱, 페트병・캔으로 분리하여 「' + trashSpot + '」에 두시기 바랍니다. 공용 복도에는 쓰레기 봉투를 두지 마세요.')
              : '쓰레기는 타는 쓰레기, 플라스틱, 페트병・캔으로 분리하여 실내 분리수거함에 버려 주세요. 공용 복도에는 쓰레기 봉투를 두지 마세요.'
          ]);
        }

        return joinParagraphs([
          'ご滞在ありがとうございます。近隣や他の宿泊客の皆様が快適に過ごせるよう、以下の2点にご協力をお願いいたします。',
          quietHours
            ? ('静粛時間は ' + quietHours + ' です。この時間帯は話し声・音楽・スーツケースの音を控えめにし、廊下でもお静かにお過ごしください。')
            : '夜間および早朝は話し声・音楽・スーツケースの音を控えめにし、廊下でもお静かにお過ごしください。',
          trashSpot
            ? ('ゴミは「燃えるゴミ」「プラスチック」「ペットボトル・缶」に分別し、「' + trashSpot + '」へおまとめください。共用廊下には出さないようお願いいたします。')
            : 'ゴミは「燃えるゴミ」「プラスチック」「ペットボトル・缶」に分別し、室内の分別箱へおまとめください。共用廊下には出さないようお願いいたします。'
        ]);
      }
    },

    {
      id: 'latecheckout',
      shortLabel: 'レイトチェックアウトのお断り（清掃都合）',
      summary: '当日清掃の都合により延長不可である旨を丁重にお詫びし、通常チェックアウト時刻を案内します。',
      bridgeKey: 'guide',
      controls: [
        {
          type: 'text',
          name: 'checkoutTime',
          label: '通常チェックアウト時刻（任意）',
          placeholder: '例：10:00'
        }
      ],
      render: function (lang, values) {
        const time = cleanVal(values.checkoutTime);

        if (lang === 'en') {
          return joinParagraphs([
            'Thank you for asking and for staying with us. Unfortunately, we are unable to offer a late check-out on this date because our cleaning team must prepare the room for the next arriving guests.',
            time
              ? ('We kindly ask that you check out by the standard time of ' + time + '. We apologize for any inconvenience and wish you a safe onward journey.')
              : 'We kindly ask that you check out by the standard check-out time. We apologize for any inconvenience and wish you a safe onward journey.'
          ]);
        }

        if (lang === 'zh-TW') {
          return joinParagraphs([
            '感謝您的詢問與入住。非常抱歉，由於當日退房後需立即進行房務清掃以迎接下一組旅客，因此無法提供延遲退房服務。',
            time
              ? ('懇請您配合於原定退房時間 ' + time + ' 前辦理退房。造成不便敬請見諒，祝您後續旅途愉快。')
              : '懇請您配合於原定退房時間前辦理退房。造成不便敬請見諒，祝您後續旅途愉快。'
          ]);
        }

        if (lang === 'zh-CN') {
          return joinParagraphs([
            '感谢您的询问与入住。非常抱歉，因当日退房后需立即进行客房清扫以接待下一批客人，无法为您安排延迟退房。',
            time
              ? ('请您配合于常规退房时间 ' + time + ' 前办理退房。给您带来不便深表歉意，祝您后续旅途顺利。')
              : '请您配合于常规退房时间前办理退房。给您带来不便深表歉意，祝您后续旅途顺利。'
          ]);
        }

        if (lang === 'ko') {
          return joinParagraphs([
            '문의해 주시고 머물러 주셔서 감사합니다. 죄송하지만 당일 다음 투숙객을 위한 객실 청소 일정으로 인해 레이트 체크아웃은 어렵습니다.',
            time
              ? ('기존 체크아웃 시간인 ' + time + '까지 퇴실해 주시기를 부탁드립니다. 불편을 드려 죄송하며 즐거운 여행 되시기 바랍니다.')
              : '기존 체크아웃 시간까지 퇴실해 주시기를 부탁드립니다. 불편을 드려 죄송하며 즐거운 여행 되시기 바랍니다.'
          ]);
        }

        return joinParagraphs([
          'お問い合わせおよびご滞在ありがとうございます。誠に恐れ入りますが、当日は次のお客様に向けた清掃スケジュールがあるため、レイトチェックアウトを承ることができません。',
          time
            ? ('恐れ入りますが通常のチェックアウト時刻（' + time + '）までのご退室にご協力をお願いいたします。ご不便をおかけいたしますが、道中お気をつけてお出かけください。')
            : '恐れ入りますが通常のチェックアウト時刻までのご退室にご協力をお願いいたします。ご不便をおかけいたしますが、道中お気をつけてお出かけください。'
        ]);
      }
    },

    {
      id: 'taxfree',
      shortLabel: '2026年11月開始「免税リファンド方式」レジ説明',
      summary: '店頭税込払い・税抜5,000円以上・預け荷物前の空港税関確認（90日以内）・別送廃止を正確に説明します。',
      bridgeKey: 'taxfree',
      controls: [
        {
          type: 'text',
          name: 'storeName',
          label: '店舗名（任意）',
          placeholder: '例：鴨川クラフト京都'
        }
      ],
      render: function (lang, values) {
        const store = cleanVal(values.storeName);

        if (lang === 'en') {
          return joinParagraphs([
            store ? ('Thank you for shopping at ' + store + '.') : 'Thank you for shopping with us today.',
            'Under Japan’s Tax-Free Refund System (effective November 1, 2026), you pay the full tax-included price at checkout today. Eligible same-day purchases at this store of ¥5,000 or more (before tax) are registered using your physical passport.',
            'Before checking in your luggage at the airport or seaport within 90 days from the day after purchase, please complete export verification at the tax-free customs kiosk (or eligible Visit Japan Web flow). Please note that tamper-proof sealed bags and self-arranged postal shipping are both abolished—items must not be consumed or disposed of in Japan and must be carried out with you.',
            'Your refund is issued after customs confirms export. The final refund amount and timing depend on customs verification and any applicable refund-operator handling fee.'
          ]);
        }

        if (lang === 'zh-TW') {
          return joinParagraphs([
            store ? ('感謝您蒞臨 ' + store + ' 購物。') : '感謝您今日蒞臨購物。',
            '自 2026 年 11 月 1 日起，日本免稅改採「事後退稅（Refund）方式」，結帳時請先支付含稅全額，同店當日未稅滿 5,000 日圓以上即可出示護照正本登錄免稅購買紀錄與退稅方式。',
            '請於購買日隔天起 90 天內離境，並於機場或港口「託運行李前」至海關免稅確認機台（或適用之 Visit Japan Web 流程）完成攜帶出境確認。提醒您：特殊密封袋與旅客自行郵寄海外（別送）制度均已取消，商品不可於日本境內消費或棄置，須由本人親自攜帶出境。',
            '海關確認完成後將辦理退稅；實際退稅金額與入帳時間將依海關確認結果及退稅業者手續費規定而定。'
          ]);
        }

        if (lang === 'zh-CN') {
          return joinParagraphs([
            store ? ('感谢您在 ' + store + ' 购物。') : '感谢您今日惠顾。',
            '自 2026 年 11 月 1 日起，日本免税改为「离境后退税（Refund）方式」。今日结账需先支付含税全额，同店当日不含税满 5,000 日元即可出示护照原件登记购买记录与退税方式。',
            '请在购买次日起 90 天内离境，并于机场或港口「办理行李托运前」在海关免税确认终端（或适用的 Visit Japan Web 流程）完成携带出境确认。请注意：特殊密封袋与旅客自行邮寄海外（别送）均已取消，商品不得在日本境内消费或丢弃，须由本人亲自携带出境。',
            '海关确认完成后将发放退税，实际退税金额与到账时间将根据海关核验结果及退税服务商手续费规则确定。'
          ]);
        }

        if (lang === 'ko') {
          return joinParagraphs([
            store ? (store + '에서 쇼핑해 주셔서 감사합니다.') : '오늘 매장을 이용해 주셔서 감사합니다.',
            '2026년 11월 1일부터 일본 면세는 「사후 환급(리펀드) 방식」으로 변경되었습니다. 매장 계산대에서는 세금 포함 전액을 결제하시며, 같은 매장・당일 세전 5,000엔 이상 구매 시 여권 원본으로 구매 기록과 환급 수단을 등록합니다.',
            '구매 다음 날부터 90일 이내 출국 시 공항・항만에서 「수하물을 위탁하기 전」에 세관 면세 확인 단말기(또는 해당 Visit Japan Web 절차)에서 반출 확인을 받아 주세요. 특수 밀봉 봉투와 구매자 본인의 별도 우편 발송(별송) 제도는 폐지되었으므로, 상품은 일본 내에서 소비・폐기하지 말고 본인이 직접 휴대해 출국하셔야 합니다.',
            '세관 반출 확인 완료 후 환급이 진행되며, 실제 환급 금액과 소요 시기는 세관 확인 결과 및 환급 대행사 수수료에 따라 달라질 수 있습니다.'
          ]);
        }

        return joinParagraphs([
          store ? (store + ' でのお買い上げありがとうございます。') : '本日はお買い上げありがとうございます。',
          '2026年11月1日開始の免税リファンド方式により、店頭レジでは税込価格でお支払いいただきます。同店・同日で税抜5,000円以上のお買い物が対象となり、パスポート原本でご購入記録と返金受取方法を登録します。',
          '購入翌日から90日以内の出国時に、空港・港で「手荷物を預ける前」に税関の免税確認端末（または対象Visit Japan Web手続き）で持ち出し確認を受けてください。特殊包装と購入者自身による別送は廃止されており、日本国内で消費・廃棄せずご自身で携帯して出国する必要があります。',
          '税関確認の完了後に返金されます。実際の返金額や時期は、税関確認の結果および返金事業者の所定手数料により異なります。'
        ]);
      }
    },

    {
      id: 'review',
      shortLabel: 'Googleマップ・OTAの外国語低評価口コミへの丁寧な返信',
      summary: '不快な思いへのお詫びと社内共有・改善の姿勢を、4言語で角の立たない表現にまとめます。',
      bridgeKey: 'review',
      controls: [
        {
          type: 'text',
          name: 'propertyName',
          label: '施設名（任意）',
          placeholder: '例：あさぎり旅館'
        },
        {
          type: 'text',
          name: 'improvement',
          label: '改善点・対応メモ（任意・選択言語または固有名詞）',
          placeholder: '例：room appliance guide / 客室案内'
        }
      ],
      render: function (lang, values) {
        const prop = cleanVal(values.propertyName);
        const imp = cleanVal(values.improvement);

        if (lang === 'en') {
          return joinParagraphs([
            prop
              ? ('Thank you for staying at ' + prop + ' and taking the time to share your honest feedback.')
              : 'Thank you for staying with us and taking the time to share your honest feedback.',
            'We sincerely apologize that your stay did not meet your expectations and for the inconvenience you experienced.',
            imp
              ? ('We have shared your comments regarding ' + imp + ' with our team and are reviewing our guidance and operations to improve for future guests.')
              : 'We have shared your comments with our team and are reviewing our guidance and operations so future guests have a smoother stay.',
            'Thank you again for your valuable input, and we wish you safe and pleasant travels.'
          ]);
        }

        if (lang === 'zh-TW') {
          return joinParagraphs([
            prop
              ? ('感謝您入住' + prop + '，並撥冗留下寶貴的意見。')
              : '感謝您入住本館，並撥冗留下寶貴的意見。',
            '此次住宿未能讓您感到滿意並造成不便，我們深感抱歉。',
            imp
              ? ('關於您提到的「' + imp + '」，我們已與全體工作人員分享並著手檢討改善說明方式與現場流程。')
              : '我們已將您的寶貴意見與全體工作人員分享，並著手檢討改善說明方式與現場流程。',
            '再次感謝您的指教，祝您後續旅途平安順心。'
          ]);
        }

        if (lang === 'zh-CN') {
          return joinParagraphs([
            prop
              ? ('感谢您入住' + prop + '，并抽出时间留下宝贵意见。')
              : '感谢您入住本馆，并抽出时间留下宝贵意见。',
            '此次入住未能达到您的期望并带来不便，我们深表歉意。',
            imp
              ? ('关于您提到的「' + imp + '」，我们已向全体工作人员同步，并正在改进相关指引与接待流程。')
              : '我们已将您的意见向全体工作人员同步，并正在认真改进相关指引与接待流程。',
            '再次感谢您的反馈，祝您今后旅途顺利。'
          ]);
        }

        if (lang === 'ko') {
          return joinParagraphs([
            prop
              ? (prop + '에 머물러 주시고 솔직한 후기를 남겨 주셔서 감사합니다.')
              : '저희 숙소를 이용해 주시고 솔직한 후기를 남겨 주셔서 감사합니다.',
            '머무시는 동안 기대에 미치지 못하고 불편을 드린 점 진심으로 사과드립니다.',
            imp
              ? ('말씀해 주신 「' + imp + '」 관련 의견은 전 직원과 공유하였으며, 안내 방식과 운영 절차를 점검하여 개선하고 있습니다.')
              : '남겨 주신 소중한 의견은 전 직원과 공유하였으며, 안내 방식과 운영 절차를 점검하여 개선하고 있습니다.',
            '다시 한번 귀중한 의견에 감사드리며, 평안한 여행 되시기를 바랍니다.'
          ]);
        }

        return joinParagraphs([
          prop
            ? (prop + ' にご宿泊いただき、率直なご意見をお寄せいただきありがとうございます。')
            : 'このたびはご宿泊および率直なご意見をお寄せいただき、ありがとうございます。',
          'ご滞在中にご期待に沿えず、ご不便をおかけしましたことを心よりお詫び申し上げます。',
          imp
            ? ('ご指摘いただいた「' + imp + '」についてはスタッフ全員で共有し、ご案内方法および現場運用の改善を進めております。')
            : 'いただいたご意見はスタッフ全員で共有し、ご案内方法および現場運用の改善を進めております。',
          '貴重なご指摘に改めて感謝申し上げます。今後のご旅行が快適なものとなりますようお祈りいたします。'
        ]);
      }
    }
  ];

  function getScenarioById(id) {
    return SCENARIOS.find(function (sc) { return sc.id === id; }) || SCENARIOS[0];
  }

  function getLangMeta(langId) {
    return LANGS.find(function (l) { return l.id === langId; }) || LANGS[0];
  }

  function renderScenarioMessage(scenarioId, langId, values) {
    const sc = getScenarioById(scenarioId);
    return sc.render(langId, values || {});
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getParams() {
    try {
      return new URLSearchParams(window.location.search);
    } catch (e) {
      return new URLSearchParams('');
    }
  }

  function syncUrl(scenarioId, langId) {
    try {
      const params = getParams();
      params.set('s', scenarioId);
      params.set('lang', langId);
      const nextUrl = window.location.pathname + '?' + params.toString() + window.location.hash;
      window.history.replaceState(null, '', nextUrl);
    } catch (e) {
      /* Ignore strict file:// restrictions */
    }
  }

  function copyTextRobust(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }).catch(function () {
        return fallbackExecCopy(text);
      });
    }
    return Promise.resolve(fallbackExecCopy(text));
  }

  function fallbackExecCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = Boolean(document.execCommand('copy'));
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function initReplyTemplatesPage() {
    if (typeof document === 'undefined' || !document.body) return;
    if (document.body.getAttribute('data-page') !== 'reply-templates') return;

    const params = getParams();
    let currentScenarioId = SCENARIOS.some(function (s) { return s.id === params.get('s'); })
      ? params.get('s')
      : SCENARIOS[0].id;
    let currentLang = LANGS.some(function (l) { return l.id === params.get('lang'); })
      ? params.get('lang')
      : 'en';

    /* Preserve input values across language and scenario switches */
    const stateValues = {
      bath: { contact: '' },
      ac: { temp: '' },
      washer: { autoDetergent: 'auto' },
      luggage: { allowed: 'yes', startTime: '', location: '' },
      rules: { quietHours: '', trashSpot: '' },
      latecheckout: { checkoutTime: '' },
      taxfree: { storeName: '' },
      review: { propertyName: '', improvement: '' }
    };

    const listEl = document.getElementById('scenario-list');
    const selectEl = document.getElementById('scenario-select');
    const titleEl = document.getElementById('active-scenario-title');
    const hazardEl = document.getElementById('scenario-hazard-box');
    const controlsEl = document.getElementById('scenario-controls');
    const outputEl = document.getElementById('reply-output-box');
    const jaEl = document.getElementById('reply-ja-box');
    const copyBtn = document.getElementById('reply-copy-btn');
    const copyStatusEl = document.getElementById('reply-copy-status');
    const bridgeHeadingEl = document.getElementById('bridge-heading');
    const bridgeBodyEl = document.getElementById('bridge-body');
    const bridgePriceEl = document.getElementById('bridge-price');
    const bridgeDetailEl = document.getElementById('bridge-detail-link');
    const bridgeQuoteEl = document.getElementById('bridge-quote-link');

    let copyTimer = null;

    function buildScenarioPickers() {
      if (listEl) {
        listEl.innerHTML = SCENARIOS.map(function (sc) {
          const active = sc.id === currentScenarioId;
          return (
            '<li>' +
              '<button type="button" class="scenario-item-btn" data-scenario-id="' + sc.id + '" aria-current="' + (active ? 'true' : 'false') + '">' +
                escapeHtml(sc.shortLabel) +
              '</button>' +
            '</li>'
          );
        }).join('');

        listEl.querySelectorAll('[data-scenario-id]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            currentScenarioId = btn.getAttribute('data-scenario-id');
            syncUrl(currentScenarioId, currentLang);
            renderAll(true);
          });
        });
      }

      if (selectEl) {
        selectEl.innerHTML = SCENARIOS.map(function (sc) {
          const sel = sc.id === currentScenarioId ? ' selected' : '';
          return '<option value="' + sc.id + '"' + sel + '>' + escapeHtml(sc.shortLabel) + '</option>';
        }).join('');
      }
    }

    function updateMessageAndJa() {
      const sc = getScenarioById(currentScenarioId);
      const vals = stateValues[sc.id] || {};
      const langMeta = getLangMeta(currentLang);
      const foreignText = sc.render(currentLang, vals);
      const jaText = sc.render('ja', vals);

      if (outputEl) {
        outputEl.setAttribute('lang', langMeta.htmlLang);
        outputEl.textContent = foreignText;
      }
      if (jaEl) {
        jaEl.textContent = jaText;
      }
    }

    function renderControls(restoreFocus) {
      if (!controlsEl) return;
      const sc = getScenarioById(currentScenarioId);
      const vals = stateValues[sc.id] || {};

      const visibleControls = sc.controls.filter(function (ctrl) {
        if (!ctrl.showWhen) return true;
        return vals[ctrl.showWhen.field] === ctrl.showWhen.equals;
      });

      if (visibleControls.length === 0) {
        controlsEl.innerHTML = '';
        controlsEl.classList.add('is-hidden');
        return;
      }

      controlsEl.classList.remove('is-hidden');
      controlsEl.innerHTML = visibleControls.map(function (ctrl) {
        if (ctrl.type === 'toggle') {
          const currentVal = vals[ctrl.name];
          const buttons = ctrl.options.map(function (opt) {
            const pressed = opt.value === currentVal ? 'true' : 'false';
            return '<button type="button" data-ctrl-toggle="' + ctrl.name + '" data-ctrl-val="' + opt.value + '" aria-pressed="' + pressed + '">' + escapeHtml(opt.label) + '</button>';
          }).join('');
          return (
            '<div class="reply-control-field">' +
              '<span class="reply-control-label">' + escapeHtml(ctrl.label) + '</span>' +
              '<div class="segmented" role="group" aria-label="' + escapeHtml(ctrl.label) + '">' + buttons + '</div>' +
            '</div>'
          );
        }

        const inputId = 'reply-input-' + sc.id + '-' + ctrl.name;
        const val = vals[ctrl.name] || '';
        return (
          '<div class="reply-control-field">' +
            '<label for="' + inputId + '">' + escapeHtml(ctrl.label) + '</label>' +
            '<input id="' + inputId + '" type="text" data-ctrl-text="' + ctrl.name + '" value="' + escapeHtml(val) + '" placeholder="' + escapeHtml(ctrl.placeholder || '') + '">' +
          '</div>'
        );
      }).join('');

      controlsEl.querySelectorAll('[data-ctrl-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const field = btn.getAttribute('data-ctrl-toggle');
          const nextVal = btn.getAttribute('data-ctrl-val');
          stateValues[sc.id][field] = nextVal;
          renderControls({ field: field, value: nextVal });
          updateMessageAndJa();
        });
      });

      controlsEl.querySelectorAll('[data-ctrl-text]').forEach(function (input) {
        input.addEventListener('input', function () {
          const field = input.getAttribute('data-ctrl-text');
          stateValues[sc.id][field] = input.value;
          updateMessageAndJa();
        });
      });

      if (restoreFocus && restoreFocus.field && restoreFocus.value) {
        const selector = '[data-ctrl-toggle="' + restoreFocus.field + '"][data-ctrl-val="' + restoreFocus.value + '"]';
        const target = controlsEl.querySelector(selector);
        if (target && typeof target.focus === 'function') {
          target.focus();
        }
      }
    }

    function renderBridge(sc) {
      const bridge = BRIDGES[sc.bridgeKey] || BRIDGES.guide;
      if (bridgeHeadingEl) bridgeHeadingEl.textContent = bridge.heading;
      if (bridgeBodyEl) bridgeBodyEl.textContent = bridge.body;
      if (bridgePriceEl) bridgePriceEl.textContent = bridge.price;
      if (bridgeDetailEl) {
        bridgeDetailEl.textContent = bridge.detailLabel;
        bridgeDetailEl.setAttribute('href', bridge.detailHref);
      }
      if (bridgeQuoteEl) {
        bridgeQuoteEl.textContent = bridge.quoteLabel;
        bridgeQuoteEl.setAttribute('href', bridge.quoteHref);
      }
    }

    function renderAll(rebuildControls) {
      const sc = getScenarioById(currentScenarioId);

      if (listEl) {
        listEl.querySelectorAll('[data-scenario-id]').forEach(function (btn) {
          btn.setAttribute('aria-current', btn.getAttribute('data-scenario-id') === currentScenarioId ? 'true' : 'false');
        });
      }
      if (selectEl && selectEl.value !== currentScenarioId) {
        selectEl.value = currentScenarioId;
      }
      if (titleEl) {
        titleEl.textContent = sc.shortLabel;
      }

      if (hazardEl) {
        if (sc.hazardNote) {
          const noteLabel = document.createElement('strong');
          noteLabel.textContent = '施設の方へ';
          hazardEl.textContent = sc.hazardNote;
          hazardEl.prepend(noteLabel);
          hazardEl.classList.remove('is-hidden');
        } else {
          hazardEl.textContent = '';
          hazardEl.classList.add('is-hidden');
        }
      }

      document.querySelectorAll('[data-reply-lang]').forEach(function (tab) {
        const isActive = tab.getAttribute('data-reply-lang') === currentLang;
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        tab.setAttribute('tabindex', isActive ? '0' : '-1');
      });

      if (outputEl) {
        outputEl.setAttribute('aria-labelledby', 'reply-tab-' + currentLang);
      }

      if (copyTimer) {
        clearTimeout(copyTimer);
        copyTimer = null;
      }
      if (copyBtn) {
        copyBtn.textContent = 'この文をコピー';
      }

      if (rebuildControls) {
        renderControls(null);
      }
      updateMessageAndJa();
      renderBridge(sc);
      if (copyStatusEl) copyStatusEl.textContent = '';
    }

    if (selectEl) {
      selectEl.addEventListener('change', function () {
        currentScenarioId = selectEl.value;
        syncUrl(currentScenarioId, currentLang);
        renderAll(true);
      });
    }

    const langTabButtons = Array.prototype.slice.call(document.querySelectorAll('[data-reply-lang]'));
    langTabButtons.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        currentLang = tab.getAttribute('data-reply-lang');
        syncUrl(currentScenarioId, currentLang);
        renderAll(false);
      });
      tab.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const delta = event.key === 'ArrowRight' ? 1 : -1;
          const nextIdx = (idx + delta + langTabButtons.length) % langTabButtons.length;
          const nextTab = langTabButtons[nextIdx];
          currentLang = nextTab.getAttribute('data-reply-lang');
          syncUrl(currentScenarioId, currentLang);
          renderAll(false);
          nextTab.focus();
        }
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const sc = getScenarioById(currentScenarioId);
        const text = sc.render(currentLang, stateValues[sc.id] || {});
        copyTextRobust(text).then(function (ok) {
          if (copyTimer) clearTimeout(copyTimer);
          if (ok) {
            copyBtn.textContent = 'コピーしました';
            if (copyStatusEl) copyStatusEl.textContent = '';
            copyTimer = setTimeout(function () {
              copyBtn.textContent = 'この文をコピー';
            }, 2000);
          } else {
            if (copyStatusEl) {
              copyStatusEl.textContent = 'コピーに失敗しました。下の文章を手動で選択してコピーしてください。';
            }
          }
        });
      });
    }

    buildScenarioPickers();
    renderAll(true);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initReplyTemplatesPage);
    } else {
      initReplyTemplatesPage();
    }
  }

  const api = {
    LANGS: LANGS,
    BRIDGES: BRIDGES,
    SCENARIOS: SCENARIOS,
    getScenarioById: getScenarioById,
    renderScenarioMessage: renderScenarioMessage
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    globalScope.YadoReplyTemplates = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
