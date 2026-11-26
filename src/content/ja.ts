import type { DeckContent } from "./en";

// Japanese edition. Not a word for word translation: it is the same deck
// written for a Japanese reader.
//
// What differs from the English edition on purpose:
// - Metric only (ml), no fluid ounces.
// - The legal drinking age in Japan is 20, and alcohol-free drinks with
//   cocktail names are not pitched to minors there. The audience slide has no
//   under-age tier; it names adults who do not or cannot drink instead.
// - The two routes use the trade's own words: 家庭用 (retail) and 業務用
//   (food service).
// - Venues and occasions are the local ones: izakaya, wedding venues, karaoke,
//   gifting and temiyage.
// - The closing slide invites partnerships in Japan.
//
// "|" marks where a headline may break. Japanese has no spaces, so without it
// the browser is free to cut a word in half.

export const ja: DeckContent = {
  ui: {
    deckLabel: "FOMUP ピッチデック",
    navLabel: "スライドナビゲーション",
    previous: "前のスライド",
    next: "次のスライド",
    goTo: (slide: number) => `スライド${slide}へ移動`,
  },

  title: {
    // The tagline is part of the brand and stays in English.
    tagline: "Feel the good foam.",
    note: "ピッチデック",
    location: "スイス発 / 日本向け資料",
  },

  idea: {
    eyebrow: "コンセプト",
    headline: "まだ誰も|体験したことのない|ドリンク。",
    body: "すべてを「泡」で味わう、新しいドリンク。ノンアルコール、砂糖不使用、全フレーバーにコラーゲン配合。",
  },

  shot: {
    eyebrow: "飲み方",
    headline: "キャップが、|グラスになる。",
    sub: "キャップを裏返して、ノズルを押すだけ。泡が立ちのぼり、ショットを満たします。わずか3秒、道具もテクニックも不要。1缶で約10ショット楽しめます。",
    alt: "4本のFOMUP缶と、泡で満たされたそれぞれのキャップ",
    cta: "思わず撮りたくなる。みんなで回したくなる。",
  },

  demo: {
    eyebrow: "マルガリータ",
    headline: "はじめから終わりまで、|たった3秒。",
    sub: "缶からそのままキャップへ注ぐ、マルガリータの泡ショット。バーテンダーも、道具も、計量もいりません。",
  },

  balance: {
    eyebrow: "ポジショニング",
    headline: "ヘルシーなのに、|ちゃんと楽しい。",
    health: {
      title: "ヘルシーさ",
      points: [
        "全フレーバー、ノンアルコール",
        "砂糖不使用",
        "シンプルで分かりやすい原材料",
        "1ショット約60mlの、ちょうどいい量",
        "全フレーバーにコラーゲン配合",
      ],
    },
    pleasure: {
      title: "楽しさ",
      points: [
        "口の中でとろける、飲む泡",
        "たった3秒、思わず撮りたくなる注ぎ方",
        "我慢を感じさせない、贅沢なフレーバー",
        "テーブルで自然とシェアされる存在",
        "ノンアルコールを言い訳にしないブランド",
      ],
    },
  },

  markets: {
    eyebrow: "市場での位置づけ",
    headline: "2つの市場、|その真ん中に「泡」。",
    items: [
      {
        name: "ウェルネス",
        line: "クリーンだけれど、どこか味気ないドリンクが多い市場。FOMUPはノンアルコール・砂糖不使用を、ストイックさ抜きで届けます。",
      },
      {
        name: "モクテル",
        line: "楽しいけれど、中身はどれも同じ「缶入りの液体」。FOMUPは、特別なひとときと演出を加えます。",
      },
      {
        name: "泡",
        line: "どちらの市場にもない、唯一の要素。違いを生むのはレシピではなく、フォーマットそのものです。",
      },
    ],
  },

  routes: {
    eyebrow: "販売戦略",
    headline: "届け方は、|2つ。",
    items: [
      {
        number: "01",
        name: "家庭用",
        line: "いつでも楽しめる、新しいドリンク体験。",
        points: [
          "小売店とEC（D2C）で展開",
          "ノンアルコール、砂糖不使用、全フレーバーにコラーゲン配合",
          "パーティー、ギフト、手土産、集まりの場に",
        ],
      },
      {
        number: "02",
        name: "業務用",
        line: "手間なく提供できる、一瞬の驚き。",
        points: [
          "バー、居酒屋、ホテル、クラブ、フェス、プライベートイベント",
          "専用機材なしで、速く、安定した提供",
          "オリジナルフレーバーやプライベートブランド展開の可能性",
        ],
      },
    ],
  },

  home: {
    eyebrow: "01 / 家庭用",
    headline: "冷やす。|振る。|驚く。",
    sub: "バーテンダーも、道具もいりません。なめらかで香り豊かな泡と、まったく新しい体験が、数秒で完成します。",
    flowLabel: "家庭での4ステップ",
    steps: [
      { number: "01", title: "冷やす", note: "缶は冷蔵庫で保管" },
      { number: "02", title: "裏返す", note: "キャップがグラスになる" },
      { number: "03", title: "押す", note: "泡がショットを満たす" },
      { number: "04", title: "シェア", note: "1缶で約10ショット" },
    ],
    cta: "一杯ごとに、ひとつの体験を。",
  },

  serve: {
    eyebrow: "02 / 業務用",
    headline: "提供は速く。|印象は大きく。",
    sub: "仕込みも、シェイクも、ロスもなし。1本で一晩の営業をまかなえ、スタッフの手もふさがりません。",
    flowLabel: "店舗での4ステップ",
    steps: [
      { number: "01", title: "並べる", note: "缶を棚に置くだけ、機材不要" },
      { number: "02", title: "冷やす", note: "そのまま冷蔵庫へ" },
      { number: "03", title: "押す", note: "3秒、技術いらず" },
      { number: "04", title: "提供する", note: "毎回、同じ仕上がり" },
    ],
    cta: "仕込みは少なく。体験は大きく。",
  },

  keywords: {
    label: "キーワードで見るFOMUP",
    words: [
      "泡ショット",
      "ノンアルコール",
      "砂糖不使用",
      "コラーゲン",
      "食感",
      "五感",
      "シェア",
      "忘れられない",
      "ヘルシー",
      "体験",
      "遊び心",
      "驚き",
      "やみつき",
      "プレミアム",
      "バズる",
      "数秒で完成",
    ],
  },

  flavors: {
    pinacolada: {
      name: "ピニャ|コラーダ",
      role: "主役",
      note: "パイナップルとココナッツ。シリーズでいちばん濃厚な口あたり。",
      occasion: "パーティー、プール、夏、イベントに。",
    },
    margarita: {
      name: "マルガリータ",
      role: "酸味担当",
      note: "ライムとソルト。4種の中で、もっともカクテルらしい一本。",
      occasion: "夜のひととき、食前、イベントに。",
    },
    passion: {
      name: "パッション|マンゴー",
      role: "トロピカル担当",
      note: "4種の中でもっとも香り高く、口どけの余韻がいちばん長い。",
      occasion: "午後のひととき、テラス、シェアに。",
    },
    blueberry: {
      name: "ブルーベリー|ミント",
      role: "爽やか担当",
      note: "ベリーとミント。主役とは対照的な、すっきりとした味わい。",
      occasion: "日常づかい、店頭、おやつ時間に。",
    },
  },
  flavorSize: "250 ml",

  lineup: {
    alt: "FOMUPの4本の缶：ピニャコラーダ、マルガリータ、パッションマンゴー、ブルーベリーミント",
    eyebrow: "デザイン",
    headline: "ひと目で、|目を引く。",
    note: "上質さと遊び心をあわせ持つデザイン。目に留まり、シェアされるために。",
    disclaimer: "コンセプトビジュアル。缶とキャップは開発中です。",
  },

  model: {
    eyebrow: "3Dモデル",
    headline: "ぐるりと、|回してみる。",
    sub: "製造図面をもとに3D化したマルガリータ。ドラッグで回転、スクロールまたはピンチでズーム。キャップを外すこともできます。",
    loading: "缶を読み込み中",
    failed: "この端末では3D表示をご利用いただけません",
    capOff: "キャップを外す",
    capOn: "キャップを戻す",
  },

  audience: {
    eyebrow: "提供シーン",
    headline: "人が集まる場所で、|FOMUPは主役になる。",
    items: [
      { label: "バー・レストラン・居酒屋", note: "数秒で仕上がる、お店の看板メニューに" },
      { label: "ホテル・ウェディング会場", note: "手間をかけずに、上質な体験を" },
      {
        label: "クラブ・フェス・カラオケ",
        note: "速く安定した提供と、圧倒的なビジュアルインパクト",
      },
      {
        label: "プライベートイベント",
        note: "ゲストが撮って、シェアして、記憶に残るサプライズ",
      },
    ],
  },

  shift: {
    eyebrow: "時代の変化",
    headline: "飲み方が変わった世代は、\nもっと多くを求めている。",
    trends: [
      {
        title: "お酒は控えめに",
        note: "「あえて飲まない」という選択が広がっています。人と集まる楽しさは、そのままに。",
      },
      {
        title: "より良い選択を",
        note: "低糖、機能性、ノンアルコールといった選択肢への需要が高まっています。",
      },
      {
        title: "もっと体験を",
        note: "味だけでは、もう足りない。新しくて、見た目にワクワクして、シェアしたくなるドリンクが求められています。",
      },
    ],
  },

  tiers: {
    eyebrow: "ターゲット",
    headline: "3つの層に、|ひとつの製品。",
    items: [
      {
        rank: "メインターゲット",
        range: "20〜35歳",
        note: "Z世代と若いミレニアル世代。ノンアルコールとウェルネスのコレクション。",
      },
      {
        rank: "サブターゲット",
        range: "35歳以上",
        note: "体験を重視する大人。プレミアム、おもてなし、ウェルネスのコレクション。",
      },
      {
        rank: "広がる層",
        range: "飲まない・飲めない大人",
        note: "お酒を飲まない人も、同じテーブルで一緒に乾杯できる一杯。",
      },
    ],
  },

  collab: {
    eyebrow: "コラボレーション",
    headline: "コラボのために生まれ、|際立つためにデザインされた。",
    items: [
      {
        kind: "酒類・飲料ブランド",
        note: "共同開発フレーバー、プライベートブランド、新たな商品展開",
      },
      {
        kind: "ホテル・レストラングループ",
        note: "ブランドや店舗ごとに仕立てる、限定シグネチャーメニュー",
      },
      {
        kind: "フェス・エンターテインメント",
        note: "大量提供とSNSでの話題性を両立する、ブランド体験",
      },
      {
        kind: "ファッション・ライフスタイルブランド",
        note: "限定エディション、ローンチイベント、体験型プロモーション",
      },
      {
        kind: "クリエイター・アスリート",
        note: "熱量の高いファンとFOMUPをつなぐ、本物のコラボレーション",
      },
    ],
    cta: "ひとつのイノベーション。コラボの可能性は無限大。",
  },

  contact: {
    eyebrow: "次の一歩を、ご一緒に",
    headline: "ただの|ドリンクじゃない。\nヘルシーに、|乾杯を。",
    line: "FOMUPはスイス生まれのイノベーション。ノンアルコール、砂糖不使用、全フレーバーにコラーゲンを配合した泡ショットです。米国・欧州市場に向けて開発を進めており、日本でのパートナーシップも歓迎します。",
    ask: "ご試飲、サンプル、全ラインナップのご紹介は、お気軽にお問い合わせください。",
    cta: "試飲を依頼する",
  },

  gate: {
    title: "秘密保持の|お願い",
    line: "この先の内容は、非公開のプロダクトデザイン、パッケージ、ポジショニングを含む機密情報です。ご入場いただくことで、当社の書面による同意なく、本資料の全部または一部を複製、転載、撮影、または第三者へ開示しないことに同意いただいたものとみなします。",
    check: "上記の内容を確認し、同意します。",
    enter: "進む",
    shotTitle: "スクリーンショットは|ご遠慮ください。",
    shotLine:
      "本プロジェクトはまだ非公開のため、情報の保護にご協力をお願いいたします。資料が必要な場合はご連絡ください。正式な形でお送りします。",
    shotCta: "お問い合わせ",
    clipboard: (contact: string) =>
      `FOMUP 機密情報。お問い合わせは ${contact} までご連絡ください。`,
    consentLine:
      "本資料の閲覧状況を計測させていただけますか。目的はアクセス解析のみで、広告には使用しません。同意いただくまで、何も読み込まれません。",
    decline: "同意しない",
    accept: "同意する",
  },
};
