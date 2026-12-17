/* Promo copy in the app's five languages. Korean stays in the HTML; this applies the rest. */
(function () {
  var LANGS = ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant'];
  var NAMES = { ko: '한국어', en: 'English', ja: '日本語', 'zh-Hans': '简体中文', 'zh-Hant': '繁體中文' };
  var SHORT = { ko: '한국어', en: 'English', ja: '日本語', 'zh-Hans': '简体', 'zh-Hant': '繁體' };
  var FONTS = {
    ja: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;600;700;800&display=swap',
    'zh-Hans': 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@500;600;700;800&display=swap',
    'zh-Hant': 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@500;600;700;800&display=swap'
  };

  function pick() {
    var q = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(q) >= 0) return q;
    try {
      var s = localStorage.getItem('md-lang');
      if (LANGS.indexOf(s) >= 0) return s;
    } catch (e) {}
    return 'ko';
  }

  /* Visible lines. Prices and the word Pro stay as on the Korean page. */
  var COPY = {
    ko: {
      docTitle: '몽돌: 오늘의 탑 쌓기',
      metaDesc: '지하철에서, 약속 기다리며, 잠들기 전에. 손끝으로 돌을 하나씩 얹는 작은 돌탑 쌓기, 몽돌.',
      heroTitle: '신호 기다리는 1분,<br>돌탑 하나 쌓고 가요',
      heroLead: '지하철에서, 약속 기다리며, 잠들기 전에. 손끝으로 돌을 하나씩 얹는 작은 돌탑 쌓기.',
      heroCta: 'App Store에서 무료로 받기',
      heroTry: '여기서 해 보기',
      heroFine: '광고 없음, 인터넷 없이도',
      momTitle: '잠깐 비는 시간이면 충분해요',
      momLead: '주머니 속 돌탑, 꺼내면 바로 시작이에요.',
      m1t: '출근길', m1h: '지하철 두 정거장', m1p: '터널에서 신호가 끊겨도 그대로 쌓여요.',
      m2t: '약속 장소', m2h: '친구 기다리는 5분', m2p: '"어디야?" 보내 놓고, 돌 하나 더.',
      m3t: '횡단보도', m3h: '신호 바뀌기 전 1분', m3p: '오늘의 돌 7개는 1분이면 끝나요.',
      m4t: '침대 위', m4h: '잠들기 전 한 판', m4p: '광고 없는 조용한 화면에서 하루를 마무리해요.',
      focusTitle: '한 점에 집중하면<br>머릿속이 조용해져요',
      focusLead: '돌마다 무게가 실린 점이 있어요. 아래 돌 가운데에 맞추면 딱, 삐끗하면 흔들흔들. 이 짧은 집중이 은근히 개운해요.',
      toyTitle: '지금, 하나 얹어 볼까요?',
      toyLead: '돌은 저절로 떨어져요. 버튼이나 끌기로 옮기고, 아래로 내리면 빨라요. 일곱 개까지 쌓아 보세요.',
      toyAria: '몽돌 맛보기. 돌은 저절로 떨어져요. 왼쪽, 오른쪽 버튼이나 끌기로 옮기고, 아래 버튼이나 아래로 쓸면 빨라요.',
      note: '점을 아래 돌 가운데에 맞추세요',
      left: '왼쪽으로', down: '빨리 내리기', right: '오른쪽으로',
      again: '다시 쌓기', cont: '앱에서 계속',
      wishTitle: '돌 하나에<br>소원 하나',
      wishLead: '산길 돌탑에 돌을 얹으며 빌던 그 마음 그대로. 탑에 소원을 얹고 LV 20까지 쌓으면, 게임 속 소원이 이뤄져요.',
      wishQ: '올해 안에 마라톤 완주',
      dailyTitle: '오늘의 돌 7개,<br>친구는 몇 개?',
      dailyLead: '매일 모두에게 같은 돌 일곱 개가 와요. 기회는 한 번, 결과는 한 줄로 보내요.',
      dailyName: '오늘의 몽돌 #31',
      wkTitle: '주말엔 산으로, 바다로',
      wkLead: '토요일엔 산, 일요일엔 바다에서 쌓아요. 몽돌 프로가 있으면 언제든 골라서요.',
      thPebble: '몽돌', thPebbleSub: '무료',
      thMtn: '산', thMtnSub: '토요일 무료 · Pro 상시',
      thSea: '바다', thSeaSub: '일요일 무료 · Pro 상시',
      planTitle: '무료로 시작하고,<br>마음에 들면 한 번만',
      planBasic: '기본', planFree: '무료',
      planF1: '몽돌 테마와 오늘의 몽돌', planF2: '소원, 도감, 기록',
      planFreeCta: '무료로 받기',
      planPro: '몽돌 프로',
      planP1: '자유 플레이에서 산·바다 테마 언제든 선택',
      planP2: '한 번 사면 계속, 구독 없음',
      planProCta: '앱 받고 산과 바다 열기',
      planFine: '광고도 로그인도 없어요. 결제는 Apple이 처리해요.',
      faqTitle: '자주 묻는 것',
      q1: '인터넷 없이도 되나요?',
      a1: '네. 기본 게임 플레이는 인터넷 연결 없이 할 수 있어요. 다만 몽돌 프로 구매·구매 복원과 Game Center 기능에는 인터넷 연결이 필요해요. 로그인 없이도 기본 플레이를 즐길 수 있어요.',
      q2: '오늘의 몽돌을 놓치면요?',
      a2: '하루 한 판이라 지난 날은 다시 할 수 없어요. 대신 자유 플레이는 언제든 무제한이에요.',
      q3: '프로를 사면 오늘의 몽돌이 달라지나요?',
      a3: '아니요. 오늘의 몽돌은 모두에게 같은 문제라 누구나 똑같이 무료예요.',
      q4: '어느 기기에서 하나요?',
      a4: 'iPhone(iOS 17 이상)이에요. 한국어, 영어, 일본어, 중국어(간체, 번체)를 지원해요.',
      closeTitle: '오늘의 돌,<br>하나 얹고 가세요',
      closeP: '집에 가는 길, 1분이면 충분해요.<br>App Store에서 이 아이콘을 찾아 주세요.',
      closeCta: 'App Store에서 무료로 받기',
      footSup: '지원', footPriv: '개인정보 처리방침',
      barCta: 'App Store에서 무료로 받기',
      langLabel: '언어',
      altHero: '휴대폰에서 색색의 돌탑이 높이 쌓여 올라가는 그림',
      altSub: '지하철에서 휴대폰으로 돌탑을 쌓는 사람',
      altWait: '카페 앞에서 친구를 기다리며 돌탑을 쌓는 사람',
      altCross: '횡단보도 신호를 기다리며 돌탑을 쌓는 사람',
      altBed: '잠들기 전 침대에서 돌탑을 쌓는 사람',
      altVid: '몽돌, 산, 바다 테마에서 탑을 쌓는 실제 플레이',
      altWish: '산길 돌탑에 돌을 얹고 소원을 비는 사람',
      altFriends: '벤치에 앉아 오늘의 몽돌 결과를 비교하는 두 친구',
      altDaily: '오늘의 몽돌 결과 예시',
      altPebble: '몽돌 테마의 탑', altMtn: '산 테마의 탑', altSea: '바다 테마: 하마 위에 하마를 쌓은 탑',
      altDusk: '해 질 녘 강변길을 걸으며 돌탑을 쌓는 사람',
      altIcon: '몽돌 앱 아이콘',
      sayPerfect: '딱!', sayCombo: '딱! 콤보 ×{n}',
      sayGood: '좋아요', sayLeft: '조금 왼쪽', sayRight: '조금 오른쪽', saySlip: '미끄러졌어요',
      overDone: '맛보기 끝',
      overSlip: '돌이 미끄러져 떨어졌어요', overLean: '탑이 기울어 무너졌어요',
      overWin: '7개 모두 쌓았어요',
      overMissSub: '정중앙 {n}번. 앱에서는 탑이 끝없이 올라가요.',
      overWinSub: '정중앙 {n}번. 오늘의 몽돌도 이렇게 돌 7개예요.'
    },
    en: {
      docTitle: 'Mongdol: Daily Tower Stack',
      metaDesc: 'On the train, while you wait, before sleep. A small stone tower, one stone at a time. Mongdol.',
      heroTitle: 'One minute at the light.<br>Stack a tower, then go.',
      heroLead: 'On the train, while you wait, before sleep. A small tower, one stone at a time.',
      heroCta: 'Get it free on the App Store',
      heroTry: 'Try it here',
      heroFine: 'No ads, and it works offline',
      momTitle: 'A spare minute is enough',
      momLead: 'A tower in your pocket. Open it and start.',
      m1t: 'Commute', m1h: 'Two subway stops', m1p: 'The signal drops in the tunnel. The tower stays.',
      m2t: 'Meeting up', m2h: 'Five minutes waiting', m2p: 'Text "where are you?", then one more stone.',
      m3t: 'Crosswalk', m3h: 'One minute at the light', m3p: 'Today\'s 7 stones take about a minute.',
      m4t: 'In bed', m4h: 'One round before sleep', m4p: 'A quiet screen, no ads, to end the day.',
      focusTitle: 'Watch one dot,<br>and your head goes quiet',
      focusLead: 'Every stone has a heavy dot. Land it on the centre of the stone below and it clicks. Miss, and it wobbles. That short focus clears your head.',
      toyTitle: 'Set one down?',
      toyLead: 'Stones fall on their own. Move with the buttons or a drag, and swipe down to go faster. Stack up to seven.',
      toyAria: 'Mongdol demo. Stones fall on their own. Move with the left and right buttons or a drag. The down button or a downward swipe speeds the fall.',
      note: 'Line the dot up with the centre',
      left: 'Move left', down: 'Fall faster', right: 'Move right',
      again: 'Retry', cont: 'In the app',
      wishTitle: 'One stone,<br>one wish',
      wishLead: 'The same feeling as setting a stone on a trail cairn. Put a wish on your tower. Reach LV 20, and the wish comes true in the game.',
      wishQ: 'Finish a marathon this year',
      dailyTitle: '7 stones today.<br>How many did your friend get?',
      dailyLead: 'The same seven stones come to everyone each day. One try. You send the result as one line.',
      dailyName: 'Daily #31',
      wkTitle: 'Mountain on Saturday, sea on Sunday',
      wkLead: 'Saturday is the mountain, Sunday is the sea. Mongdol Pro opens both whenever you want.',
      thPebble: 'Pebble', thPebbleSub: 'Free',
      thMtn: 'Mountain', thMtnSub: 'Free Saturday · Pro anytime',
      thSea: 'Sea', thSeaSub: 'Free Sunday · Pro anytime',
      planTitle: 'Start free.<br>Pay once if you like it.',
      planBasic: 'Basic', planFree: 'Free',
      planF1: 'Pebble theme and Daily', planF2: 'Wishes, stone book, records',
      planFreeCta: 'Get it free',
      planPro: 'Mongdol Pro',
      planP1: 'In free play, pick mountain or sea anytime',
      planP2: 'Buy once, keep it. No subscription',
      planProCta: 'Get the app and open mountain and sea',
      planFine: 'No ads, no sign-in. Apple handles payment.',
      faqTitle: 'Questions',
      q1: 'Does it work offline?',
      a1: 'Yes. The game itself needs no connection. Buying Mongdol Pro, restoring a purchase, and Game Center do. You can play without signing in.',
      q2: 'What if I miss the Daily?',
      a2: 'One round a day, and a missed day is gone. Free play is unlimited, any time.',
      q3: 'Does Pro change the Daily?',
      a3: 'No. The Daily is the same puzzle for everyone, and it stays free.',
      q4: 'Which devices?',
      a4: 'iPhone (iOS 17 or later). Korean, English, Japanese, and Chinese (Simplified and Traditional).',
      closeTitle: 'Today\'s stone.<br>Set one down, then go.',
      closeP: 'On the way home, a minute is enough.<br>Find this icon on the App Store.',
      closeCta: 'Get it free on the App Store',
      footSup: 'Support', footPriv: 'Privacy Policy',
      barCta: 'Get it free on the App Store',
      langLabel: 'Language',
      altHero: 'A tall tower of coloured stones rising on a phone',
      altSub: 'Someone stacking a stone tower on the subway',
      altWait: 'Someone stacking stones while waiting outside a café',
      altCross: 'Someone stacking stones while waiting at a crosswalk',
      altBed: 'Someone stacking stones in bed before sleep',
      altVid: 'Real play in the Pebble, Mountain, and Sea themes',
      altWish: 'Someone placing a stone on a trail cairn and making a wish',
      altFriends: 'Two friends on a bench comparing today\'s result',
      altDaily: 'Sample Daily result',
      altPebble: 'A tower in the Pebble theme', altMtn: 'A tower in the Mountain theme', altSea: 'Sea theme: hippos stacked on hippos',
      altDusk: 'Someone stacking stones along a river path at dusk',
      altIcon: 'Mongdol app icon',
      sayPerfect: 'Yes!', sayCombo: 'Yes! Combo ×{n}',
      sayGood: 'Good', sayLeft: 'A bit left', sayRight: 'A bit right', saySlip: 'Slid off',
      overDone: 'Demo over',
      overSlip: 'The stone slid off', overLean: 'The tower leaned and fell',
      overWin: 'All 7 stacked',
      overMissSub: 'Dead centre {n} times. In the app, the tower keeps going.',
      overWinSub: 'Dead centre {n} times. The Daily is these same 7 stones.'
    },
    ja: {
      docTitle: 'Mongdol: 毎日のタワー積み',
      metaDesc: '電車で、待ち時間に、眠る前に。指先で石をひとつずつのせる、小さな石積み。Mongdol。',
      heroTitle: '信号待ちの1分で、<br>石塔を積んでいく。',
      heroLead: '電車で、待ち時間に、眠る前に。指先で石をひとつずつのせる、小さな石積み。',
      heroCta: 'App Storeで無料',
      heroTry: 'ここで試す',
      heroFine: '広告なし。ネットなしでも',
      momTitle: '少し空いた時間で足ります',
      momLead: 'ポケットの中の石塔。開けたら、すぐ始まります。',
      m1t: '通勤', m1h: '地下鉄ふた駅', m1p: 'トンネルで電波が切れても、塔はそのままです。',
      m2t: '待ち合わせ', m2h: '友達を待つ5分', m2p: '「どこ？」と送って、石をもうひとつ。',
      m3t: '横断歩道', m3h: '信号が変わる前の1分', m3p: '今日の石7つは、1分で終わります。',
      m4t: 'ベッドの上', m4h: '眠る前のひと勝負', m4p: '広告のない静かな画面で、一日をしめくくります。',
      focusTitle: '一点を見ていると<br>頭が静かになります',
      focusLead: '石には、重さの乗った点があります。下の石の真ん中に乗ると、きちん。ずれると、ゆらゆら。この短い集中が、気持ちよく残ります。',
      toyTitle: 'いま、ひとつ<br>乗せてみますか',
      toyLead: '石はひとりでに落ちます。ボタンか<span class="nw">ドラッグ</span>で動かして、下へ払うと速くなります。七つまで積んでみてください。',
      toyAria: 'Mongdolのお試し。石はひとりでに落ちます。左右のボタンかドラッグで動かし、下ボタンか下へのスワイプで速く落ちます。',
      note: '点を下の石の真ん中に',
      left: '左へ', down: '速く落とす', right: '右へ',
      again: 'もう一度', cont: 'アプリへ',
      wishTitle: '石ひとつに<br>願いひとつ',
      wishLead: '山道の石塔に石を乗せて祈った、あの気持ちのまま。塔に願いを乗せて LV 20 まで積むと、ゲームの中で願いがかないます。',
      wishQ: '今年中にマラソン完走',
      dailyTitle: '今日の石7つ、<br>友達はいくつ？',
      dailyLead: '毎日、みんなに同じ石が七つ届きます。チャンスは一度。結果は一行で送ります。',
      dailyName: 'デイリー #31',
      wkTitle: '週末は山へ、海へ',
      wkLead: '土曜は山、日曜は海で積みます。Mongdol Proがあると、いつでも選べます。',
      thPebble: '小石', thPebbleSub: '無料',
      thMtn: '山', thMtnSub: '土曜は無料 · Proはいつでも',
      thSea: '海', thSeaSub: '日曜は無料 · Proはいつでも',
      planTitle: '無料ではじめて、<br>気に入ったら一度だけ',
      planBasic: '基本', planFree: '無料',
      planF1: '小石テーマとデイリー', planF2: '願い、図鑑、記録',
      planFreeCta: '無料ではじめる',
      planPro: 'Mongdol Pro',
      planP1: 'フリープレイで山と海をいつでも選べる',
      planP2: '一度買えばずっと。サブスクなし',
      planProCta: 'アプリで山と海を開く',
      planFine: '広告もログインもありません。支払いは Apple が扱います。',
      faqTitle: 'よくある質問',
      q1: 'ネットがなくても遊べますか？',
      a1: 'はい。ふだんのプレイにネットは要りません。Mongdol Proの購入・購入の復元と Game Center にはネットが要ります。ログインなしでも遊べます。',
      q2: 'デイリーを逃したら？',
      a2: '一日一回なので、過ぎた日はやり直せません。フリープレイはいつでも、何回でも。',
      q3: 'プロにすると、デイリーは変わりますか？',
      a3: 'いいえ。デイリーはみんな同じ問題で、誰でも同じように無料です。',
      q4: 'どの機器で遊べますか？',
      a4: 'iPhone（iOS 17 以降）です。韓国語、英語、日本語、中国語（簡体・繁体）に対応しています。',
      closeTitle: '今日の石を、<br>ひとつ置いて',
      closeP: '帰り道の1分で足ります。<br>App Store でこのアイコンを探してください。',
      closeCta: 'App Storeで無料',
      footSup: 'サポート', footPriv: 'プライバシーポリシー',
      barCta: 'App Storeで無料',
      langLabel: '言語',
      altHero: 'スマホの画面で、色とりどりの石塔が高く積まれていく絵',
      altSub: '地下鉄でスマホの石塔を積んでいる人',
      altWait: 'カフェの前で友達を待ちながら石塔を積んでいる人',
      altCross: '横断歩道の信号を待ちながら石塔を積んでいる人',
      altBed: '眠る前、ベッドで石塔を積んでいる人',
      altVid: '小石、山、海のテーマで塔を積む実際のプレイ',
      altWish: '山道の石塔に石を乗せて願う人',
      altFriends: 'ベンチで今日の結果を比べる二人',
      altDaily: 'デイリーの結果の例',
      altPebble: '小石テーマの塔', altMtn: '山テーマの塔', altSea: '海テーマ。カバの上にカバを積んだ塔',
      altDusk: '夕方の川辺を歩きながら石塔を積む人',
      altIcon: 'Mongdolのアプリアイコン',
      sayPerfect: 'ぴったり', sayCombo: 'ぴったり コンボ ×{n}',
      sayGood: 'いいね', sayLeft: '少し左', sayRight: '少し右', saySlip: '滑りました',
      overDone: 'お試しはここまで',
      overSlip: '石が滑って落ちました', overLean: '塔が傾いて崩れました',
      overWin: '7つ全部積めました',
      overMissSub: '正中 {n}回。アプリでは塔がどこまでも積めます。',
      overWinSub: '正中 {n}回。デイリーも、こうして石7つです。'
    },
    'zh-Hans': {
      docTitle: 'Mongdol：每日叠塔',
      metaDesc: '在地铁里，等人的时候，睡前。用指尖一块一块叠一座小石塔。Mongdol。',
      heroTitle: '等红灯的一分钟，<br>叠一座塔再走。',
      heroLead: '在地铁里，等人的时候，睡前。用指尖一块一块叠一座小石塔。',
      heroCta: '在 App Store 免费获取',
      heroTry: '在这里试',
      heroFine: '没有广告，没网也能玩',
      momTitle: '空出一小会儿就够',
      momLead: '口袋里的石塔，打开就开始。',
      m1t: '上班路', m1h: '地铁两站', m1p: '隧道里信号断了，塔还在。',
      m2t: '约好的地方', m2h: '等朋友的五分钟', m2p: '发完「在哪」，再叠一块。',
      m3t: '人行横道', m3h: '红灯的一分钟', m3p: '今天的 7 块石头，一分钟就够。',
      m4t: '床上', m4h: '睡前一局', m4p: '没有广告的安静画面，把一天收好。',
      focusTitle: '盯住一个点，<br>脑子就静下来',
      focusLead: '每块石头都有一个压着重量的点。对准下面那块的中间，就稳。偏了，就晃。这一小会儿的专心，会让人松一口气。',
      toyTitle: '现在，叠一块看看？',
      toyLead: '石头会自己落下。用按钮或拖动来移动，向下滑会更快。叠到七块看看。',
      toyAria: 'Mongdol试玩。石头会自己落下。用左右按钮或拖动来移动，下按钮或向下滑会更快。',
      note: '把点对准下面的中心',
      left: '向左', down: '加快下落', right: '向右',
      again: '再叠一次', cont: '到 App',
      wishTitle: '一块石头，<br>一个愿望',
      wishLead: '跟在山路上把石头放上石堆、许一个愿，是同一种心情。把愿望放上塔，叠到 LV 20，游戏里的愿望就会实现。',
      wishQ: '今年跑完一场马拉松',
      dailyTitle: '今天 7 块石头，<br>朋友叠了几块？',
      dailyLead: '每天，大家收到同样的七块石头。只有一次机会，结果用一行发出去。',
      dailyName: '每日挑战 #31',
      wkTitle: '周末去山里，去海边',
      wkLead: '周六在山里叠，周日在海边叠。有Mongdol Pro，随时都能选。',
      thPebble: '鹅卵石', thPebbleSub: '免费',
      thMtn: '山', thMtnSub: '周六免费 · Pro 随时',
      thSea: '海', thSeaSub: '周日免费 · Pro 随时',
      planTitle: '先免费玩，<br>喜欢就买一次',
      planBasic: '基本', planFree: '免费',
      planF1: '鹅卵石主题和每日挑战', planF2: '愿望、图鉴、记录',
      planFreeCta: '免费获取',
      planPro: 'Mongdol Pro',
      planP1: '自由模式里，山和海随时可选',
      planP2: '买一次，一直都在。没有订阅',
      planProCta: '下载 App，打开山和海',
      planFine: '没有广告，也不用登录。付款由 Apple 处理。',
      faqTitle: '常问的事',
      q1: '没有网络也能玩吗？',
      a1: '能。平时玩不需要网络。购买Mongdol Pro、恢复购买和 Game Center 需要网络。不登录也能玩。',
      q2: '错过了每日挑战呢？',
      a2: '一天一局，过去的日子不能补。自由模式随时都能玩，没有次数。',
      q3: '买了 Pro，每日挑战会变吗？',
      a3: '不会。每日挑战对每个人都是同一题，也一样免费。',
      q4: '在哪些设备上玩？',
      a4: 'iPhone（iOS 17 及以上）。支持韩语、英语、日语、中文（简体、繁体）。',
      closeTitle: '今天的石头，<br>叠一块再走',
      closeP: '回家的路上，一分钟就够。<br>在 App Store 里找这个图标。',
      closeCta: '在 App Store 免费获取',
      footSup: '支持', footPriv: '隐私政策',
      barCta: '在 App Store 免费获取',
      langLabel: '语言',
      altHero: '手机上，彩色石塔越叠越高',
      altSub: '在地铁里用手机叠石塔的人',
      altWait: '在咖啡馆门口等朋友、同时叠石塔的人',
      altCross: '在人行横道等红灯、同时叠石塔的人',
      altBed: '睡前在床上叠石塔的人',
      altVid: '鹅卵石、山、海主题里的实际游玩',
      altWish: '在山路石堆上放石头、许愿的人',
      altFriends: '坐在长椅上比较今天结果的两个朋友',
      altDaily: '每日挑战结果示例',
      altPebble: '鹅卵石主题的塔', altMtn: '山主题的塔', altSea: '海主题：河马叠在河马上',
      altDusk: '黄昏时在河边路上叠石塔的人',
      altIcon: 'Mongdol应用图标',
      sayPerfect: '正中', sayCombo: '正中 连击 ×{n}',
      sayGood: '不错', sayLeft: '偏左一点', sayRight: '偏右一点', saySlip: '滑下去了',
      overDone: '试玩到这里',
      overSlip: '石头滑下去了', overLean: '塔歪了，倒了',
      overWin: '七块都叠好了',
      overMissSub: '正中 {n} 次。在 App 里，塔会一直叠上去。',
      overWinSub: '正中 {n} 次。每日的石头也是这七块。'
    },
    'zh-Hant': {
      docTitle: 'Mongdol：每日疊塔',
      metaDesc: '在地鐵裡，等人的時候，睡前。用指尖一顆一顆疊一座小石塔。Mongdol。',
      heroTitle: '等紅燈的一分鐘，<br>疊一座塔再走。',
      heroLead: '在地鐵裡，等人的時候，睡前。用指尖一顆一顆疊一座小石塔。',
      heroCta: '在 App Store 免費取得',
      heroTry: '在這裡試',
      heroFine: '沒有廣告，沒網也能玩',
      momTitle: '空出一小會兒就夠',
      momLead: '口袋裡的石塔，打開就開始。',
      m1t: '上班路', m1h: '地鐵兩站', m1p: '隧道裡訊號斷了，塔還在。',
      m2t: '約好的地方', m2h: '等朋友的五分鐘', m2p: '發完「在哪」，再疊一顆。',
      m3t: '人行道', m3h: '紅燈的一分鐘', m3p: '今天的 7 顆石頭，一分鐘就夠。',
      m4t: '床上', m4h: '睡前一局', m4p: '沒有廣告的安靜畫面，把一天收好。',
      focusTitle: '盯住一個點，<br>腦子就靜下來',
      focusLead: '每顆石頭都有一個壓著重量的點。對準下面那顆的中間，就穩。偏了，就晃。這一小會兒的專心，會讓人鬆一口氣。',
      toyTitle: '現在，疊一顆看看？',
      toyLead: '石頭會自己落下。用按鈕或拖曳來移動，向下滑會更快。疊到七顆看看。',
      toyAria: 'Mongdol試玩。石頭會自己落下。用左右按鈕或拖曳來移動，下按鈕或向下滑會更快。',
      note: '把點對準下面的中心',
      left: '向左', down: '加快落下', right: '向右',
      again: '再疊一次', cont: '到 App',
      wishTitle: '一顆石頭，<br>一個願望',
      wishLead: '跟在山路上把石頭放上石堆、許一個願，是同一種心情。把願望放上塔，疊到 LV 20，遊戲裡的願望就會實現。',
      wishQ: '今年跑完一場馬拉松',
      dailyTitle: '今天 7 顆石頭，<br>朋友疊了幾顆？',
      dailyLead: '每天，大家收到同樣的七顆石頭。只有一次機會，結果用一行送出去。',
      dailyName: '每日挑戰 #31',
      wkTitle: '週末去山裡，去海邊',
      wkLead: '週六在山裡疊，週日在海邊疊。有Mongdol Pro，隨時都能選。',
      thPebble: '鵝卵石', thPebbleSub: '免費',
      thMtn: '山', thMtnSub: '週六免費 · Pro 隨時',
      thSea: '海', thSeaSub: '週日免費 · Pro 隨時',
      planTitle: '先免費玩，<br>喜歡就買一次',
      planBasic: '基本', planFree: '免費',
      planF1: '鵝卵石主題和每日挑戰', planF2: '願望、圖鑑、紀錄',
      planFreeCta: '免費取得',
      planPro: 'Mongdol Pro',
      planP1: '自由模式裡，山和海隨時可選',
      planP2: '買一次，一直都在。沒有訂閱',
      planProCta: '下載 App，打開山和海',
      planFine: '沒有廣告，也不用登入。付款由 Apple 處理。',
      faqTitle: '常問的事',
      q1: '沒有網路也能玩嗎？',
      a1: '能。平時玩不需要網路。購買Mongdol Pro、恢復購買和 Game Center 需要網路。不登入也能玩。',
      q2: '錯過了每日挑戰呢？',
      a2: '一天一局，過去的日子不能補。自由模式隨時都能玩，沒有次數。',
      q3: '買了 Pro，每日挑戰會變嗎？',
      a3: '不會。每日挑戰對每個人都是同一題，也一樣免費。',
      q4: '在哪些裝置上玩？',
      a4: 'iPhone（iOS 17 及以上）。支援韓語、英語、日語、中文（簡體、繁體）。',
      closeTitle: '今天的石頭，<br>疊一顆再走',
      closeP: '回家的路上，一分鐘就夠。<br>在 App Store 裡找這個圖示。',
      closeCta: '在 App Store 免費取得',
      footSup: '支援', footPriv: '隱私權政策',
      barCta: '在 App Store 免費取得',
      langLabel: '語言',
      altHero: '手機上，彩色石塔越疊越高',
      altSub: '在地鐵裡用手機疊石塔的人',
      altWait: '在咖啡館門口等朋友、同時疊石塔的人',
      altCross: '在人行道等紅燈、同時疊石塔的人',
      altBed: '睡前在床上疊石塔的人',
      altVid: '鵝卵石、山、海主題裡的實際遊玩',
      altWish: '在山路石堆上放石頭、許願的人',
      altFriends: '坐在長椅上比較今天結果的兩個朋友',
      altDaily: '每日挑戰結果示例',
      altPebble: '鵝卵石主題的塔', altMtn: '山主題的塔', altSea: '海主題：河馬疊在河馬上',
      altDusk: '黃昏時在河邊路上疊石塔的人',
      altIcon: 'Mongdol App 圖示',
      sayPerfect: '正中', sayCombo: '正中 連擊 ×{n}',
      sayGood: '不錯', sayLeft: '偏左一點', sayRight: '偏右一點', saySlip: '滑下去了',
      overDone: '試玩到這裡',
      overSlip: '石頭滑下去了', overLean: '塔歪了，倒了',
      overWin: '七顆都疊好了',
      overMissSub: '正中 {n} 次。在 App 裡，塔會一直疊上去。',
      overWinSub: '正中 {n} 次。每日的石頭也是這七顆。'
    }
  };

  var HTML = { heroTitle: 1, focusTitle: 1, wishTitle: 1, dailyTitle: 1, planTitle: 1, closeTitle: 1, closeP: 1, toyTitle: 1, toyLead: 1 };
  var lang = pick();

  function t(key, vars) {
    var pack = COPY[lang] || COPY.ko;
    var s = pack[key] != null ? pack[key] : COPY.ko[key];
    if (s == null) return key;
    if (vars) s = String(s).replace(/\{(\w+)\}/g, function (_, k) { return vars[k]; });
    return s;
  }

  function fontFor(code) {
    if (!FONTS[code] || document.getElementById('md-font')) return;
    var link = document.createElement('link');
    link.id = 'md-font';
    link.rel = 'stylesheet';
    link.href = FONTS[code];
    document.head.appendChild(link);
  }

  function apply(code) {
    lang = code;
    document.documentElement.lang = code;
    document.documentElement.dataset.lang = code;
    fontFor(code);
    document.title = t('docTitle');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('metaDesc'));
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      var attr = el.getAttribute('data-i18n-attr');
      if (attr) el.setAttribute(attr, val);
      else if (HTML[key]) el.innerHTML = val;
      else el.textContent = val;
    });
    var btn = document.getElementById('langBtn');
    if (btn) {
      btn.textContent = SHORT[code];
      btn.setAttribute('aria-label', t('langLabel'));
    }
    document.querySelectorAll('#langMenu [data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === code;
      if (on) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    document.documentElement.removeAttribute('data-pending');
    document.dispatchEvent(new CustomEvent('md-lang', { detail: code }));
  }

  function go(code) {
    try { localStorage.setItem('md-lang', code); } catch (e) {}
    var u = new URL(location.href);
    if (code === 'ko') u.searchParams.delete('lang');
    else u.searchParams.set('lang', code);
    location.href = u.pathname + u.search + u.hash;
  }

  function mount() {
    var btn = document.getElementById('langBtn');
    var menu = document.getElementById('langMenu');
    if (!btn || !menu) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      menu.hidden = open;
    });
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lang]');
      if (!b) return;
      go(b.getAttribute('data-lang'));
    });
    document.addEventListener('click', function () {
      btn.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        btn.setAttribute('aria-expanded', 'false');
        menu.hidden = true;
      }
    });
  }

  window.Mongdol = { lang: lang, t: t, apply: apply, names: NAMES };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { apply(lang); mount(); });
  } else {
    apply(lang);
    mount();
  }
})();
