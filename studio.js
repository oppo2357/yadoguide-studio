/* YadoGuide Studio — Interactive Application Logic
 * Zero frameworks, offline-safe, URL-state persisted, print-ready.
 * Covers: index.html, demo-guide.html, demo-review-audit.html, demo-taxfree-pop.html
 */

(function (globalScope) {
  'use strict';

  /* Owner configuration — leave empty until a live receiving inbox is connected.
   * When empty, quote brief copy works cleanly and mailto is withheld instead of bouncing. */
  const CONFIG = {
    contactEmail: 'tofumen88ovs+yadoguide@gmail.com',
    siteName: 'YadoGuide Studio'
  };

  /* Verified B2B2C Service Pricing (All tax-included JPY) */
  const PRICING = {
    guideTier1: { min: 1, max: 4, unitPrice: 19800, discountPct: 0 },
    guideTier2: { min: 5, max: 9, unitPrice: 16800, discountPct: 15 },
    guideTier3: { min: 10, max: 500, unitPrice: 14800, discountPct: 25 },
    reviewAudit: 24800,
    taxFreePop: 14800,
    extraDiagram: 3300
  };

  function clampInt(value, min, max) {
    const parsed = parseInt(value, 10);
    if (Number.isNaN(parsed)) return min;
    return Math.min(max, Math.max(min, parsed));
  }

  function getGuideTier(propertyCount) {
    if (propertyCount >= 10) return PRICING.guideTier3;
    if (propertyCount >= 5) return PRICING.guideTier2;
    return PRICING.guideTier1;
  }

  function calculateEstimate(input) {
    const guides = clampInt(input && input.guides, 0, 500);
    const reviews = clampInt(input && input.reviews, 0, 100);
    const pops = clampInt(input && input.pops, 0, 100);
    const extras = clampInt(input && input.extras, 0, 100);

    const tier = getGuideTier(guides);
    const guideUnitPrice = guides > 0 ? tier.unitPrice : PRICING.guideTier1.unitPrice;
    const guideDiscountPct = guides > 0 ? tier.discountPct : 0;
    const guideSubtotal = guides * guideUnitPrice;
    const reviewSubtotal = reviews * PRICING.reviewAudit;
    const popSubtotal = pops * PRICING.taxFreePop;
    const extraSubtotal = extras * PRICING.extraDiagram;
    const total = guideSubtotal + reviewSubtotal + popSubtotal + extraSubtotal;

    return {
      guides: guides,
      reviews: reviews,
      pops: pops,
      extras: extras,
      guideUnitPrice: guideUnitPrice,
      guideDiscountPct: guideDiscountPct,
      guideSubtotal: guideSubtotal,
      reviewSubtotal: reviewSubtotal,
      popSubtotal: popSubtotal,
      extraSubtotal: extraSubtotal,
      total: total
    };
  }

  function formatYen(amount) {
    return '¥' + Number(amount || 0).toLocaleString('ja-JP');
  }

  function validateQuoteInput(params) {
    const countStr = String((params && params.countRaw) || '').trim();
    const emailStr = String((params && params.emailRaw) || '').trim();
    const countMatch = /^[1-9]\d*$/.test(countStr);
    const countNum = countMatch ? parseInt(countStr, 10) : 0;
    const countValid = countMatch && countNum >= 1 && countNum <= 500;

    const emailRegexOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailStr);
    const nativeValid = params && params.emailNativeValid !== undefined ? Boolean(params.emailNativeValid) : true;
    const emailValid = emailRegexOk && nativeValid;

    return {
      valid: countValid && emailValid,
      countValid: countValid,
      emailValid: emailValid,
      count: countNum,
      email: emailStr
    };
  }

  function buildQuoteBrief(args) {
    const uiLang = args.uiLang === 'en' ? 'en' : 'ja';
    const count = clampInt(args.count, 1, 500);
    const service = args.service || 'guide';
    const languages = args.languages || '';
    const deadline = args.deadline || '';
    const email = args.email || '';

    const SERVICE_LABELS = {
      guide: { ja: '5言語ハウスガイド＋A4 QRポスター', en: '5-Language House Guide + A4 QR Poster' },
      review: { ja: '外国語口コミ改善レポート', en: 'Foreign Review Audit Report' },
      taxfree: { ja: '免税リファンド4言語QR案内＋店頭POP', en: 'Nov 2026 Tax-Free 4-Lang QR Guide + Counter POP' },
      extra: { ja: '追加設備の操作図作成・納品後の改訂', en: 'Additional appliance diagram or post-delivery revision' },
      combo: { ja: '複数サービスの組み合わせ', en: 'Combined services' }
    };

    let calcInput;
    if (service === 'guide') {
      calcInput = { guides: count, reviews: 0, pops: 0, extras: 0 };
    } else if (service === 'review') {
      calcInput = { guides: 0, reviews: count, pops: 0, extras: 0 };
    } else if (service === 'taxfree') {
      calcInput = { guides: 0, reviews: 0, pops: count, extras: 0 };
    } else if (service === 'extra') {
      calcInput = { guides: 0, reviews: 0, pops: 0, extras: count };
    } else {
      calcInput = args.estState || { guides: 0, reviews: 0, pops: 0, extras: 0 };
    }

    const res = calculateEstimate(calcInput);
    const breakdownLines = [];

    if (res.guides > 0) {
      breakdownLines.push(
        uiLang === 'en'
          ? ('  * 5-Language House Guide: ' + res.guides + ' properties × ' + formatYen(res.guideUnitPrice) + ' = ' + formatYen(res.guideSubtotal))
          : ('  ・5言語ハウスガイド：' + res.guides + '物件 × ' + formatYen(res.guideUnitPrice) + ' = ' + formatYen(res.guideSubtotal))
      );
    }
    if (res.reviews > 0) {
      breakdownLines.push(
        uiLang === 'en'
          ? ('  * Foreign Review Audit: ' + res.reviews + ' facilities × ¥24,800 = ' + formatYen(res.reviewSubtotal))
          : ('  ・外国語口コミ改善レポート：' + res.reviews + '施設 × ¥24,800 = ' + formatYen(res.reviewSubtotal))
      );
    }
    if (res.pops > 0) {
      breakdownLines.push(
        uiLang === 'en'
          ? ('  * Tax-Free 4-Lang POP: ' + res.pops + ' stores × ¥14,800 = ' + formatYen(res.popSubtotal))
          : ('  ・免税リファンド4言語POP：' + res.pops + '店舗 × ¥14,800 = ' + formatYen(res.popSubtotal))
      );
    }
    if (res.extras > 0) {
      breakdownLines.push(
        uiLang === 'en'
          ? ('  * Additional diagrams / revisions: ' + res.extras + ' items × ¥3,300 = ' + formatYen(res.extraSubtotal))
          : ('  ・追加設備の操作図・改訂：' + res.extras + '箇所 × ¥3,300 = ' + formatYen(res.extraSubtotal))
      );
    }

    const serviceText = (SERVICE_LABELS[service] && SERVICE_LABELS[service][uiLang]) || service;
    const subject = uiLang === 'en'
      ? ('[' + CONFIG.siteName + '] Quote Request (' + count + ' units)')
      : ('【' + CONFIG.siteName + '】お見積もり依頼（' + count + '件）');

    const totalLine = res.total > 0
      ? (uiLang === 'en'
        ? ('- Reference estimate: ' + formatYen(res.total) + ' (tax incl.)')
        : ('・概算参考額：' + formatYen(res.total) + '（税込）'))
      : (uiLang === 'en'
        ? '- Reference estimate: To be calculated based on combined scope'
        : '・概算参考額：組み合わせ内容を確認のうえ算出');

    const bodyLines = uiLang === 'en'
      ? [
          'Hello YadoGuide Studio,',
          '',
          'I would like to request an estimate with the details below:',
          '- Properties / facilities / items: ' + count,
          '- Requested service: ' + serviceText,
          '- Languages needed: ' + languages,
          '- Target timeline: ' + deadline,
          '- Reply email: ' + email,
          totalLine
        ]
      : [
          'YadoGuide Studio ご担当者様',
          '',
          '以下の内容でお見積もりをお願いいたします。',
          '',
          '・物件・施設数（または箇所数）：' + count,
          '・希望サービス：' + serviceText,
          '・希望言語：' + languages,
          '・希望納期：' + deadline,
          '・返信先メールアドレス：' + email,
          totalLine
        ];

    if (breakdownLines.length > 0) {
      bodyLines.push(uiLang === 'en' ? '- Itemized breakdown:' : '・内訳：');
      breakdownLines.forEach(function (line) {
        bodyLines.push(line);
      });
    }

    bodyLines.push('');
    bodyLines.push(
      uiLang === 'en'
        ? 'Note: Appliance photos and house rules will be attached after confirming the estimate.'
        : '※設備の写真やハウスルールは、お見積もり確認後の返信にてお送りいたします。'
    );

    return {
      subject: subject,
      body: bodyLines.join('\n'),
      total: res.total,
      breakdownLines: breakdownLines
    };
  }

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

  function getParams() {
    try {
      return new URLSearchParams(window.location.search);
    } catch (e) {
      return new URLSearchParams('');
    }
  }

  function syncUrlParams(updates) {
    try {
      const params = getParams();
      Object.keys(updates).forEach(function (key) {
        const val = updates[key];
        if (val === null || val === undefined || val === '') {
          params.delete(key);
        } else {
          params.set(key, String(val));
        }
      });
      const query = params.toString();
      const nextUrl = window.location.pathname + (query ? '?' + query : '') + window.location.hash;
      window.history.replaceState(null, '', nextUrl);
    } catch (e) {
      /* Ignore history restrictions under strict file:// contexts */
    }
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve) {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
      } catch (e) {
        /* Clipboard unavailable */
      }
      document.body.removeChild(area);
      resolve();
    });
  }

  /* =========================================================================
   * PAGE 1: index.html (YadoGuide Studio LP)
   * ========================================================================= */
  const LP_STRINGS = {
    ja: {
      navTaxfree: '免税POP',
      navMinpaku: '民泊の掲示',
      navTemplates: '返信例文',
      navQuote: '見積もり',
      heroH1A: '免税店と宿の',
      heroH1B: '多言語掲示と',
      heroH1C: '案内Webを作ります',
      heroSub: '免税店のレジ横POP（4言語）と、宿の客室掲示（5言語）。印刷データと専用の制作から選べます。',
      taxIncl: '（税込）',
      perStore: '/ 1店舗',
      perProperty: '/ 1物件',
      heroPrimaryCta: '印刷データを選ぶ',
      heroTabGuide: 'スマホ用ハウスガイド',
      heroTabPoster: '客室用A4 QRポスター',
      stageLangLabel: '言語',
      stageAppLabel: '設備',
      stageOpenFull: '全画面で開く',
      stageOpenPoster: '印刷用のA4を開く',
      disclosure: '掲載している物件と口コミは、説明用に作成した架空のものです。',
      packsTitle: 'すぐ使える印刷データ',
      packDetailLink: '収録内容とA4見本を見る',
      packInstantLabel: '印刷データ',
      packInstantTiming: '決済後すぐZIPダウンロード',
      packATitle: '免税リファンド店頭POP（4言語）',
      packAInstantContents: '店頭ポスター、レジQ&A、卓上POP、ミニカードのPDFと、店名を入れて印刷するファイル',
      packAInstantCustom: '店名と返金方法を自分で入力',
      packACustomLabel: '店舗専用の制作',
      packACustomTiming: '資料の受領から5営業日以内に初稿',
      packACustomContents: '4言語のスマホ用案内ページとA4 POPのPDF',
      packACustomCustom: '返金事業者、手数料、独自の案内を反映',
      packBTitle: '民泊の室内掲示（5言語）',
      packBInstantContents: '家電4種の操作図、室内ルール、Wi-Fi案内のPDFと、物件名やWi-Fiを入れて印刷するファイル',
      packBInstantCustom: '物件名、Wi-Fi、退室時刻、緊急連絡先を自分で入力',
      packBCustomLabel: '物件専用の制作',
      packBCustomTiming: '資料の受領から5営業日以内に初稿（1〜4物件）',
      packBCustomContents: '5言語のスマホ用ハウスガイドとA4 QRポスターのPDF',
      packBCustomCustom: '実際の設備、自治体のゴミ分別、独自ルールを反映',
      cmpPrice: '価格',
      cmpTiming: '受け取り',
      cmpContents: '内容',
      cmpCustom: '入れる情報',
      btnBuyPrintData: '印刷データを購入する',
      btnRequestCustomQuote: '制作の見積もりを依頼する',
      prepurchaseNote: 'デジタル商品のため、購入者都合の返金はできません。ファイルが破損している場合は、再送または返金します。適格請求書発行事業者には未登録です。',
      legalLinkLabel: '特定商取引法に基づく表記・利用条件',
      offeringsTitle: '制作メニュー',
      off1Title: '5言語ハウスガイドとA4 QRポスター',
      off1Desc: '給湯器、エアコン、洗濯乾燥機、温水便座の操作図を収めたスマホ用ガイドと、客室に貼るA4ポスターです。公開用URLの設定とQRコードの発行まで対応します。',
      off1Cta: 'ハウスガイドのデモを開く',
      off2Title: '外国語口コミ改善レポート',
      off2Desc: '英語・繁体字・韓国語などの口コミを言語とテーマで集計し、原因、直す優先順位、返信の文例を1冊にまとめます。',
      off2Cta: 'レポートのデモを開く',
      off3Title: '免税リファンド4言語QR案内と店頭POP',
      off3Desc: 'レジでは税込で支払い、出国時の税関確認後に返金される流れを、店頭のQRページとA4 POPで説明します。2026年11月1日開始の制度に対応しています。',
      off3Cta: '免税案内のデモを開く',
      pricingTitle: '料金と試算',
      thService: '制作メニュー',
      thScope: '対象',
      thPrice: '税込・買い切り',
      row1Name: '5言語ハウスガイド＋A4 QRポスター',
      row1Scope: '1〜4物件',
      row1Price: '¥19,800 / 物件',
      row2Name: '5言語ハウスガイド＋A4 QRポスター',
      row2Scope: '5〜9物件（約15%割引）',
      row2Price: '¥16,800 / 物件',
      row3Name: '5言語ハウスガイド＋A4 QRポスター',
      row3Scope: '10物件以上（約25%割引）',
      row3Price: '¥14,800 / 物件',
      row4Name: '外国語口コミ改善レポート',
      row4Scope: '1施設',
      row4Price: '¥24,800 / 施設',
      row5Name: '免税リファンド4言語QR案内＋店頭POP',
      row5Scope: '1店舗',
      row5Price: '¥14,800 / 店舗',
      row6Name: '操作図の追加・納品後の改訂',
      row6Scope: '1箇所（IHコンロ、スマートロック、ルール変更など）',
      row6Price: '¥3,300 / 箇所',
      pricingFootnote: 'ハウスガイドの料金には、エアコン・給湯器・洗濯乾燥機・温水便座の操作図を含みます。',
      estTitle: '複数物件の試算',
      estGuideLabel: '5言語ハウスガイド（物件数、最大500）',
      estReviewLabel: '外国語口コミ改善レポート（施設数）',
      estPopLabel: '免税リファンド4言語POP（店舗数）',
      estExtraLabel: '操作図の追加（箇所数）',
      estTotalLabel: '概算合計（税込）',
      estApplyBtn: 'この内容で見積もりへ進む',
      estPrintBtn: '社内共有用のA4資料を印刷',
      estCopyLinkBtn: '試算のURLをコピー',
      termsTitle: '制作の進め方',
      t1Title: '連絡方法',
      t1Body: 'メールだけで完結します。ヒアリングシートと、設備をスマートフォンで撮影した写真をお送りください。',
      t2Title: '納期と修正',
      t2Body: '1〜4物件は、資料を受け取ってから5営業日以内に初稿をお送りします。5物件以上は個別に日程をご案内します。修正は2回まで料金に含みます。',
      t3Title: '納品データの権利',
      t3Body: 'スマホ用Webガイドと印刷用PDFの権利は、発注者に帰属します。無料の静的ホスティングで公開すれば、サーバーの維持費はかかりません。',
      t4Title: '口コミ分析の範囲',
      t4Body: '施設から提供されたデータと、利用規約で許可された公開情報だけを使います。',
      t5Title: 'お支払い',
      t5Body: '内容の確定後に請求書を発行します。銀行振込でお支払いください。複数物件をまとめた請求にも対応します。',
      quoteTitle: '見積もりを依頼する',
      fCountLabel: '物件・施設・箇所の数',
      fServiceLabel: '希望サービス',
      fLangLabel: '希望言語',
      fDeadlineLabel: '希望納期',
      fEmailLabel: 'メールアドレス',
      fSubmitBtn: '見積もり依頼文を作成する',
      outputTitle: '見積もり依頼文',
      outputEmpty: '5項目を入力して「見積もり依頼文を作成する」を押すと、メールの本文がここに表示されます。',
      copyBriefBtn: '依頼文をコピーする',
      openMailBtn: 'メールソフトで開く',
      noEmailConfigured: '公開時に受付メールアドレスを接続します。現在は見積もり依頼文のコピーが可能です。',
      quoteStatusReady: '見積もり依頼文を作成しました。コピーするか、メールソフトで開いて送信してください。',
      quoteStatusCopied: '依頼文をクリップボードにコピーしました。',
      footerTaxfree: '免税リファンド店頭POP',
      footerMinpaku: '民泊の室内掲示',
      footerReview: '外国語口コミ分析',
      footerTemplates: '返信例文（無料）',
      navReview: '口コミ分析',
      footerPricing: '料金と試算',
      langNote: '',
      pathPrint: '印刷データ',
      pathCustom: '専用の制作',
      trackShop: '免税の店頭POP',
      trackStay: '民泊の室内掲示',
      pathNote: '税込・買い切り。専用は1店舗・1物件の価格です。',
      heroCustomCta: '専用の制作を見積もる',
      specimenA: '免税店頭POP（A4）',
      specimenB: '浴室・給湯器図解（A4）',
      zoomSheet: '見本を拡大して見る',
      demoTitle: 'Web版ハウスガイドを試す'
    },
    en: {
      navTaxfree: 'Tax-free POP',
      navMinpaku: 'Room posters',
      navTemplates: 'Reply templates',
      navQuote: 'Quote',
      heroH1A: 'Multilingual signs ',
      heroH1B: 'and web guides ',
      heroH1C: 'for shops and stays',
      heroSub: 'Tax-free counter signs for shops (4 languages) and room posters for stays (5 languages). Print our data today, or have it made for your store or property.',
      taxIncl: ' (tax incl.)',
      perStore: ' / store',
      perProperty: ' / property',
      heroPrimaryCta: 'Choose a print pack',
      heroTabGuide: 'Mobile house guide',
      heroTabPoster: 'A4 QR room poster',
      stageLangLabel: 'Language',
      stageAppLabel: 'Appliance',
      stageOpenFull: 'Open full screen',
      stageOpenPoster: 'Open the printable A4',
      disclosure: 'The sample property and guest reviews shown here are fictional and created for demonstration purposes.',
      packsTitle: 'Print packs you can use today',
      packDetailLink: 'See contents and A4 samples (JA)',
      packInstantLabel: 'Print pack',
      packInstantTiming: 'ZIP download right after payment',
      packATitle: 'Tax-free refund counter signs (4 languages)',
      packAInstantContents: 'PDFs of the counter poster, register Q&A, tabletop sign and handout card, plus a file for printing them with your store name',
      packAInstantCustom: 'You type in the store name and refund method',
      packACustomLabel: 'Made for your store',
      packACustomTiming: 'First draft within 5 business days of receiving materials',
      packACustomContents: '4-language mobile guide page and A4 counter sign PDF',
      packACustomCustom: 'Matched to your refund operator, fees and store rules',
      packBTitle: 'Minpaku room posters (5 languages)',
      packBInstantContents: 'PDFs of 4 appliance diagrams, room rules and Wi-Fi sheet, plus a file for printing them with your property details',
      packBInstantCustom: 'You type in the property name, Wi-Fi, check-out time and emergency contact',
      packBCustomLabel: 'Made for your property',
      packBCustomTiming: 'First draft within 5 business days of receiving materials (1–4 properties)',
      packBCustomContents: '5-language mobile house guide and A4 QR poster PDF',
      packBCustomCustom: 'Matched to your appliances, local trash rules and house rules',
      cmpPrice: 'Price',
      cmpTiming: 'Delivery',
      cmpContents: 'Contents',
      cmpCustom: 'Your details',
      btnBuyPrintData: 'Buy the print pack',
      btnRequestCustomQuote: 'Request a custom quote',
      prepurchaseNote: 'Digital downloads cannot be refunded for change of mind. Damaged files are resent or refunded. We are not a Japanese Qualified Invoice Issuer.',
      legalLinkLabel: 'Commercial disclosure and license terms (JA)',
      offeringsTitle: 'Custom services',
      off1Title: '5-language house guide and A4 QR poster',
      off1Desc: 'A mobile guide with bath, AC, washer-dryer and Washlet diagrams, plus an A4 poster for the room. Public URL setup and QR code generation are included.',
      off1Cta: 'Open the house guide demo',
      off2Title: 'Foreign review improvement report',
      off2Desc: 'Reviews in English, Traditional Chinese, Korean and other languages are counted by language and theme, with causes, fix priorities and reply templates in one report.',
      off2Cta: 'Open the report demo',
      off3Title: 'Tax-free refund QR guide and counter POP',
      off3Desc: 'A store QR page and A4 sign in 4 languages explain that customers pay the tax-included price first and are refunded after customs confirmation. Covers the system in force since November 1, 2026.',
      off3Cta: 'Open the tax-free demo',
      pricingTitle: 'Pricing and estimate',
      thService: 'Service',
      thScope: 'Applies to',
      thPrice: 'Tax incl., one-time',
      row1Name: '5-Language House Guide + A4 QR Poster',
      row1Scope: '1–4 properties',
      row1Price: '¥19,800 / property',
      row2Name: '5-Language House Guide + A4 QR Poster',
      row2Scope: '5–9 properties (~15% off)',
      row2Price: '¥16,800 / property',
      row3Name: '5-Language House Guide + A4 QR Poster',
      row3Scope: '10+ properties (~25% off)',
      row3Price: '¥14,800 / property',
      row4Name: 'Foreign Review Improvement Report',
      row4Scope: '1 facility',
      row4Price: '¥24,800 / facility',
      row5Name: 'Tax-Free 4-Language QR Guide + Counter POP',
      row5Scope: '1 store',
      row5Price: '¥14,800 / store',
      row6Name: 'Extra diagram or post-delivery revision',
      row6Scope: '1 item (IH stove, smart lock, rule change, etc.)',
      row6Price: '¥3,300 / item',
      pricingFootnote: 'The house guide price includes AC, bath panel, washer-dryer and Washlet diagrams.',
      estTitle: 'Estimate for several properties',
      estGuideLabel: '5-language house guides (properties, up to 500)',
      estReviewLabel: 'Foreign review reports (facilities)',
      estPopLabel: 'Tax-free 4-language POPs (stores)',
      estExtraLabel: 'Extra diagrams (items)',
      estTotalLabel: 'Estimated total (tax incl.)',
      estApplyBtn: 'Continue to the quote form',
      estPrintBtn: 'Print an A4 summary for approval',
      estCopyLinkBtn: 'Copy estimate URL',
      termsTitle: 'How we work',
      t1Title: 'Contact',
      t1Body: 'Everything is handled by email. Send the hearing sheet and smartphone photos of your appliances.',
      t2Title: 'Schedule and revisions',
      t2Body: 'For 1–4 properties, the first draft arrives within 5 business days of receiving your materials. For 5 or more, we send a separate schedule. Two rounds of revisions are included.',
      t3Title: 'Ownership',
      t3Body: 'Rights to the mobile web guide and print PDFs transfer to you. On free static hosting there is no server fee.',
      t4Title: 'Review data',
      t4Body: 'We use only data you provide and public information that platform terms permit.',
      t5Title: 'Payment',
      t5Body: 'We issue an invoice for bank transfer once the scope is confirmed, including one invoice for several properties.',
      quoteTitle: 'Request a quote',
      fCountLabel: 'Number of properties, facilities or items',
      fServiceLabel: 'Service',
      fLangLabel: 'Languages',
      fDeadlineLabel: 'Timeline',
      fEmailLabel: 'Email address',
      fSubmitBtn: 'Create the quote request',
      outputTitle: 'Quote request',
      outputEmpty: 'Fill in the 5 fields and press “Create the quote request”. The email text appears here.',
      copyBriefBtn: 'Copy the request',
      openMailBtn: 'Open in email app',
      noEmailConfigured: 'A live inbox address will be connected at launch. You can copy the generated quote request now.',
      quoteStatusReady: 'Quote request ready. Copy it or open it in your email app to send.',
      quoteStatusCopied: 'Quote request copied to clipboard.',
      footerTaxfree: 'Tax-free refund counter signs (JA)',
      footerMinpaku: 'Minpaku room posters (JA)',
      footerReview: 'Foreign review report (JA)',
      footerTemplates: 'Free 4-language reply templates (JA)',
      navReview: 'Review report',
      footerPricing: 'Pricing and estimate',
      langNote: 'The product pages are in Japanese.',
      pathPrint: 'Print pack',
      pathCustom: 'Custom made',
      trackShop: 'Tax-free signs',
      trackStay: 'Room posters',
      pathNote: 'One-time prices including tax. Custom work is priced per store or property.',
      heroCustomCta: 'Get a custom quote',
      specimenA: 'Tax-free sign (A4)',
      specimenB: 'Bath panel guide (A4)',
      zoomSheet: 'Enlarge the sample',
      demoTitle: 'Try the web house guide'
    }
  };

  const APPROVAL_COPY = {
    ja: {
      title: 'YadoGuide Studio 社内共有・稟議用 サービス概要と料金表',
      badge: '1ページ完結サマリー（税込表示）',
      lead: '民泊・旅館・免税店舗向けに、給湯器やエアコンの多言語操作図・5言語スマホハウスガイド・客室掲示用A4 QRポスター等を買い切りで制作します。電話・対面訪問なし、メールのみで完結します。',
      th1: '制作メニュー',
      th2: '対象・ボリューム区分',
      th3: '料金（税込・買い切り）',
      th4: '主な納品物',
      r1: ['5言語ハウスガイド＋A4 QRポスター', '1〜4物件', '¥19,800 / 物件', '5言語スマホ用Webガイド一式、主要4設備の操作図、A4印刷用QRポスターPDF（公開URL設置対応可）'],
      r2: ['5言語ハウスガイド＋A4 QRポスター', '5〜9物件（約15%割引）', '¥16,800 / 物件'],
      r3: ['5言語ハウスガイド＋A4 QRポスター', '10物件以上（約25%割引）', '¥14,800 / 物件'],
      r4: ['外国語口コミ改善レポート', '1施設あたり', '¥24,800 / 施設', '言語・課題別レポート、優先改善リスト、英/繁/韓返信テンプレート集'],
      r5: ['免税リファンド4言語QR案内＋店頭POP', '1店舗あたり（2026年11月制度対応）', '¥14,800 / 店舗', '日/英/繁/韓 店頭QR案内ページ、レジ横掲示用A4印刷POP PDF'],
      r6: ['追加設備の操作図作成・納品後の改訂', '1箇所あたり（IHコンロ・スマートロック等）', '¥3,300 / 箇所', '新規設備パネル図の追加またはルール変更の更新'],
      estHead: '現在のシミュレーター試算結果',
      box1Title: '運用条件・納品仕様',
      box1Items: [
        'やり取りはメールのみで完結（電話営業・訪問なし）',
        '初稿目安：1〜4物件は資料受領から5営業日以内（5物件以上は個別ご案内）',
        '修正2回まで基本料金に含む',
        '納品データ（Webガイド一式・印刷用PDF）の権利は発注者に帰属',
        '無料静的ホスティングへの初期設置対応によりサーバー維持費0円運用が可能'
      ],
      box2Title: '法令・データ取り扱い方針',
      box2Items: [
        '外国語口コミ分析は、施設様ご提供データまたは利用規約上許可された公開情報の範囲のみで実施',
        '免税POPは2026年11月1日開始のリファンド方式（税込支払い・90日以内税関確認・別送廃止）に準拠',
        'デモサイト掲載の物件・口コミは説明用の架空データです'
      ],
      footLeft: 'YadoGuide Studio（社内回覧・稟議添付用）',
      footRight: '表示価格はすべて税込・買い切りです'
    },
    en: {
      title: 'YadoGuide Studio — 1-Page Internal Approval Summary',
      badge: 'Tax-Included Buyout Pricing',
      lead: 'Fixed-price 5-language mobile room guides, illustrated bath/AC control panels, printable A4 QR room posters, foreign review audits, and Nov 2026 tax-free counter POPs. Email-only workflow.',
      th1: 'Service',
      th2: 'Volume Tier / Unit',
      th3: 'Price (tax incl.)',
      th4: 'Deliverables',
      r1: ['5-Language House Guide + A4 QR Poster', '1–4 properties', '¥19,800 / property', '5-language mobile web guide, 4 core appliance diagrams, print-ready A4 QR poster PDF (hosting setup supported)'],
      r2: ['5-Language House Guide + A4 QR Poster', '5–9 properties (~15% off)', '¥16,800 / property'],
      r3: ['5-Language House Guide + A4 QR Poster', '10+ properties (~25% off)', '¥14,800 / property'],
      r4: ['Foreign Review Audit Report', 'Per facility', '¥24,800 / facility', 'Language & theme breakdown, prioritized fixes, polite EN / ZH-TW / KO reply templates'],
      r5: ['Nov 2026 Tax-Free 4-Lang Guide + POP', 'Per store (Nov 1, 2026 rule)', '¥14,800 / store', 'JA / EN / ZH-TW / KO storefront QR guide page + print-ready A4 counter POP PDF'],
      r6: ['Additional diagram or post-delivery revision', 'Per item (IH stove, smart lock, etc.)', '¥3,300 / item', 'New equipment control diagram or updated house rule section'],
      estHead: 'Current Estimator Summary',
      box1Title: 'Operational Terms & Ownership',
      box1Items: [
        'Email-only delivery (no sales calls or on-site visits)',
        'Turnaround: within 5 business days for 1–4 properties (custom schedule for 5+)',
        'Up to 2 revision rounds included in base price',
        'Full rights to web guide files and print PDFs belong to the client',
        'Initial static hosting & QR setup supported for ¥0/month ongoing server fees'
      ],
      box2Title: 'Compliance & Data Scope',
      box2Items: [
        'Review audits use client-exported CSVs or permitted public listings only (no unauthorized scraping)',
        'Tax-free POP reflects Nov 1, 2026 refund rules (pay tax upfront, 90-day customs check, separate postal shipping abolished)',
        'Sample properties and reviews shown in demos are fictional'
      ],
      footLeft: 'YadoGuide Studio (Internal Approval Summary)',
      footRight: 'All prices tax-included, one-time buyout'
    }
  };

  const HERO_POSTER_COPY = {
    ja: {
      room: 'サンプル物件：鴨川ステイ京都 302号室',
      title: '客室ガイド・設備操作のご案内',
      qrNote: 'QR配置見本（納品時に公開URLのQRを生成）',
      rules: [
        '室内は土足厳禁です',
        '22:00〜8:00は静粛時間です',
        'チェックアウトは10:00まで'
      ]
    },
    en: {
      room: 'Sample: Kamo River Stay Kyoto — Room 302',
      title: 'Room Guide & Appliance Controls',
      qrNote: 'QR placement preview (live URL QR generated on delivery)',
      rules: [
        'Please remove shoes at entrance',
        'Quiet hours: 22:00–08:00',
        'Check-out by 10:00'
      ]
    },
    'zh-TW': {
      room: '範例房源：鴨川京都旅宿 302室',
      title: '房內設備與住宿指南',
      qrNote: 'QR 配置預覽（交付時生成正式網址 QR）',
      rules: [
        '進入室內請脫鞋',
        '安靜時段：22:00〜08:00',
        '退房時間：上午 10:00 前'
      ]
    },
    'zh-CN': {
      room: '示例房源：鸭川京都旅宿 302室',
      title: '房内设备与入住指南',
      qrNote: 'QR 位置预览（交付时生成正式网址 QR）',
      rules: [
        '进入室内请脱鞋',
        '安静时段：22:00〜08:00',
        '退房时间：上午 10:00 前'
      ]
    },
    ko: {
      room: '샘플 숙소: 가모가와 스테이 교토 302호',
      title: '객실 안내 및 가전 조작 가이드',
      qrNote: 'QR 배치 미리보기 (납품 시 실제 URL QR 생성)',
      rules: [
        '실내에서는 신발을 벗어 주세요',
        '정숙 시간: 22:00~08:00',
        '체크아웃: 오전 10:00까지'
      ]
    }
  };

  function initIndexPage() {
    const params = getParams();
    let uiLang = params.get('lang') === 'en' ? 'en' : 'ja';
    let heroTab = params.get('preview') === 'poster' ? 'poster' : 'guide';
    let stageLang = ['ja', 'en', 'zh-TW', 'zh-CN', 'ko'].indexOf(params.get('demoLang')) !== -1
      ? params.get('demoLang')
      : 'ja';
    let stageApp = ['bath', 'ac', 'washer', 'washlet'].indexOf(params.get('appliance')) !== -1
      ? params.get('appliance')
      : 'bath';
    let selectedControlId = null;
    let lastQuoteSubmission = null;
    let lastGeneratedBrief = '';
    let lastQuoteStatusKey = null;

    const estState = {
      guides: params.has('guides') ? clampInt(params.get('guides'), 0, 500) : 1,
      reviews: params.has('reviews') ? clampInt(params.get('reviews'), 0, 100) : 0,
      pops: params.has('pops') ? clampInt(params.get('pops'), 0, 100) : 0,
      extras: params.has('extras') ? clampInt(params.get('extras'), 0, 100) : 0
    };

    /* Pre-select requested service when arriving via ?service=guide|review|taxfree|extra|combo */
    const preselectedService = params.get('service');
    const initialServiceSelect = document.getElementById('q-service');
    if (
      initialServiceSelect &&
      ['guide', 'review', 'taxfree', 'extra', 'combo'].indexOf(preselectedService) !== -1
    ) {
      initialServiceSelect.value = preselectedService;
      if (preselectedService === 'taxfree') {
        const initialLangSelect = document.getElementById('q-languages');
        if (initialLangSelect && initialLangSelect.options.length > 1) {
          initialLangSelect.selectedIndex = 1;
        }
      }
    }

    const qrSlot = document.getElementById('hero-poster-qr');
    if (qrSlot && globalScope.YadoAppliances) {
      qrSlot.innerHTML = globalScope.YadoAppliances.renderSampleQrSvg('poster-preview-qr', 'QR placement preview');
    }

    function renderApprovalSheet(res) {
      const sheet = document.getElementById('print-approval-sheet');
      if (!sheet) return;
      const copy = APPROVAL_COPY[uiLang] || APPROVAL_COPY.ja;
      sheet.setAttribute('lang', toHtmlLang(uiLang));

      const setTxt = function (id, txt) {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
      };
      setTxt('app-title', copy.title);
      setTxt('app-badge', copy.badge);
      setTxt('app-lead', copy.lead);
      setTxt('app-th1', copy.th1);
      setTxt('app-th2', copy.th2);
      setTxt('app-th3', copy.th3);
      setTxt('app-th4', copy.th4);
      setTxt('app-est-head', copy.estHead);
      setTxt('app-box1-title', copy.box1Title);
      setTxt('app-box2-title', copy.box2Title);
      setTxt('app-foot-left', copy.footLeft);
      setTxt('app-foot-right', copy.footRight);

      const tbody = document.getElementById('approval-table-body');
      if (tbody) {
        tbody.innerHTML =
          '<tr><td>' + escapeHtml(copy.r1[0]) + '</td><td>' + escapeHtml(copy.r1[1]) + '</td><td>' + escapeHtml(copy.r1[2]) + '</td><td rowspan="3">' + escapeHtml(copy.r1[3]) + '</td></tr>' +
          '<tr><td>' + escapeHtml(copy.r2[0]) + '</td><td>' + escapeHtml(copy.r2[1]) + '</td><td>' + escapeHtml(copy.r2[2]) + '</td></tr>' +
          '<tr><td>' + escapeHtml(copy.r3[0]) + '</td><td>' + escapeHtml(copy.r3[1]) + '</td><td>' + escapeHtml(copy.r3[2]) + '</td></tr>' +
          '<tr><td>' + escapeHtml(copy.r4[0]) + '</td><td>' + escapeHtml(copy.r4[1]) + '</td><td>' + escapeHtml(copy.r4[2]) + '</td><td>' + escapeHtml(copy.r4[3]) + '</td></tr>' +
          '<tr><td>' + escapeHtml(copy.r5[0]) + '</td><td>' + escapeHtml(copy.r5[1]) + '</td><td>' + escapeHtml(copy.r5[2]) + '</td><td>' + escapeHtml(copy.r5[3]) + '</td></tr>' +
          '<tr><td>' + escapeHtml(copy.r6[0]) + '</td><td>' + escapeHtml(copy.r6[1]) + '</td><td>' + escapeHtml(copy.r6[2]) + '</td><td>' + escapeHtml(copy.r6[3]) + '</td></tr>';
      }

      const b1 = document.getElementById('app-box1-list');
      if (b1) b1.innerHTML = copy.box1Items.map(function (i) { return '<li>' + escapeHtml(i) + '</li>'; }).join('');
      const b2 = document.getElementById('app-box2-list');
      if (b2) b2.innerHTML = copy.box2Items.map(function (i) { return '<li>' + escapeHtml(i) + '</li>'; }).join('');

      const printSummaryEl = document.getElementById('approval-estimate-summary');
      if (printSummaryEl) {
        const parts = [];
        if (res.guides > 0) {
          parts.push(uiLang === 'en'
            ? ('5-Language House Guide + A4 QR Poster: ' + res.guides + ' properties (' + formatYen(res.guideUnitPrice) + '/unit) = ' + formatYen(res.guideSubtotal))
            : ('5言語ハウスガイド＋A4 QRポスター：' + res.guides + '物件（単価 ' + formatYen(res.guideUnitPrice) + '）= ' + formatYen(res.guideSubtotal)));
        }
        if (res.reviews > 0) {
          parts.push(uiLang === 'en'
            ? ('Foreign Review Audit: ' + res.reviews + ' facilities = ' + formatYen(res.reviewSubtotal))
            : ('外国語口コミ改善レポート：' + res.reviews + '施設 = ' + formatYen(res.reviewSubtotal)));
        }
        if (res.pops > 0) {
          parts.push(uiLang === 'en'
            ? ('Tax-Free 4-Lang POP: ' + res.pops + ' stores = ' + formatYen(res.popSubtotal))
            : ('免税リファンド4言語POP：' + res.pops + '店舗 = ' + formatYen(res.popSubtotal)));
        }
        if (res.extras > 0) {
          parts.push(uiLang === 'en'
            ? ('Additional diagrams: ' + res.extras + ' items = ' + formatYen(res.extraSubtotal))
            : ('追加設備の操作図：' + res.extras + '箇所 = ' + formatYen(res.extraSubtotal)));
        }
        if (parts.length > 0) {
          const totalLabel = uiLang === 'en' ? ('Estimated Total: ' + formatYen(res.total) + ' (tax incl.)') : ('合計：' + formatYen(res.total) + '（税込）');
          printSummaryEl.innerHTML = parts.map(escapeHtml).join('<br>') + '<br><strong>' + escapeHtml(totalLabel) + '</strong>';
        } else {
          printSummaryEl.textContent = uiLang === 'en' ? 'Base rate: ¥19,800 / property (tax incl.)' : '1物件基準：19,800円（税込）';
        }
      }
    }

    function updateQuoteOutputUI() {
      const briefPre = document.getElementById('quote-brief-pre');
      const copyBriefBtn = document.getElementById('copy-brief-btn');
      const mailtoLink = document.getElementById('mailto-brief-link');
      const recipientNote = document.getElementById('quote-recipient-note');
      const quoteStatusEl = document.getElementById('quote-status');
      const langSelect = document.getElementById('q-languages');
      const deadlineSelect = document.getElementById('q-deadline');
      const dict = LP_STRINGS[uiLang];

      if (!lastQuoteSubmission) {
        if (briefPre) briefPre.textContent = dict.outputEmpty;
        if (copyBriefBtn) copyBriefBtn.disabled = true;
        if (mailtoLink) mailtoLink.classList.add('is-hidden');
        if (recipientNote) recipientNote.textContent = CONFIG.contactEmail ? '' : dict.noEmailConfigured;
        if (quoteStatusEl) quoteStatusEl.textContent = '';
        return;
      }

      /* Resolve localized option text using stored indices when JA/EN toggles */
      const resolvedLanguages = (langSelect && langSelect.options[lastQuoteSubmission.langIndex])
        ? langSelect.options[lastQuoteSubmission.langIndex].textContent
        : lastQuoteSubmission.languages;
      const resolvedDeadline = (deadlineSelect && deadlineSelect.options[lastQuoteSubmission.deadlineIndex])
        ? deadlineSelect.options[lastQuoteSubmission.deadlineIndex].textContent
        : lastQuoteSubmission.deadline;

      const built = buildQuoteBrief({
        count: lastQuoteSubmission.count,
        service: lastQuoteSubmission.service,
        languages: resolvedLanguages,
        deadline: resolvedDeadline,
        email: lastQuoteSubmission.email,
        estState: lastQuoteSubmission.estSnapshot,
        uiLang: uiLang
      });

      lastGeneratedBrief = built.body;
      if (briefPre) briefPre.textContent = built.body;
      if (copyBriefBtn) copyBriefBtn.disabled = false;

      if (quoteStatusEl && lastQuoteStatusKey && dict[lastQuoteStatusKey]) {
        quoteStatusEl.textContent = dict[lastQuoteStatusKey];
      }

      const hasLiveInbox = Boolean(CONFIG.contactEmail && CONFIG.contactEmail.trim() && !/\.example$/i.test(CONFIG.contactEmail.trim()));
      if (hasLiveInbox) {
        if (mailtoLink) {
          mailtoLink.setAttribute('href', 'mailto:' + encodeURIComponent(CONFIG.contactEmail.trim()) + '?subject=' + encodeURIComponent(built.subject) + '&body=' + encodeURIComponent(built.body));
          mailtoLink.classList.remove('is-hidden');
        }
        if (recipientNote) {
          recipientNote.textContent = (uiLang === 'en' ? 'Recipient: ' : '送信先メールアドレス：') + CONFIG.contactEmail.trim();
        }
      } else {
        if (mailtoLink) {
          mailtoLink.classList.add('is-hidden');
          mailtoLink.removeAttribute('href');
        }
        if (recipientNote) {
          recipientNote.textContent = dict.noEmailConfigured;
        }
      }
    }

    function updateDemoForwardLinks() {
      const suffix = uiLang === 'en' ? '?lang=en' : '';
      document.querySelectorAll('[data-demo-href]').forEach(function (a) {
        a.setAttribute('href', a.getAttribute('data-demo-href') + suffix);
      });
    }

    function applyUiLanguage() {
      const dict = LP_STRINGS[uiLang];
      document.documentElement.lang = toHtmlLang(uiLang);
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
          el.textContent = dict[key];
        }
      });
      document.querySelectorAll('[data-ui-lang]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-ui-lang') === uiLang ? 'true' : 'false');
      });

      const appShortLabels = uiLang === 'en'
        ? { bath: 'Bath', ac: 'AC', washer: 'Washer', washlet: 'Washlet' }
        : { bath: '給湯器', ac: 'エアコン', washer: '洗濯乾燥機', washlet: '温水便座' };
      document.querySelectorAll('[data-stage-app]').forEach(function (btn) {
        const id = btn.getAttribute('data-stage-app');
        if (appShortLabels[id]) btn.textContent = appShortLabels[id];
      });

      const serviceSelect = document.getElementById('q-service');
      if (serviceSelect) {
        const sMap = uiLang === 'en'
          ? {
              guide: '5-Language House Guide + A4 QR Poster',
              review: 'Foreign Review Audit Report',
              taxfree: 'Nov 2026 Tax-Free 4-Lang QR Guide + Counter POP',
              extra: 'Additional appliance diagram or post-delivery revision',
              combo: 'Combined services'
            }
          : {
              guide: '5言語ハウスガイド＋A4 QRポスター',
              review: '外国語口コミ改善レポート',
              taxfree: '免税リファンド4言語QR案内＋店頭POP',
              extra: '追加設備の操作図作成・納品後の改訂',
              combo: '複数サービスの組み合わせ'
            };
        Array.prototype.forEach.call(serviceSelect.options, function (opt) {
          if (sMap[opt.value]) opt.textContent = sMap[opt.value];
        });
      }

      const langSelect = document.getElementById('q-languages');
      if (langSelect) {
        const lLabels = uiLang === 'en'
          ? [
              '5 languages (JA, EN, ZH-TW, ZH-CN, KO)',
              '4 languages (JA, EN, ZH-TW, KO)',
              '2 languages (JA, EN)',
              'Other (specify in email)'
            ]
          : [
              '5言語（日本語・English・繁體中文・简体中文・한국어）',
              '4言語（日本語・English・繁體中文・한국어）',
              '2言語（日本語・English）',
              'その他（メール本文に追記）'
            ];
        Array.prototype.forEach.call(langSelect.options, function (opt, i) {
          if (lLabels[i]) {
            opt.value = lLabels[i];
            opt.textContent = lLabels[i];
          }
        });
      }

      const deadlineSelect = document.getElementById('q-deadline');
      if (deadlineSelect) {
        const dLabels = uiLang === 'en'
          ? [
              'Fastest (within 5 business days for 1–4 properties)',
              'Within 2 weeks',
              'Within 1 month',
              'Undecided (estimate only first)'
            ]
          : [
              '最短（1〜4物件は資料受領から5営業日以内）',
              '2週間以内',
              '1ヶ月以内',
              '時期未定・まず概算見積もりのみ'
            ];
        Array.prototype.forEach.call(deadlineSelect.options, function (opt, i) {
          if (dLabels[i]) {
            opt.value = dLabels[i];
            opt.textContent = dLabels[i];
          }
        });
      }

      updateDemoForwardLinks();
      renderEstimator({ syncInputs: true });
      updateQuoteOutputUI();
    }

    function renderHeroStage() {
      const poster = HERO_POSTER_COPY[stageLang] || HERO_POSTER_COPY.ja;
      const htmlLang = toHtmlLang(stageLang);
      const guidePanel = document.getElementById('hero-panel-guide');
      const posterPanel = document.getElementById('hero-panel-poster');
      const applianceRow = document.getElementById('hero-appliance-row');
      const roomEl = document.getElementById('hero-poster-room');
      const titleEl = document.getElementById('hero-poster-title');
      const qrNoteEl = document.getElementById('hero-poster-qr-note');
      const rulesEl = document.getElementById('hero-poster-rules');
      const mobileTitleEl = document.getElementById('hero-mobile-title');
      const openFullEl = document.getElementById('hero-open-full-demo');
      const openPosterEl = document.getElementById('hero-open-poster-print');

      if (guidePanel) guidePanel.setAttribute('lang', htmlLang);
      if (posterPanel) posterPanel.setAttribute('lang', htmlLang);

      if (heroTab === 'poster') {
        if (guidePanel) guidePanel.classList.add('is-hidden');
        if (posterPanel) posterPanel.classList.remove('is-hidden');
        if (applianceRow) applianceRow.classList.add('is-hidden');
      } else {
        if (guidePanel) guidePanel.classList.remove('is-hidden');
        if (posterPanel) posterPanel.classList.add('is-hidden');
        if (applianceRow) applianceRow.classList.remove('is-hidden');
      }

      document.querySelectorAll('[data-hero-tab]').forEach(function (tab) {
        tab.setAttribute('aria-selected', tab.getAttribute('data-hero-tab') === heroTab ? 'true' : 'false');
      });

      if (roomEl) roomEl.textContent = poster.room;
      if (titleEl) titleEl.textContent = poster.title;
      if (qrNoteEl) qrNoteEl.textContent = poster.qrNote;
      if (rulesEl) {
        rulesEl.innerHTML = poster.rules.map(function (r) {
          return '<li>' + escapeHtml(r) + '</li>';
        }).join('');
      }
      if (globalScope.YadoAppliances) {
        const appInfo = globalScope.YadoAppliances.APPLIANCE_DATA[stageApp];
        if (mobileTitleEl && appInfo) {
          mobileTitleEl.textContent = appInfo.title[stageLang] || appInfo.title.ja;
        }
        const widgetSlot = document.getElementById('hero-appliance-slot');
        globalScope.YadoAppliances.renderWidget(widgetSlot, {
          applianceId: stageApp,
          lang: stageLang,
          compact: false,
          showKeyList: false,
          selectedControlId: selectedControlId,
          onSelectControl: function (ctrlId) {
            selectedControlId = ctrlId;
          }
        });
      }
      if (openFullEl) {
        openFullEl.setAttribute('href', './demo-guide.html?lang=' + encodeURIComponent(stageLang) + '&appliance=' + encodeURIComponent(stageApp));
      }
      if (openPosterEl) {
        openPosterEl.setAttribute('href', './demo-guide.html?lang=' + encodeURIComponent(stageLang) + '&view=poster');
      }

      document.querySelectorAll('[data-stage-lang]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-stage-lang') === stageLang ? 'true' : 'false');
      });
      document.querySelectorAll('[data-stage-app]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-stage-app') === stageApp ? 'true' : 'false');
      });
    }

    function renderEstimator(opts) {
      const syncInputs = Boolean(opts && opts.syncInputs);
      const res = calculateEstimate(estState);

      const guideRange = document.getElementById('est-guides-range');
      const guideNum = document.getElementById('est-guides-num');
      const reviewNum = document.getElementById('est-reviews-num');
      const popNum = document.getElementById('est-pops-num');
      const extraNum = document.getElementById('est-extras-num');

      if (guideRange) guideRange.value = String(Math.min(50, res.guides));
      if (syncInputs) {
        if (guideNum) guideNum.value = String(res.guides);
        if (reviewNum) reviewNum.value = String(res.reviews);
        if (popNum) popNum.value = String(res.pops);
        if (extraNum) extraNum.value = String(res.extras);
      }

      const badge = document.getElementById('est-discount-badge');
      if (badge) {
        if (res.guideDiscountPct > 0) {
          const saving = 19800 - res.guideUnitPrice;
          badge.classList.remove('is-hidden');
          badge.textContent = uiLang === 'en'
            ? ('~' + res.guideDiscountPct + '% off (' + formatYen(res.guideUnitPrice) + '/unit)')
            : ('約' + res.guideDiscountPct + '%割引（' + saving.toLocaleString('ja-JP') + '円引き）単価 ' + formatYen(res.guideUnitPrice));
        } else {
          badge.classList.add('is-hidden');
          badge.textContent = '';
        }
      }

      const breakdownEl = document.getElementById('est-breakdown');
      if (breakdownEl) {
        const lines = [];
        if (res.guides > 0) {
          const label = uiLang === 'en'
            ? ('House Guide (' + res.guides + ' × ' + formatYen(res.guideUnitPrice) + ')')
            : ('5言語ハウスガイド（' + res.guides + '物件 × ' + formatYen(res.guideUnitPrice) + '）');
          lines.push('<div class="breakdown-line"><span>' + escapeHtml(label) + '</span><span class="tabular">' + formatYen(res.guideSubtotal) + '</span></div>');
        }
        if (res.reviews > 0) {
          const label = uiLang === 'en'
            ? ('Review Audit (' + res.reviews + ' × ¥24,800)')
            : ('外国語口コミ改善レポート（' + res.reviews + '施設 × ¥24,800）');
          lines.push('<div class="breakdown-line"><span>' + escapeHtml(label) + '</span><span class="tabular">' + formatYen(res.reviewSubtotal) + '</span></div>');
        }
        if (res.pops > 0) {
          const label = uiLang === 'en'
            ? ('Tax-Free 4-Lang POP (' + res.pops + ' × ¥14,800)')
            : ('免税リファンド4言語POP（' + res.pops + '店舗 × ¥14,800）');
          lines.push('<div class="breakdown-line"><span>' + escapeHtml(label) + '</span><span class="tabular">' + formatYen(res.popSubtotal) + '</span></div>');
        }
        if (res.extras > 0) {
          const label = uiLang === 'en'
            ? ('Additional Diagrams (' + res.extras + ' × ¥3,300)')
            : ('追加設備の操作図（' + res.extras + '箇所 × ¥3,300）');
          lines.push('<div class="breakdown-line"><span>' + escapeHtml(label) + '</span><span class="tabular">' + formatYen(res.extraSubtotal) + '</span></div>');
        }
        if (lines.length === 0) {
          const emptyMsg = uiLang === 'en' ? 'Select at least 1 item above.' : 'いずれかの数量を1以上にしてください。';
          lines.push('<div class="breakdown-line"><span>' + escapeHtml(emptyMsg) + '</span><span class="tabular">¥0</span></div>');
        }
        breakdownEl.innerHTML = lines.join('');
      }

      const totalEl = document.getElementById('est-total');
      if (totalEl) totalEl.textContent = formatYen(res.total);

      renderApprovalSheet(res);
    }

    function updateEstimatorField(field, rawValue, normalizeInputEl) {
      const max = field === 'guides' ? 500 : 100;
      const trimmed = String(rawValue || '').trim();
      const parsed = trimmed === '' ? 0 : clampInt(trimmed, 0, max);
      estState[field] = parsed;
      if (normalizeInputEl) {
        normalizeInputEl.value = String(parsed);
      }
      syncUrlParams({
        guides: estState.guides,
        reviews: estState.reviews || '',
        pops: estState.pops || '',
        extras: estState.extras || ''
      });
      renderEstimator({ syncInputs: false });
    }

    /* Bind UI Language Toggle */
    document.querySelectorAll('[data-ui-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        uiLang = btn.getAttribute('data-ui-lang');
        syncUrlParams({ lang: uiLang });
        applyUiLanguage();
      });
    });

    /* Bind Hero 2-Tab Switcher & Live Controls */
    const heroTabButtons = Array.prototype.slice.call(document.querySelectorAll('[data-hero-tab]'));
    heroTabButtons.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        heroTab = tab.getAttribute('data-hero-tab') === 'poster' ? 'poster' : 'guide';
        syncUrlParams({ preview: heroTab });
        renderHeroStage();
      });
      tab.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const nextIdx = (idx + 1) % heroTabButtons.length;
          const nextTab = heroTabButtons[nextIdx];
          heroTab = nextTab.getAttribute('data-hero-tab') === 'poster' ? 'poster' : 'guide';
          syncUrlParams({ preview: heroTab });
          renderHeroStage();
          nextTab.focus();
        }
      });
    });

    document.querySelectorAll('[data-stage-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        stageLang = btn.getAttribute('data-stage-lang');
        syncUrlParams({ demoLang: stageLang });
        renderHeroStage();
      });
    });

    document.querySelectorAll('[data-stage-app]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        stageApp = btn.getAttribute('data-stage-app');
        selectedControlId = null;
        syncUrlParams({ appliance: stageApp });
        renderHeroStage();
      });
    });

    /* Bind Estimator Inputs — never overwrite active input mid-typing; normalize on change/blur */
    const guideRange = document.getElementById('est-guides-range');
    const guideNum = document.getElementById('est-guides-num');
    const reviewNum = document.getElementById('est-reviews-num');
    const popNum = document.getElementById('est-pops-num');
    const extraNum = document.getElementById('est-extras-num');

    if (guideRange) {
      guideRange.addEventListener('input', function () {
        updateEstimatorField('guides', guideRange.value, guideNum);
      });
    }

    [
      { el: guideNum, field: 'guides' },
      { el: reviewNum, field: 'reviews' },
      { el: popNum, field: 'pops' },
      { el: extraNum, field: 'extras' }
    ].forEach(function (binding) {
      if (!binding.el) return;
      binding.el.addEventListener('input', function () {
        updateEstimatorField(binding.field, binding.el.value, null);
      });
      binding.el.addEventListener('change', function () {
        updateEstimatorField(binding.field, binding.el.value, binding.el);
      });
      binding.el.addEventListener('blur', function () {
        updateEstimatorField(binding.field, binding.el.value, binding.el);
      });
    });

    const applyBtn = document.getElementById('est-apply-btn');
    if (applyBtn) {
      applyBtn.addEventListener('click', function () {
        const res = calculateEstimate(estState);
        const countInput = document.getElementById('q-count');
        const serviceInput = document.getElementById('q-service');

        const activeTypes = [];
        if (res.guides > 0) activeTypes.push({ key: 'guide', qty: res.guides });
        if (res.reviews > 0) activeTypes.push({ key: 'review', qty: res.reviews });
        if (res.pops > 0) activeTypes.push({ key: 'taxfree', qty: res.pops });
        if (res.extras > 0) activeTypes.push({ key: 'extra', qty: res.extras });

        if (activeTypes.length === 1) {
          if (serviceInput) serviceInput.value = activeTypes[0].key;
          if (countInput) countInput.value = String(activeTypes[0].qty);
        } else if (activeTypes.length > 1) {
          const sumQty = activeTypes.reduce(function (acc, item) { return acc + item.qty; }, 0);
          if (serviceInput) serviceInput.value = 'combo';
          if (countInput) countInput.value = String(Math.min(500, Math.max(1, sumQty)));
        } else {
          if (serviceInput) serviceInput.value = 'guide';
          if (countInput) countInput.value = '1';
        }

        const quoteSection = document.getElementById('quote-form');
        if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
        if (countInput) countInput.focus();
      });
    }

    const printApprovalBtn = document.getElementById('est-print-btn');
    if (printApprovalBtn) {
      printApprovalBtn.addEventListener('click', function () {
        window.print();
      });
    }

    const copyLinkBtn = document.getElementById('est-copy-link-btn');
    const estStatusEl = document.getElementById('est-status');
    if (copyLinkBtn) {
      copyLinkBtn.addEventListener('click', function () {
        syncUrlParams({
          lang: uiLang,
          guides: estState.guides,
          reviews: estState.reviews || '',
          pops: estState.pops || '',
          extras: estState.extras || ''
        });
        copyToClipboard(window.location.href).then(function () {
          if (estStatusEl) {
            estStatusEl.textContent = uiLang === 'en' ? 'Estimate link copied.' : '見積もり状態のURLをコピーしました。';
          }
        });
      });
    }

    /* 5-Field Quote Form */
    const quoteForm = document.getElementById('quote-request-form');
    const copyBriefBtn = document.getElementById('copy-brief-btn');
    const quoteStatus = document.getElementById('quote-status');

    if (quoteForm) {
      quoteForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const countEl = document.getElementById('q-count');
        const serviceEl = document.getElementById('q-service');
        const langEl = document.getElementById('q-languages');
        const deadlineEl = document.getElementById('q-deadline');
        const emailEl = document.getElementById('q-email');

        const emailErr = document.getElementById('q-email-error');
        const countErr = document.getElementById('q-count-error');
        if (emailErr) emailErr.textContent = '';
        if (countErr) countErr.textContent = '';

        const validation = validateQuoteInput({
          countRaw: countEl ? countEl.value : '',
          emailRaw: emailEl ? emailEl.value : '',
          emailNativeValid: emailEl && typeof emailEl.checkValidity === 'function' ? emailEl.checkValidity() : true
        });

        if (!validation.countValid && countErr) {
          countErr.textContent = uiLang === 'en' ? 'Enter a whole number from 1 to 500.' : '1〜500の半角整数を入力してください。';
        }
        if (!validation.emailValid && emailErr) {
          emailErr.textContent = uiLang === 'en' ? 'Enter a valid email address.' : '有効なメールアドレスを入力してください。';
        }
        if (!validation.valid) return;

        lastQuoteSubmission = {
          count: validation.count,
          service: serviceEl ? serviceEl.value : 'guide',
          languages: langEl ? langEl.value : '',
          langIndex: langEl ? langEl.selectedIndex : 0,
          deadline: deadlineEl ? deadlineEl.value : '',
          deadlineIndex: deadlineEl ? deadlineEl.selectedIndex : 0,
          email: validation.email,
          estSnapshot: {
            guides: estState.guides,
            reviews: estState.reviews,
            pops: estState.pops,
            extras: estState.extras
          }
        };

        lastQuoteStatusKey = 'quoteStatusReady';
        updateQuoteOutputUI();
      });
    }

    if (copyBriefBtn) {
      copyBriefBtn.addEventListener('click', function () {
        if (!lastGeneratedBrief) return;
        copyToClipboard(lastGeneratedBrief).then(function () {
          lastQuoteStatusKey = 'quoteStatusCopied';
          if (quoteStatus) {
            quoteStatus.textContent = LP_STRINGS[uiLang].quoteStatusCopied;
          }
        });
      });
    }

    applyUiLanguage();
    renderHeroStage();
  }

  /* =========================================================================
   * PAGE 2: demo-guide.html (5-Language Digital House Guide + A4 QR Poster)
   * ========================================================================= */
  const GUIDE_COPY = {
    ja: {
      back: 'YadoGuide Studio へ戻る',
      disclosure: '掲載している物件と口コミは、説明用に作成した架空のものです。',
      btnToPoster: 'A4ポスター印刷プレビュー',
      btnToGuide: 'スマホガイド表示に戻る',
      btnPrintPoster: 'A4ポスターを印刷する',
      roomTitle: '鴨川ステイ京都 302号室（架空サンプル物件）',
      roomAddr: '京都市東山区サンプル町 1-2-3 302号室',
      checkinLabel: 'チェックイン',
      checkoutLabel: 'チェックアウト',
      capacityLabel: '定員・室内ルール',
      capacityVal: '最大4名・全室禁煙・土足厳禁',
      wifiTitle: 'Wi-Fi 接続情報',
      wifiNetLabel: 'ネットワーク名（SSID）',
      wifiPassLabel: 'パスワード',
      wifiCopy: 'パスワードをコピー',
      wifiCopied: 'コピーしました',
      appTitle: '客室設備の操作ガイド（ボタンをタップ）',
      appLead: '日本語のパネル表記そのままの図から、押したいボタンを選んで確認できます。',
      trashTitle: 'ゴミの分別ルール',
      trashLead: 'キッチン下の分別箱に分けて入れてください。共用廊下には出さないでください。',
      trashItems: [
        { title: '燃えるゴミ', desc: '生ゴミ・紙くず・割り箸・ティッシュ類' },
        { title: 'プラスチック容器', desc: '食品トレイ・コンビニ袋・お菓子袋（軽くすすぐ）' },
        { title: 'ペットボトル・缶', desc: '中身を空にして軽くすすぐ。キャップは別' },
        { title: 'ビン・段ボール', desc: 'ガラス瓶は洗ってカゴへ。段ボールは畳んで横へ' }
      ],
      checkoutTitle: 'チェックアウト前の確認リスト（10:00まで）',
      checklist: [
        'エアコン・照明・給湯器パネルの電源を切りましたか',
        'すべての窓を施錠しましたか',
        'パスポート・充電器・冷蔵庫の忘れ物はありませんか',
        '鍵を玄関キーボックスへ戻し、ダイヤルを「0000」に回しましたか'
      ],
      emergencyTitle: '緊急連絡先・サポート',
      emRows: [
        ['警察（事件・盗難・紛失）', '110', '24時間'],
        ['救急車・消防（急病・火災）', '119', '24時間'],
        ['Japan Visitor Hotline（JNTO 多言語）', '050-3816-2787', '24時間・英/中/韓/日'],
        ['宿泊施設サポート（サンプル連絡先）', 'support-sample@yadoguide-studio.example', 'メッセージのみ']
      ]
    },
    en: {
      back: 'Back to YadoGuide Studio',
      disclosure: 'The sample property and guest reviews shown here are fictional and created for demonstration purposes.',
      btnToPoster: 'A4 QR Poster Print Preview',
      btnToGuide: 'Return to Mobile Guide',
      btnPrintPoster: 'Print A4 Poster',
      roomTitle: 'Kamo River Stay Kyoto — Room 302 (Fictional Sample)',
      roomAddr: '1-2-3 Sample-cho, Higashiyama-ku, Kyoto (Room 302)',
      checkinLabel: 'Check-in',
      checkoutLabel: 'Check-out',
      capacityLabel: 'House rules',
      capacityVal: 'Up to 4 guests, non-smoking, shoes off indoors',
      wifiTitle: 'Wi-Fi Connection',
      wifiNetLabel: 'Network (SSID)',
      wifiPassLabel: 'Password',
      wifiCopy: 'Copy password',
      wifiCopied: 'Copied',
      appTitle: 'Room Appliance Controls (Tap any button)',
      appLead: 'Select a device below, then tap the matching Japanese button to see what it does.',
      trashTitle: 'Trash Sorting Guide',
      trashLead: 'Please sort items into the labeled kitchen bins. Do not place garbage in the hallway.',
      trashItems: [
        { title: 'Burnable', desc: 'Food scraps, tissues, paper napkins, wooden chopsticks' },
        { title: 'Plastic packaging', desc: 'Food trays, snack wrappers, convenience store bags (rinse lightly)' },
        { title: 'PET bottles & Cans', desc: 'Empty and rinse lightly; remove plastic caps' },
        { title: 'Glass & Cardboard', desc: 'Rinse glass bottles; flatten cardboard boxes next to the bin' }
      ],
      checkoutTitle: 'Check-out Checklist (By 10:00)',
      checklist: [
        'Turn off the air conditioner, lights, and bath heater panel',
        'Close and lock all windows',
        'Check for passports, chargers, and items in the fridge',
        'Return the key to the door lockbox and reset the dial to 0000'
      ],
      emergencyTitle: 'Emergency & Support Numbers',
      emRows: [
        ['Police (crime, theft, lost property)', '110', '24/7'],
        ['Ambulance / Fire (medical emergency)', '119', '24/7'],
        ['Japan Visitor Hotline (JNTO Multilingual)', '050-3816-2787', '24/7 EN, ZH, KO, JA'],
        ['Sample Host Support (fictional)', 'support-sample@yadoguide-studio.example', 'Email or message']
      ]
    },
    'zh-TW': {
      back: '返回 YadoGuide Studio',
      disclosure: '本頁刊載的房源與評價皆為說明用途製作之虛構範例。（掲載している物件と口コミは、説明用に作成した架空のものです。）',
      btnToPoster: 'A4 海報列印預覽',
      btnToGuide: '返回手機指南',
      btnPrintPoster: '列印 A4 海報',
      roomTitle: '鴨川京都旅宿 302室（虛構範例房源）',
      roomAddr: '京都市東山區範例町 1-2-3 302室',
      checkinLabel: '入住時間',
      checkoutLabel: '退房時間',
      capacityLabel: '住宿規定',
      capacityVal: '最多 4 人、全室禁菸、室內脫鞋',
      wifiTitle: 'Wi-Fi 連線資訊',
      wifiNetLabel: '網路名稱（SSID）',
      wifiPassLabel: '密碼',
      wifiCopy: '複製密碼',
      wifiCopied: '已複製',
      appTitle: '房內設備操作指南（點擊按鍵查看說明）',
      appLead: '請先選擇設備，再點擊圖中對應的日文按鍵即可查看中文說明。',
      trashTitle: '垃圾分類方式',
      trashLead: '請分類投入廚房下方的分類桶，請勿放置於公共走廊。',
      trashItems: [
        { title: '可燃垃圾', desc: '廚餘、紙屑、衛生紙、免洗筷' },
        { title: '塑膠包裝', desc: '食品托盤、超商塑膠袋、零食包裝（簡單沖洗）' },
        { title: '寶特瓶・鐵鋁罐', desc: '倒空並簡單沖洗，瓶蓋請分開' },
        { title: '玻璃瓶・紙箱', desc: '玻璃瓶沖淨放入籃內，紙箱壓平放於一旁' }
      ],
      checkoutTitle: '退房前確認清單（上午 10:00 前）',
      checklist: [
        '已關閉冷氣、電燈與熱水器面板電源',
        '已鎖好所有窗戶',
        '已確認護照、充電器及冰箱內無遺漏物品',
        '已將鑰匙放回門外鑰匙盒並將密碼歸零至 0000'
      ],
      emergencyTitle: '緊急聯絡電話與支援',
      emRows: [
        ['警察（報案・遺失物）', '110', '24 小時'],
        ['救護車・消防（急病・火災）', '119', '24 小時'],
        ['Japan Visitor Hotline（JNTO 多語支援）', '050-3816-2787', '24 小時 繁中・英・韓・日'],
        ['住宿管理範例信箱', 'support-sample@yadoguide-studio.example', '僅限訊息']
      ]
    },
    'zh-CN': {
      back: '返回 YadoGuide Studio',
      disclosure: '本页展示的房源与评价均为说明用途制作的虚构示例。（掲載している物件と口コミは、説明用に作成した架空のものです。）',
      btnToPoster: 'A4 海报打印预览',
      btnToGuide: '返回手机指南',
      btnPrintPoster: '打印 A4 海报',
      roomTitle: '鸭川京都旅宿 302室（虚构示例房源）',
      roomAddr: '京都市东山区示例町 1-2-3 302室',
      checkinLabel: '入住时间',
      checkoutLabel: '退房时间',
      capacityLabel: '入住规定',
      capacityVal: '最多 4 人、全室禁烟、室内脱鞋',
      wifiTitle: 'Wi-Fi 连接信息',
      wifiNetLabel: '网络名称（SSID）',
      wifiPassLabel: '密码',
      wifiCopy: '复制密码',
      wifiCopied: '已复制',
      appTitle: '房内设备操作指南（点击按键查看说明）',
      appLead: '先选择设备，再点击图中对应的日文按键即可查看中文解释。',
      trashTitle: '垃圾分类说明',
      trashLead: '请分类投入厨房下方的垃圾桶，请勿将垃圾放在公共走廊。',
      trashItems: [
        { title: '可燃垃圾', desc: '厨余、纸屑、纸巾、一次性筷子' },
        { title: '塑料包装', desc: '食品托盘、便利店塑料袋、零食袋（简单冲洗）' },
        { title: '塑料瓶・易拉罐', desc: '倒空并简单冲洗，瓶盖请拧下分开' },
        { title: '玻璃瓶・纸箱', desc: '玻璃瓶冲洗后放入篮内，纸箱压平放在旁边' }
      ],
      checkoutTitle: '退房前确认清单（上午 10:00 前）',
      checklist: [
        '已关闭空调、灯光与热水器面板电源',
        '已锁好所有窗户',
        '已确认护照、充电器与冰箱内无遗漏物品',
        '已将钥匙放回门外密码盒并将数字拨回 0000'
      ],
      emergencyTitle: '紧急联系电话与支持',
      emRows: [
        ['警察（报警・失物）', '110', '24 小时'],
        ['急救・消防（急病・火警）', '119', '24 小时'],
        ['Japan Visitor Hotline（JNTO 多语热线）', '050-3816-2787', '24 小时 中・英・韩・日'],
        ['住宿管理示例邮箱', 'support-sample@yadoguide-studio.example', '仅限邮件']
      ]
    },
    ko: {
      back: 'YadoGuide Studio로 돌아가기',
      disclosure: '이 페이지의 숙소와 후기는 설명을 위해 작성된 가상의 샘플입니다. (掲載している物件と口コミは、説明用に作成した架空のものです。)',
      btnToPoster: 'A4 포스터 인쇄 미리보기',
      btnToGuide: '모바일 가이드로 돌아가기',
      btnPrintPoster: 'A4 포스터 인쇄하기',
      roomTitle: '가모가와 스테이 교토 302호 (가상 샘플 숙소)',
      roomAddr: '교토시 히가시야마구 샘플초 1-2-3 302호',
      checkinLabel: '체크인',
      checkoutLabel: '체크아웃',
      capacityLabel: '이용 규칙',
      capacityVal: '최대 4인, 전 객실 금연, 실내 신발 금지',
      wifiTitle: 'Wi-Fi 연결 정보',
      wifiNetLabel: '네트워크 (SSID)',
      wifiPassLabel: '비밀번호',
      wifiCopy: '비밀번호 복사',
      wifiCopied: '복사됨',
      appTitle: '객실 가전 조작 가이드 (버튼을 눌러 확인)',
      appLead: '기기를 선택한 뒤 그림 속 일본어 버튼을 누르면 한국어 설명이 표시됩니다.',
      trashTitle: '쓰레기 분리배출 안내',
      trashLead: '주방 아래 분리수거함에 나누어 버려 주세요. 복도에 두지 마세요.',
      trashItems: [
        { title: '타는 쓰레기', desc: '음식물 찌꺼기, 휴지, 종이류, 나무젓가락' },
        { title: '플라스틱 포장재', desc: '식품 트레이, 편의점 봉투, 과자 봉지 (가볍게 헹굼)' },
        { title: '페트병・캔', desc: '내용물을 비우고 가볍게 헹군 뒤 뚜껑은 분리' },
        { title: '유리병・종이상자', desc: '유리병은 헹궈 바구니에, 박스는 접어서 옆에 배치' }
      ],
      checkoutTitle: '체크아웃 전 확인 사항 (오전 10:00까지)',
      checklist: [
        '에어컨, 조명, 보일러 패널 전원을 껐는지 확인',
        '모든 창문을 잠갔는지 확인',
        '여권, 충전기, 냉장고 안에 두고 가는 물건이 없는지 확인',
        '열쇠를 현관 키박스에 넣고 다이얼을 0000으로 돌렸는지 확인'
      ],
      emergencyTitle: '긴급 연락처 및 지원',
      emRows: [
        ['경찰 (사건・분실)', '110', '24시간'],
        ['구급차・소방 (응급・화재)', '119', '24시간'],
        ['Japan Visitor Hotline (JNTO 다국어)', '050-3816-2787', '24시간 한・영・중・일'],
        ['숙소 지원 (샘플 이메일)', 'support-sample@yadoguide-studio.example', '메시지 전용']
      ]
    }
  };

  function initDemoGuidePage() {
    const params = getParams();
    const validLangs = ['ja', 'en', 'zh-TW', 'zh-CN', 'ko'];
    let lang = validLangs.indexOf(params.get('lang')) !== -1 ? params.get('lang') : 'ja';
    let applianceId = ['bath', 'ac', 'washer', 'washlet'].indexOf(params.get('appliance')) !== -1
      ? params.get('appliance')
      : 'bath';
    let viewMode = params.get('view') === 'poster' ? 'poster' : 'guide';
    let selectedControlId = params.get('control') || null;

    const posterQrSlot = document.getElementById('a4-poster-qr-slot');
    if (posterQrSlot && globalScope.YadoAppliances) {
      posterQrSlot.innerHTML = globalScope.YadoAppliances.renderSampleQrSvg('a4-qr-svg', 'QR placement preview');
    }

    function renderViewMode() {
      const guideView = document.getElementById('guide-view');
      const posterView = document.getElementById('poster-view');
      const toggleBtn = document.getElementById('toggle-poster-btn');
      const copy = GUIDE_COPY[lang] || GUIDE_COPY.ja;

      if (viewMode === 'poster') {
        if (guideView) guideView.classList.add('is-hidden');
        if (posterView) posterView.classList.remove('is-hidden');
        if (toggleBtn) {
          toggleBtn.textContent = copy.btnToGuide;
          toggleBtn.classList.remove('btn-primary');
          toggleBtn.classList.add('btn-secondary');
        }
      } else {
        if (guideView) guideView.classList.remove('is-hidden');
        if (posterView) posterView.classList.add('is-hidden');
        if (toggleBtn) {
          toggleBtn.textContent = copy.btnToPoster;
          toggleBtn.classList.remove('btn-secondary');
          toggleBtn.classList.add('btn-primary');
        }
      }
    }

    function renderGuide() {
      const copy = GUIDE_COPY[lang] || GUIDE_COPY.ja;
      const htmlLang = toHtmlLang(lang);
      document.documentElement.lang = htmlLang;
      const guideView = document.getElementById('guide-view');
      if (guideView) guideView.setAttribute('lang', htmlLang);

      const backLink = document.getElementById('guide-back-link');
      if (backLink) {
        backLink.setAttribute('href', lang === 'en' ? './index.html?lang=en' : './index.html');
      }

      const textMap = {
        'guide-back-link': copy.back,
        'guide-disclosure': copy.disclosure,
        'guide-room-title': copy.roomTitle,
        'guide-room-addr': copy.roomAddr,
        'guide-checkin-label': copy.checkinLabel,
        'guide-checkout-label': copy.checkoutLabel,
        'guide-capacity-label': copy.capacityLabel,
        'guide-capacity-val': copy.capacityVal,
        'guide-wifi-title': copy.wifiTitle,
        'guide-wifi-net-label': copy.wifiNetLabel,
        'guide-wifi-pass-label': copy.wifiPassLabel,
        'guide-wifi-copy-btn': copy.wifiCopy,
        'guide-app-title': copy.appTitle,
        'guide-app-lead': copy.appLead,
        'guide-trash-title': copy.trashTitle,
        'guide-trash-lead': copy.trashLead,
        'guide-checkout-title': copy.checkoutTitle,
        'guide-emergency-title': copy.emergencyTitle,
        'poster-print-btn': copy.btnPrintPoster
      };

      Object.keys(textMap).forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.textContent = textMap[id];
      });

      copy.trashItems.forEach(function (item, idx) {
        const tEl = document.getElementById('trash-title-' + idx);
        const dEl = document.getElementById('trash-desc-' + idx);
        if (tEl) tEl.textContent = item.title;
        if (dEl) dEl.textContent = item.desc;
      });

      copy.checklist.forEach(function (labelText, idx) {
        const span = document.getElementById('check-text-' + idx);
        if (span) span.textContent = labelText;
      });

      const emBody = document.getElementById('guide-emergency-body');
      if (emBody) {
        emBody.innerHTML = copy.emRows.map(function (row) {
          return '<tr><td>' + escapeHtml(row[0]) + '</td><td class="mono">' + escapeHtml(row[1]) + '</td><td>' + escapeHtml(row[2]) + '</td></tr>';
        }).join('');
      }

      if (globalScope.YadoAppliances) {
        document.querySelectorAll('[data-guide-app]').forEach(function (btn) {
          const id = btn.getAttribute('data-guide-app');
          const appObj = globalScope.YadoAppliances.APPLIANCE_DATA[id];
          if (appObj) btn.textContent = appObj.title[lang] || appObj.title.ja;
          btn.setAttribute('aria-pressed', id === applianceId ? 'true' : 'false');
        });

        const widgetSlot = document.getElementById('guide-appliance-slot');
        globalScope.YadoAppliances.renderWidget(widgetSlot, {
          applianceId: applianceId,
          lang: lang,
          compact: false,
          selectedControlId: selectedControlId,
          onSelectControl: function (ctrlId) {
            selectedControlId = ctrlId;
            syncUrlParams({ control: ctrlId });
          }
        });
      }

      document.querySelectorAll('[data-guide-lang]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-guide-lang') === lang ? 'true' : 'false');
      });

      renderViewMode();
    }

    document.querySelectorAll('[data-guide-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lang = btn.getAttribute('data-guide-lang');
        syncUrlParams({ lang: lang });
        renderGuide();
      });
    });

    document.querySelectorAll('[data-guide-app]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applianceId = btn.getAttribute('data-guide-app');
        selectedControlId = null;
        syncUrlParams({ appliance: applianceId, control: '' });
        renderGuide();
      });
    });

    const togglePosterBtn = document.getElementById('toggle-poster-btn');
    if (togglePosterBtn) {
      togglePosterBtn.addEventListener('click', function () {
        viewMode = viewMode === 'poster' ? 'guide' : 'poster';
        syncUrlParams({ view: viewMode });
        renderViewMode();
      });
    }

    const printBtn = document.getElementById('poster-print-btn');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }

    const wifiCopyBtn = document.getElementById('guide-wifi-copy-btn');
    if (wifiCopyBtn) {
      wifiCopyBtn.addEventListener('click', function () {
        const copy = GUIDE_COPY[lang] || GUIDE_COPY.ja;
        copyToClipboard('kyoto302stay').then(function () {
          wifiCopyBtn.textContent = copy.wifiCopied;
          setTimeout(function () {
            wifiCopyBtn.textContent = copy.wifiCopy;
          }, 1800);
        });
      });
    }

    renderGuide();
  }

  /* =========================================================================
   * PAGE 3: demo-review-audit.html (Foreign Review Intelligence Report)
   * ========================================================================= */
  const REVIEW_DATA = {
    langCounts: { all: 120, en: 52, 'zh-TW': 41, ko: 27 },
    monthlyTrend: {
      labels: {
        ja: ['7月', '8月', '9月', '10月', '11月', '12月'],
        en: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      },
      all: [18, 22, 16, 21, 24, 19],
      en: [8, 10, 7, 9, 10, 8],
      'zh-TW': [6, 7, 5, 7, 9, 7],
      ko: [4, 5, 4, 5, 5, 4]
    },
    themes: [
      {
        id: 'appliance',
        priority: { ja: '高（即時対応）', en: 'High (Immediate)' },
        title: { ja: '給湯器・エアコン操作の誤解と夜間問い合わせ', en: 'Bath heater & AC control confusion causing late-night calls' },
        counts: { all: 34, en: 16, 'zh-TW': 11, ko: 7 },
        rootCause: {
          ja: '客室パネルが日本語表記のみで、「暖房」の予熱待機時間や「ふろ自動／追いだき」の違いが伝わっていない。',
          en: 'Wall panels and remotes are Japanese-only; guests cannot distinguish heating warm-up delay or Auto Fill vs Reheat.'
        },
        fix: {
          ja: '客室に5言語QR操作ガイドと給湯器パネル図を設置（空だき警告を朱色で明記）。夜間対応を大幅に削減。',
          en: 'Mount a 5-language QR room guide with illustrated bath/AC control diagrams (including empty-tub hazard warnings).'
        },
        quotes: {
          all: '“Could not figure out which button warmed the bath water; all labels were in Kanji.” (EN) / 「暖氣按了半天沒熱風，以為故障。」(ZH-TW)',
          en: '“Could not figure out which button warmed the bath water; all labels were in Kanji.”',
          'zh-TW': '「冬天開暖氣等了好幾分鐘沒熱風，差點半夜打電話給櫃檯。」',
          ko: '“욕조에 물을 받으려는데 버튼이 전부 한자라 어떤 걸 눌러야 할지 몰랐습니다.”'
        }
      },
      {
        id: 'luggage',
        priority: { ja: '高', en: 'High' },
        title: { ja: 'チェックイン前後の荷物預かり・宅配便手続きの不明瞭さ', en: 'Unclear luggage storage & TA-Q-BIN forwarding rules' },
        counts: { all: 26, en: 13, 'zh-TW': 8, ko: 5 },
        rootCause: {
          ja: '予約確認メールに「何時から荷物を預けられるか」「宅急便の発送締切時間」が記載されておらず、フロントで混雑が発生。',
          en: 'Booking confirmation lacks storage hours and next-day courier cutoff times, creating lobby bottlenecks.'
        },
        fix: {
          ja: '到着3日前メールに荷物預かり時間と宅配便の記入例を多言語で追記し、ロビーにも1枚案内を掲示。',
          en: 'Add storage hours and forwarding cutoffs to pre-arrival messages and place a concise lobby notice.'
        },
        quotes: {
          all: '“We were unsure if the ryokan accepted Yamato luggage delivery the day before.” (EN)',
          en: '“We were unsure if the ryokan accepted Yamato luggage delivery the day before.”',
          'zh-TW': '「想從大阪先寄大行李到旅館，但不確定退房後能否代寄去東京。」',
          ko: '“체크인 전에 짐을 맡길 수 있는지 안내가 없어 역 코인라커를 찾느라 시간을 썼습니다.”'
        }
      },
      {
        id: 'onsen',
        priority: { ja: '中', en: 'Medium' },
        title: { ja: '大浴場の入浴マナー・タトゥー可否の事前説明不足', en: 'Public bath etiquette & tattoo cover policy unclear before arrival' },
        counts: { all: 21, en: 11, 'zh-TW': 6, ko: 4 },
        rootCause: {
          ja: '予約サイトの説明に貸切風呂・カバーシール可否の記載がなく、到着後に知って不満につながるケースがある。',
          en: 'OTA descriptions omit private bath booking and tattoo cover sticker policies, causing surprises at check-in.'
        },
        fix: {
          ja: 'OTA施設情報とチェックイン案内に「カバーシール2枚まで可／貸切風呂45分予約制」を3言語で統一記載。',
          en: 'Standardize tattoo cover sticker limits and private bath booking rules across OTA listings and check-in cards.'
        },
        quotes: {
          all: '“Wish the tattoo sticker rule was stated clearly on the booking page before arrival.” (EN)',
          en: '“Wish the tattoo sticker rule was stated clearly on the booking page before arrival.”',
          'zh-TW': '「大浴場的毛巾能不能帶進池裡，現場標示只有日文看不太懂。」',
          ko: '“작은 타투가 있는데 프런트에서 스티커를 받을 수 있는지 미리 알았으면 좋았을 것 같습니다.”'
        }
      },
      {
        id: 'dietary',
        priority: { ja: '中', en: 'Medium' },
        title: { ja: '朝食のアレルギー・ベジタリアン対応締切の認識違い', en: 'Misunderstood cutoff for breakfast allergy & vegetarian requests' },
        counts: { all: 18, en: 6, 'zh-TW': 8, ko: 4 },
        rootCause: {
          ja: '到着当日に食事制限を申し出る宿泊客が多く、仕入れ都合で対応できず評価が下がっている。',
          en: 'Guests request vegetarian or allergen-free meals at check-in, after kitchen prep cutoffs have passed.'
        },
        fix: {
          ja: '予約完了時と宿泊5日前の定型メッセージに「食事変更は3日前まで」と対応可能な食材範囲を明記。',
          en: 'State the 3-day advance dietary notice deadline clearly in booking and 5-day pre-arrival messages.'
        },
        quotes: {
          all: '「預約時備註不吃牛肉，但入住時才知道高湯含魚介類無法當天更換。」(ZH-TW)',
          en: '“Did not realize dashi broth uses fish stock until breakfast morning.”',
          'zh-TW': '「預約時備註吃素，但入住當天被告知來不及調整高湯食材。」',
          ko: '“갑각류 알레르기를 체크인 때 말씀드렸는데 사전 신청이 필요하다고 해 아쉬웠습니다.”'
        }
      },
      {
        id: 'access',
        priority: { ja: '低', en: 'Low' },
        title: { ja: '夜間・雨天時の駅から宿までの目印不足', en: 'Walking directions from station hard to follow after dark' },
        counts: { all: 14, en: 6, 'zh-TW': 5, ko: 3 },
        rootCause: {
          ja: '地図アプリのピンが裏口側を指すため、夜間にスーツケースを引いた宿泊客が迷いやすい。',
          en: 'Map pins route guests to the service alley; travelers with suitcases struggle at night.'
        },
        fix: {
          ja: '主要曲がり角4箇所の写真付き徒歩ルートと、タクシー運転手に見せる日本語住所カードをガイドに追加。',
          en: 'Add a 4-photo walking landmark strip and a Japanese taxi address card inside the digital guide.'
        },
        quotes: {
          all: '“Google Maps led us to the back lane in the rain; a photo of the main entrance would help.” (EN)',
          en: '“Google Maps led us to the back lane in the rain; a photo of the main entrance would help.”',
          'zh-TW': '「晚上拖著大行李照地圖走進小巷，入口招牌比較暗容易錯過。」',
          ko: '“비가 오는 저녁에 지도 앱이 뒷골목으로 안내해서 정문을 찾는 데 조금 헤맸습니다.”'
        }
      }
    ],
    replies: [
      {
        id: 'reply-en',
        htmlLang: 'en',
        langName: 'English',
        purpose: { ja: '設備操作の戸惑いに対する丁寧な返信例（改善済みを伝達）', en: 'Polite response addressing room appliance confusion' },
        body: 'Thank you for staying with us and sharing your helpful feedback. We apologize for the inconvenience with the Japanese-only bath and air conditioner controls during your stay. Based on your comment, we have placed a 5-language illustrated QR guide in every room so future guests can check every button easily. We hope to welcome you back on your next visit to Japan.'
      },
      {
        id: 'reply-zhtw',
        htmlLang: 'zh-Hant',
        langName: '繁體中文',
        purpose: { ja: '食事制限・事前連絡ルールに関する丁寧な返信例', en: 'Polite Traditional Chinese response regarding dietary cutoff' },
        body: '感謝您入住本館並留下寶貴的意見。關於早餐食材調整未能即時滿足您的需求，我們深感抱歉。為了讓旅客在入住前能清楚確認，我們已將「過敏與素食需求需於入住 3 日前通知」及高湯成分說明更新至預約確認信與行前指南中。誠摯期盼未來能再次為您服務。'
      },
      {
        id: 'reply-ko',
        htmlLang: 'ko',
        langName: '한국어',
        purpose: { ja: '荷物預かり・アクセス案内に関する丁寧な返信例', en: 'Polite Korean response regarding luggage storage & directions' },
        body: '저희 숙소를 이용해 주시고 소중한 후기를 남겨 주셔서 감사합니다. 체크인 전 수하물 보관 시간과 정문 위치 안내가 충분하지 못해 불편을 드린 점 사과드립니다. 앞으로는 예약 확정 메시지와 객실 안내 페이지에 수하물 보관 가능 시간과 사진이 포함된 도보 경로를 한국어로 함께 안내하겠습니다. 다음 여행에서도 다시 뵙기를 바랍니다.'
      }
    ]
  };

  function initDemoReviewPage() {
    const params = getParams();
    let uiLang = params.get('lang') === 'en' ? 'en' : 'ja';
    let filter = ['all', 'en', 'zh-TW', 'ko'].indexOf(params.get('filter')) !== -1 ? params.get('filter') : 'all';
    const expanded = { appliance: true };

    function updateExpandAllButton() {
      const btn = document.getElementById('rev-expand-all-btn');
      if (!btn) return;
      const allOpen = REVIEW_DATA.themes.every(function (t) { return Boolean(expanded[t.id]); });
      btn.textContent = uiLang === 'en'
        ? (allOpen ? 'Collapse all' : 'Expand all')
        : (allOpen ? 'すべて閉じる' : 'すべて展開');
      btn.setAttribute('aria-pressed', allOpen ? 'true' : 'false');
    }

    function renderCharts() {
      const langSvg = document.getElementById('chart-lang-breakdown');
      if (langSvg) {
        const items = [
          { key: 'en', label: 'English', count: 52 },
          { key: 'zh-TW', label: '繁體中文', count: 41 },
          { key: 'ko', label: '한국어', count: 27 }
        ];
        const maxCount = 60;
        const rows = items.map(function (it, idx) {
          const y = 26 + idx * 44;
          const barW = Math.round((it.count / maxCount) * 210);
          const active = filter === 'all' || filter === it.key;
          const fill = active ? '#151514' : '#B5AFA3';
          return (
            '<text x="12" y="' + (y + 12) + '" font-size="13" fill="#151514" font-family="BIZ UDPGothic, sans-serif">' + escapeHtml(it.label) + '</text>' +
            '<line x1="92" y1="' + (y + 8) + '" x2="302" y2="' + (y + 8) + '" stroke="#D7D2C8" stroke-width="2" />' +
            '<line x1="92" y1="' + (y + 8) + '" x2="' + (92 + barW) + '" y2="' + (y + 8) + '" stroke="' + fill + '" stroke-width="6" />' +
            '<rect x="' + (92 + barW - 4) + '" y="' + (y + 4) + '" width="8" height="8" fill="' + fill + '" />' +
            '<text x="314" y="' + (y + 12) + '" font-size="13" font-weight="700" fill="#151514" font-family="BIZ UDPGothic, sans-serif">' + it.count + '</text>'
          );
        }).join('');

        langSvg.innerHTML =
          '<line x1="92" y1="14" x2="92" y2="152" stroke="#151514" stroke-width="1" />' +
          rows;
      }

      /* Straight-line + square-mark monthly trend chart */
      const trendSvg = document.getElementById('chart-monthly-trend');
      if (trendSvg) {
        const series = REVIEW_DATA.monthlyTrend[filter] || REVIEW_DATA.monthlyTrend.all;
        const labels = REVIEW_DATA.monthlyTrend.labels[uiLang] || REVIEW_DATA.monthlyTrend.labels.ja;
        const maxY = filter === 'all' ? 30 : 15;
        const left = 36;
        const right = 340;
        const top = 20;
        const bottom = 132;
        const stepX = (right - left) / (series.length - 1);

        const coords = series.map(function (val, idx) {
          const x = Math.round(left + idx * stepX);
          const y = Math.round(bottom - (val / maxY) * (bottom - top));
          return { x: x, y: y, val: val, label: labels[idx] };
        });

        const polylinePoints = coords.map(function (pt) { return pt.x + ',' + pt.y; }).join(' ');
        const gridLines = [0, 0.5, 1].map(function (ratio) {
          const gy = Math.round(bottom - ratio * (bottom - top));
          const gVal = Math.round(ratio * maxY);
          return (
            '<line x1="' + left + '" y1="' + gy + '" x2="' + right + '" y2="' + gy + '" stroke="#D7D2C8" stroke-width="1" />' +
            '<text x="28" y="' + (gy + 4) + '" text-anchor="end" font-size="11" fill="#55524C" font-family="BIZ UDPGothic, sans-serif">' + gVal + '</text>'
          );
        }).join('');

        const markers = coords.map(function (pt) {
          return (
            '<rect x="' + (pt.x - 4) + '" y="' + (pt.y - 4) + '" width="8" height="8" fill="#151514" />' +
            '<text x="' + pt.x + '" y="' + (pt.y - 9) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#151514" font-family="BIZ UDPGothic, sans-serif">' + pt.val + '</text>' +
            '<text x="' + pt.x + '" y="152" text-anchor="middle" font-size="11" fill="#55524C" font-family="BIZ UDPGothic, sans-serif">' + escapeHtml(pt.label) + '</text>'
          );
        }).join('');

        trendSvg.innerHTML =
          gridLines +
          '<line x1="' + left + '" y1="' + bottom + '" x2="' + right + '" y2="' + bottom + '" stroke="#151514" stroke-width="1" />' +
          '<polyline fill="none" stroke="#151514" stroke-width="2" points="' + polylinePoints + '" />' +
          markers;
      }
    }

    function renderThemes(restoreFocusId) {
      const tbody = document.getElementById('review-theme-tbody');
      if (!tbody) return;
      const totalForFilter = REVIEW_DATA.langCounts[filter] || 120;
      const maxMentions = REVIEW_DATA.themes[0].counts[filter] || 1;

      tbody.innerHTML = REVIEW_DATA.themes.map(function (theme) {
        const count = theme.counts[filter] || 0;
        const pct = Math.round((count / totalForFilter) * 100);
        const barW = Math.max(8, Math.round((count / maxMentions) * 120));
        const isOpen = Boolean(expanded[theme.id]);
        const toggleLabel = uiLang === 'en'
          ? (isOpen ? 'Hide details' : 'Show details')
          : (isOpen ? '詳細を閉じる' : '詳細を見る');
        const detailId = 'theme-detail-' + theme.id;

        const mainRow =
          '<tr class="theme-row" data-theme-toggle="' + theme.id + '">' +
            '<td><strong>' + escapeHtml(theme.title[uiLang]) + '</strong></td>' +
            '<td class="tabular">' +
              '<span class="bar-track" aria-hidden="true"><span class="bar-fill" style="width:' + barW + 'px"></span></span>' +
              '<strong>' + count + '</strong> (' + pct + '%)' +
            '</td>' +
            '<td>' + escapeHtml(theme.priority[uiLang]) + '</td>' +
            '<td><button type="button" class="theme-row-toggle" data-theme-btn="' + theme.id + '" aria-controls="' + detailId + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' + escapeHtml(toggleLabel) + '</button></td>' +
          '</tr>';

        /* Always render detail row in DOM; hide collapsed ones on screen only so print shows all 5 themes */
        const detailClass = isOpen ? 'theme-detail-row' : 'theme-detail-row is-collapsed-screen';
        const detailRow =
          '<tr id="' + detailId + '" class="' + detailClass + '">' +
            '<td colspan="4">' +
              '<div class="theme-detail-grid">' +
                '<div>' +
                  '<strong>' + (uiLang === 'en' ? 'Root cause' : '発生原因') + '</strong>' +
                  '<p>' + escapeHtml(theme.rootCause[uiLang]) + '</p>' +
                  '<p class="disclosure-note" style="margin-top:8px;">' + (uiLang === 'en' ? 'Sample review excerpt: ' : '架空サンプル抜粋：') + escapeHtml(theme.quotes[filter] || theme.quotes.all) + '</p>' +
                '</div>' +
                '<div>' +
                  '<strong>' + (uiLang === 'en' ? 'Priority fix' : '優先改善アクション') + '</strong>' +
                  '<p>' + escapeHtml(theme.fix[uiLang]) + '</p>' +
                '</div>' +
              '</div>' +
            '</td>' +
          '</tr>';

        return mainRow + detailRow;
      }).join('');

      tbody.querySelectorAll('[data-theme-toggle]').forEach(function (row) {
        row.addEventListener('click', function () {
          const id = row.getAttribute('data-theme-toggle');
          expanded[id] = !expanded[id];
          renderThemes(id);
        });
      });

      if (restoreFocusId) {
        const focusBtn = tbody.querySelector('[data-theme-btn="' + restoreFocusId + '"]');
        if (focusBtn && typeof focusBtn.focus === 'function') {
          focusBtn.focus();
        }
      }

      updateExpandAllButton();
    }

    function renderReplies() {
      const container = document.getElementById('review-replies-list');
      if (!container) return;
      container.innerHTML = REVIEW_DATA.replies.map(function (rep) {
        const btnLabel = uiLang === 'en' ? 'Copy reply template' : '返信文をコピー';
        return (
          '<article class="reply-item">' +
            '<div class="reply-item-head">' +
              '<div class="reply-meta"><strong>' + escapeHtml(rep.langName) + '</strong><span>' + escapeHtml(rep.purpose[uiLang]) + '</span></div>' +
              '<button type="button" class="btn btn-secondary btn-small" data-copy-reply="' + rep.id + '">' + escapeHtml(btnLabel) + '</button>' +
            '</div>' +
            '<div class="reply-text" lang="' + escapeHtml(rep.htmlLang) + '">' + escapeHtml(rep.body) + '</div>' +
          '</article>'
        );
      }).join('');

      container.querySelectorAll('[data-copy-reply]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-copy-reply');
          const found = REVIEW_DATA.replies.find(function (r) { return r.id === id; });
          if (!found) return;
          copyToClipboard(found.body).then(function () {
            const orig = btn.textContent;
            btn.textContent = uiLang === 'en' ? 'Copied' : 'コピーしました';
            setTimeout(function () { btn.textContent = orig; }, 1600);
          });
        });
      });
    }

    function renderPageText() {
      document.documentElement.lang = toHtmlLang(uiLang);
      const backLink = document.getElementById('rev-back');
      if (backLink) {
        backLink.setAttribute('href', uiLang === 'en' ? './index.html?lang=en' : './index.html');
      }

      const map = uiLang === 'en'
        ? {
            'rev-back': 'Back to YadoGuide Studio',
            'rev-disclosure': 'The sample property and guest reviews shown here are fictional and created for demonstration purposes.',
            'rev-title': 'Foreign Guest Review Audit Report — Asagiri Ryokan (Fictional Sample, 18 Rooms)',
            'rev-scope': 'Scope: 120 fictional foreign-language reviews (July–December). Actual reports analyze client-exported review CSVs or permitted public listings only—never unauthorized scraping.',
            'rev-filter-label': 'Filter by review language',
            'rev-filter-all': 'All (120)',
            'rev-chart1-title': 'Review volume by language (120 sample reviews)',
            'rev-chart2-title': 'Monthly friction mentions',
            'rev-table-title': 'Top 5 friction themes & concrete fixes',
            'rev-table-lead': 'Click any row to inspect the root cause, sample excerpt, and recommended fix.',
            'rev-th-theme': 'Friction theme',
            'rev-th-count': 'Mentions',
            'rev-th-priority': 'Priority',
            'rev-th-action': 'Details',
            'rev-reply-title': 'Copyable polite multilingual reply templates',
            'rev-print-btn': 'Print report'
          }
        : {
            'rev-back': 'YadoGuide Studio へ戻る',
            'rev-disclosure': '掲載している物件と口コミは、説明用に作成した架空のものです。',
            'rev-title': '外国語口コミ改善レポート：あさぎり旅館（架空サンプル・全18室）',
            'rev-scope': '分析対象：架空の外国語口コミ120件（7月〜12月）。実際の納品では、施設様からご提供いただいたエクスポートデータまたは利用規約上許可された公開情報の範囲のみで分析します（無断スクレイピングは行いません）。',
            'rev-filter-label': '口コミ言語で絞り込む',
            'rev-filter-all': 'すべて (120)',
            'rev-chart1-title': '言語別の口コミ件数（全120件）',
            'rev-chart2-title': '月別の課題言及件数推移',
            'rev-table-title': '改善優先度トップ5の課題テーマ',
            'rev-table-lead': '各行をクリックすると、発生原因・改善アクション・架空サンプル抜粋が開きます。',
            'rev-th-theme': '課題テーマ',
            'rev-th-count': '言及件数',
            'rev-th-priority': '改善優先度',
            'rev-th-action': '詳細',
            'rev-reply-title': 'そのまま使える丁寧な多言語返信テンプレート',
            'rev-print-btn': 'レポートを印刷'
          };

      Object.keys(map).forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.textContent = map[id];
      });

      document.querySelectorAll('[data-rev-lang]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-rev-lang') === uiLang ? 'true' : 'false');
      });
      document.querySelectorAll('[data-rev-filter]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-rev-filter') === filter ? 'true' : 'false');
      });

      renderCharts();
      renderThemes(null);
      renderReplies();
    }

    document.querySelectorAll('[data-rev-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        uiLang = btn.getAttribute('data-rev-lang');
        syncUrlParams({ lang: uiLang });
        renderPageText();
      });
    });

    document.querySelectorAll('[data-rev-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filter = btn.getAttribute('data-rev-filter');
        syncUrlParams({ filter: filter });
        renderPageText();
      });
    });

    const expandAllBtn = document.getElementById('rev-expand-all-btn');
    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', function () {
        const allOpen = REVIEW_DATA.themes.every(function (t) { return Boolean(expanded[t.id]); });
        REVIEW_DATA.themes.forEach(function (t) {
          expanded[t.id] = !allOpen;
        });
        renderThemes(null);
      });
    }

    const printBtn = document.getElementById('rev-print-btn');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }

    renderPageText();
  }

  /* =========================================================================
   * PAGE 4: demo-taxfree-pop.html (Nov 2026 Tax-Free Refund 4-Lang POP)
   * ========================================================================= */
  const TAXFREE_COPY = {
    ja: {
      back: 'YadoGuide Studio へ戻る',
      disclosure: '掲載している物件と口コミは、説明用に作成した架空のものです。（本ページの店舗名「鴨川クラフト京都」も架空のサンプルです）',
      btnToPop: 'A4店頭POP印刷プレビュー',
      btnToGuide: '4言語QR案内表示に戻る',
      btnPrintPop: 'A4店頭POPを印刷する',
      storeName: '鴨川クラフト京都（架空サンプル店舗）',
      title: '2026年11月開始：免税手続き（リファンド方式）のご案内',
      lead: '2026年11月1日より、日本の免税制度は「店頭では税込価格でお支払いいただき、出国時の税関確認後に返金する方式」に変わりました。',
      stepsTitle: 'お買い上げから返金までの4ステップ',
      steps: [
        { head: 'レジでは「税込価格」でお支払いください', body: 'お会計時にパスポート原本をご提示いただき、購入記録と返金受取方法（クレジットカード等）を登録します。' },
        { head: '1店舗・1日あたり税抜5,000円以上が対象です', body: '一般物品と消耗品の区分は廃止され、合計で税抜5,000円以上であれば対象になります。' },
        { head: '購入日の翌日から90日以内に、空港・港の税関で確認', body: '出国時に空港・港の免税確認端末（または対象となるVisit Japan Web手続き）で、購入品の国外持ち出し確認を受けてください。' },
        { head: '税関確認の完了後、登録した方法へ返金されます', body: '確認完了後、店舗または免税返金事業者から返金されます（返金事業者により所定の手数料がかかる場合があります）。' }
      ],
      changesTitle: '2026年11月1日からの主な変更点',
      changesRows: [
        ['店頭でのお支払い', '税込価格でお支払い（出国後に返金）'],
        ['一般物品・消耗品の区分', '廃止（合算して税抜5,000円以上）'],
        ['消耗品の1日50万円上限', '廃止'],
        ['特殊包装（密封袋）', '廃止（ただし出国時に日本国外へ持ち出す必要あり）'],
        ['購入者自身による別送（郵便・宅配便での海外発送）', '2025年3月31日で廃止済み（ご自身で携帯して出国してください。店舗手配の直接海外発送は別の輸出手続きとなります）']
      ],
      qaTitle: 'レジでよくあるご質問',
      qas: [
        { q: 'なぜ今レジで消費税を払う必要があるのですか？', a: '2026年11月1日施行の日本の新免税制度（リファンド方式）により、国内での不正転売を防ぐため、出国時に税関で国外持ち出しを確認したあとで返金する仕組みに統一されました。' },
        { q: '免税用の密封袋（特殊包装）に入れてもらえますか？', a: '新制度では特殊包装は廃止されました。通常のショッピングバッグでお渡ししますが、返金を受けるには出国時にご自身で日本国外へ持ち出す必要があります。' },
        { q: '買った商品を郵便局から自宅へ別送できますか？', a: '購入者様ご自身で手配する別送（郵便・国際宅配便）は2025年3月31日で廃止されました。空港・港までご自身で携帯して税関確認を受けてください。' }
      ]
    },
    en: {
      back: 'Back to YadoGuide Studio',
      disclosure: 'The sample property and guest reviews shown here are fictional and created for demonstration purposes. (Store name “Kamo Craft Kyoto” is also fictional.)',
      btnToPop: 'A4 Counter POP Print Preview',
      btnToGuide: 'Return to 4-Lang Guide',
      btnPrintPop: 'Print A4 Counter POP',
      storeName: 'Kamo Craft Kyoto (Fictional Sample Store)',
      title: 'Japan Tax-Free Refund System (Effective November 1, 2026)',
      lead: 'Since November 1, 2026, you pay the full tax-included price at the register. Customs confirms your items when you depart Japan, and your refund is issued afterward.',
      stepsTitle: '4 steps from checkout to refund',
      steps: [
        { head: 'Pay the full tax-included price at checkout', body: 'Present your physical passport (not a photo) so staff can register your purchase record and refund method.' },
        { head: 'Spend ¥5,000 or more (before tax) at this store on the same day', body: 'The split between general goods and consumables is abolished—all eligible retail items combine toward the ¥5,000 before-tax minimum.' },
        { head: 'Confirm export at airport or seaport customs within 90 days', body: 'Depart within 90 days from the day after purchase and scan at the tax-free customs kiosk (or eligible Visit Japan Web flow).' },
        { head: 'Receive your refund after customs confirmation', body: 'Once customs confirms carry-out, the store or its refund processor sends your refund to your registered method (service fees may apply).' }
      ],
      changesTitle: 'What changed on November 1, 2026',
      changesRows: [
        ['At the cash register', 'Pay full tax-included price now; receive refund after departure confirmation'],
        ['General goods vs. consumables split', 'Abolished (combined under one ¥5,000 before-tax threshold)'],
        ['¥500,000 daily consumables cap', 'Abolished'],
        ['Sealed tamper-proof plastic bags', 'Abolished (items must still be physically carried out of Japan at departure)'],
        ['Self-arranged separate postal/courier shipping', 'Already ended on March 31, 2025. Carry items out in person (store-arranged direct international shipping is a separate export procedure)']
      ],
      qaTitle: 'Common questions at the register',
      qas: [
        { q: 'Why am I paying consumption tax right now?', a: 'Under Japan’s tax-free refund law effective November 1, 2026, stores collect the tax-included price upfront. Once airport or port customs verifies you are taking the items out of Japan, the refund is paid out.' },
        { q: 'Do I need a sealed tax-free plastic bag?', a: 'No. Tamper-proof sealed bags were abolished on November 1, 2026. However, you must not consume or dispose of the items in Japan, and you must carry them out with you when departing.' },
        { q: 'Can I mail my tax-free items home via Japan Post?', a: 'No. Separate self-arranged postal or courier shipping after a tax-free purchase ended on March 31, 2025. You must carry the items out of Japan yourself.' }
      ]
    },
    'zh-TW': {
      back: '返回 YadoGuide Studio',
      disclosure: '掲載している物件と口コミは、説明用に作成した架空のものです。（本頁刊載的店鋪名稱「鴨川工藝京都」與物件・評價皆為說明用途製作之虛構範例。）',
      btnToPop: 'A4 櫃檯 POP 列印預覽',
      btnToGuide: '返回 4 語言 QR 說明',
      btnPrintPop: '列印 A4 櫃檯 POP',
      storeName: '鴨川工藝京都（虛構範例店鋪）',
      title: '2026 年 11 月起實施：日本免稅退稅制度說明',
      lead: '自 2026 年 11 月 1 日起，日本免稅改為「結帳時先付含稅金額，離境時經機場海關確認攜帶出境後再退稅」。',
      stepsTitle: '從結帳到收到退稅的 4 個步驟',
      steps: [
        { head: '結帳時請先支付含稅全額', body: '請出示護照正本（不接受照片），由店員登錄購買紀錄與退稅接收方式。' },
        { head: '同店同日未稅滿 5,000 日圓以上即可適用', body: '一般物品與消耗品之區分已取消，合併計算達未稅 5,000 日圓即符合資格。' },
        { head: '購買日隔天起 90 天內於機場或港口完成海關確認', body: '離境時請於海關免稅確認機台（或適用之 Visit Japan Web 流程）確認商品攜帶出境。' },
        { head: '海關確認完成後退還稅款', body: '確認完成後將由店鋪或退稅業者依登錄方式退款（依退稅業者規定可能酌收手續費）。' }
      ],
      changesTitle: '2026 年 11 月 1 日起主要變更重點',
      changesRows: [
        ['結帳付款方式', '店頭先付含稅價格，離境確認後退稅'],
        ['一般物品與消耗品區分', '已取消（合併計算未稅 5,000 日圓以上）'],
        ['消耗品單日 50 萬日圓上限', '已取消'],
        ['特殊密封防拆袋', '已取消（仍須於離境時親自將商品攜帶出境）'],
        ['旅客自行另行郵寄海外（別送）', '已於 2025 年 3 月 31 日取消（須由本人隨身或託運攜帶出境；店鋪直接寄送海外屬不同出口程序）']
      ],
      qaTitle: '結帳常見問題',
      qas: [
        { q: '為什麼現在結帳還要付消費稅？', a: '依 2026 年 11 月 1 日起實施之日本新免稅制度，須先支付含稅價，待離境時由海關確認商品帶出日本後才會退稅。' },
        { q: '還需要裝進防拆透明密封袋嗎？', a: '不需要，特殊密封包裝已取消。但不可在日本境內消費或棄置，仍須於 90 天內親自攜帶商品出境並通過海關確認。' },
        { q: '買完後可以自己去郵局寄回國再退稅嗎？', a: '不行。旅客自行郵寄的「別送」制度已於 2025 年 3 月 31 日取消，必須由本人攜帶出境。' }
      ]
    },
    ko: {
      back: 'YadoGuide Studio로 돌아가기',
      disclosure: '掲載している物件と口コミは、説明用に作成した架空のものです。 (이 페이지의 매장명 「가모가와 크래프트 교토」와 숙소・후기는 설명을 위해 작성된 가상의 샘플입니다.)',
      btnToPop: 'A4 매장 POP 인쇄 미리보기',
      btnToGuide: '4개 언어 QR 안내로 돌아가기',
      btnPrintPop: 'A4 매장 POP 인쇄하기',
      storeName: '가모가와 크래프트 교토 (가상 샘플 매장)',
      title: '2026년 11월 시행: 일본 면세 사후 환급 제도 안내',
      lead: '2026년 11월 1일부터 일본 면세는 매장에서 세금 포함 금액을 먼저 결제하고, 출국 시 공항 세관 반출 확인 후 환급받는 방식으로 변경되었습니다.',
      stepsTitle: '결제부터 환급까지 4단계',
      steps: [
        { head: '매장 계산대에서는 세금 포함 금액으로 결제합니다', body: '여권 원본(사진 불가)을 제시해 구매 기록과 환급 수단을 등록해 주세요.' },
        { head: '같은 매장・당일 세전 5,000엔 이상 구매 시 대상', body: '일반 물품과 소모품 구분이 폐지되어 합산 세전 5,000엔 이상이면 신청할 수 있습니다.' },
        { head: '구매일 다음 날부터 90일 이내 공항・항만 세관 확인', body: '출국 시 공항・항만의 면세 확인 단말기(또는 해당 Visit Japan Web 절차)에서 해외 반출 확인을 받으세요.' },
        { head: '세관 확인 완료 후 등록한 수단으로 환급됩니다', body: '반출 확인이 끝나면 매장 또는 환급 대행사에서 환급을 진행합니다(대행사에 따라 수수료가 발생할 수 있습니다).' }
      ],
      changesTitle: '2026년 11월 1일 주요 변경 사항',
      changesRows: [
        ['매장 결제 방식', '세금 포함 전액 결제 후 출국 시 세관 확인을 거쳐 환급'],
        ['일반 물품・소모품 구분', '폐지 (합산 세전 5,000엔 이상 기준 단일화)'],
        ['소모품 1일 50만 엔 상한', '폐지'],
        ['특수 밀봉 포장 봉투', '폐지 (단, 출국 시 일본 국외로 직접 반출해야 함)'],
        ['구매자 본인의 별도 우편・택배 해외 발송(별송)', '2025년 3월 31일부로 폐지 (출국 시 본인이 직접 휴대 반출해야 하며, 매장 직접 해외 배송은 별도 수출 절차 적용)']
      ],
      qaTitle: '계산대에서 자주 묻는 질문',
      qas: [
        { q: '왜 지금 매장에서 소비세를 내야 하나요?', a: '2026년 11월 1일 시행된 일본 신 면세 제도(리펀드 방식)에 따라 매장에서는 세금 포함 금액을 결제하고, 출국 시 세관 확인을 마친 뒤 환급받도록 변경되었습니다.' },
        { q: '밀봉 비닐봉투 포장이 필요한가요?', a: '특수 밀봉 포장은 폐지되었습니다. 일반 쇼핑백으로 전달드리며, 일본 내에서 소비하거나 폐기하지 말고 출국 시 본인이 직접 해외로 반출하셔야 합니다.' },
        { q: '구매한 물건을 우체국에서 해외로 먼저 보내도 되나요?', a: '구매자 본인이 별도로 우편・택배 발송하는 별송 제도는 2025년 3월 31일부로 폐지되었습니다. 반드시 본인이 휴대하여 출국 시 세관 확인을 받으세요.' }
      ]
    }
  };

  function initDemoTaxFreePage() {
    const params = getParams();
    const validLangs = ['ja', 'en', 'zh-TW', 'ko'];
    let lang = validLangs.indexOf(params.get('lang')) !== -1 ? params.get('lang') : 'ja';
    let viewMode = params.get('view') === 'pop' ? 'pop' : 'guide';

    const popQrSlot = document.getElementById('taxfree-pop-qr-slot');
    if (popQrSlot && globalScope.YadoAppliances) {
      popQrSlot.innerHTML = globalScope.YadoAppliances.renderSampleQrSvg('a4-qr-svg', 'QR placement preview');
    }

    function renderViewMode() {
      const guideView = document.getElementById('taxfree-guide-view');
      const popView = document.getElementById('taxfree-pop-view');
      const toggleBtn = document.getElementById('toggle-pop-btn');
      const copy = TAXFREE_COPY[lang] || TAXFREE_COPY.ja;

      if (viewMode === 'pop') {
        if (guideView) guideView.classList.add('is-hidden');
        if (popView) popView.classList.remove('is-hidden');
        if (toggleBtn) {
          toggleBtn.textContent = copy.btnToGuide;
          toggleBtn.classList.remove('btn-primary');
          toggleBtn.classList.add('btn-secondary');
        }
      } else {
        if (guideView) guideView.classList.remove('is-hidden');
        if (popView) popView.classList.add('is-hidden');
        if (toggleBtn) {
          toggleBtn.textContent = copy.btnToPop;
          toggleBtn.classList.remove('btn-secondary');
          toggleBtn.classList.add('btn-primary');
        }
      }
    }

    function renderTaxFree() {
      const copy = TAXFREE_COPY[lang] || TAXFREE_COPY.ja;
      const htmlLang = toHtmlLang(lang);
      document.documentElement.lang = htmlLang;
      const guideView = document.getElementById('taxfree-guide-view');
      if (guideView) guideView.setAttribute('lang', htmlLang);

      const backLink = document.getElementById('tf-back-link');
      if (backLink) {
        backLink.setAttribute('href', lang === 'en' ? './index.html?lang=en' : './index.html');
      }

      const map = {
        'tf-back-link': copy.back,
        'tf-disclosure': copy.disclosure,
        'tf-store-name': copy.storeName,
        'tf-title': copy.title,
        'tf-lead': copy.lead,
        'tf-steps-title': copy.stepsTitle,
        'tf-changes-title': copy.changesTitle,
        'tf-qa-title': copy.qaTitle,
        'tf-print-pop-btn': copy.btnPrintPop
      };

      Object.keys(map).forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.textContent = map[id];
      });

      const stepsList = document.getElementById('tf-steps-list');
      if (stepsList) {
        stepsList.innerHTML = copy.steps.map(function (st, idx) {
          return (
            '<li class="step-item">' +
              '<span class="step-num" aria-hidden="true">' + (idx + 1) + '</span>' +
              '<div><strong>' + escapeHtml(st.head) + '</strong><p>' + escapeHtml(st.body) + '</p></div>' +
            '</li>'
          );
        }).join('');
      }

      const changesBody = document.getElementById('tf-changes-body');
      if (changesBody) {
        changesBody.innerHTML = copy.changesRows.map(function (row) {
          return '<tr><td><strong>' + escapeHtml(row[0]) + '</strong></td><td>' + escapeHtml(row[1]) + '</td></tr>';
        }).join('');
      }

      const qaList = document.getElementById('tf-qa-list');
      if (qaList) {
        qaList.innerHTML = copy.qas.map(function (item, idx) {
          return (
            '<details class="qa-item"' + (idx === 0 ? ' open' : '') + '>' +
              '<summary>' + escapeHtml(item.q) + '</summary>' +
              '<p>' + escapeHtml(item.a) + '</p>' +
            '</details>'
          );
        }).join('');
      }

      document.querySelectorAll('[data-tf-lang]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-tf-lang') === lang ? 'true' : 'false');
      });

      renderViewMode();
    }

    document.querySelectorAll('[data-tf-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lang = btn.getAttribute('data-tf-lang');
        syncUrlParams({ lang: lang });
        renderTaxFree();
      });
    });

    const togglePopBtn = document.getElementById('toggle-pop-btn');
    if (togglePopBtn) {
      togglePopBtn.addEventListener('click', function () {
        viewMode = viewMode === 'pop' ? 'guide' : 'pop';
        syncUrlParams({ view: viewMode });
        renderViewMode();
      });
    }

    const printBtn = document.getElementById('tf-print-pop-btn');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }

    renderTaxFree();
  }

  /* =========================================================================
   * SEO LANDING PAGE: minpaku-house-guide.html (Embedded 5-Lang Appliance Widget)
   * ========================================================================= */
  function initSeoGuidePage() {
    const params = getParams();
    const validLangs = ['ja', 'en', 'zh-TW', 'zh-CN', 'ko'];
    const validApps = ['bath', 'ac', 'washer', 'washlet'];
    let lang = validLangs.indexOf(params.get('lang')) !== -1 ? params.get('lang') : 'ja';
    let applianceId = validApps.indexOf(params.get('appliance')) !== -1 ? params.get('appliance') : 'bath';
    let selectedControlId = params.get('control') || null;

    function renderSeoWidget() {
      const slot = document.getElementById('seo-appliance-slot');
      const titleEl = document.getElementById('seo-appliance-title');
      const demoLink = document.getElementById('seo-open-full-demo');

      if (globalScope.YadoAppliances && slot) {
        const appObj = globalScope.YadoAppliances.APPLIANCE_DATA[applianceId];
        if (titleEl && appObj) {
          titleEl.textContent = appObj.title[lang] || appObj.title.ja;
          titleEl.setAttribute('lang', toHtmlLang(lang));
        }
        globalScope.YadoAppliances.renderWidget(slot, {
          applianceId: applianceId,
          lang: lang,
          compact: false,
          showKeyList: true,
          selectedControlId: selectedControlId,
          onSelectControl: function (ctrlId) {
            selectedControlId = ctrlId;
            syncUrlParams({ control: ctrlId });
          }
        });
      }

      if (demoLink) {
        demoLink.setAttribute('href', './demo-guide.html?lang=' + encodeURIComponent(lang) + '&appliance=' + encodeURIComponent(applianceId));
      }

      document.querySelectorAll('[data-seo-lang]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-seo-lang') === lang ? 'true' : 'false');
      });
      document.querySelectorAll('[data-seo-app]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-seo-app') === applianceId ? 'true' : 'false');
      });
    }

    document.querySelectorAll('[data-seo-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lang = btn.getAttribute('data-seo-lang');
        syncUrlParams({ lang: lang });
        renderSeoWidget();
      });
    });

    document.querySelectorAll('[data-seo-app]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applianceId = btn.getAttribute('data-seo-app');
        selectedControlId = null;
        syncUrlParams({ appliance: applianceId, control: '' });
        renderSeoWidget();
      });
    });

    renderSeoWidget();
  }

  /* Bootstrap based on body[data-page] */
  function boot() {
    if (typeof document === 'undefined' || !document.body) return;
    const page = document.body.getAttribute('data-page');
    if (page === 'index') initIndexPage();
    else if (page === 'demo-guide') initDemoGuidePage();
    else if (page === 'demo-review') initDemoReviewPage();
    else if (page === 'demo-taxfree') initDemoTaxFreePage();
    else if (page === 'seo-guide') initSeoGuidePage();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }

  const exportsObj = {
    CONFIG: CONFIG,
    PRICING: PRICING,
    calculateEstimate: calculateEstimate,
    getGuideTier: getGuideTier,
    validateQuoteInput: validateQuoteInput,
    buildQuoteBrief: buildQuoteBrief,
    formatYen: formatYen,
    TAXFREE_COPY: TAXFREE_COPY
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exportsObj;
  } else {
    globalScope.YadoStudio = exportsObj;
  }
})(typeof window !== 'undefined' ? window : globalThis);
