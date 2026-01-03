import { Message, MessageSource, CornerType, MessageStatus } from '../types';

const CONTRIBUTORS = [
  { real: '田中 一郎', radio: 'タナカインパクト' },
  { real: '佐藤 花子', radio: 'シュガーフラワー' },
  { real: '鈴木 健太', radio: 'ベルウッド' },
  { real: '高橋 まり', radio: 'マリーアントワネット' },
  { real: '伊藤 勇', radio: 'ブレイブハート' },
  { real: '渡辺 誠', radio: 'ナベマコ' },
  { real: '小林 幸子', radio: 'ラスボス予備軍' },
  { real: '加藤 剛', radio: 'カトチャン' },
];

const BODIES = [
  "今週の放送も楽しみにしています！最近寒くなってきましたが、スタジオの皆さんは体調崩されていませんか？",
  "初星学園お笑い科への投稿です。布団が吹っ飛んだ！...はい、判定をお願いします。",
  "リクエスト曲：『初恋シグナル』。高校時代の甘酸っぱい思い出が蘇るこの曲をぜひお願いします。",
  "自慢していいですか？昨日、商店街の福引で1等のハワイ旅行が当たりました！人生の運を使い果たした気がします。",
  "今週のテーマ「私の失敗談」。会社の上司をお母さんと呼んでしまいました。死にたいです。",
  "ふつおたです。最近ハマっているコンビニスイーツはありますか？私はセブンの新作に夢中です。",
  "お笑い科入学希望。ネタ：『AIが考えた最強の言い訳』。「すみません、通信ラグで遅刻しました」",
  "いつも楽しく拝見しています。次回のゲスト発表に驚きました！",
];

export const generateMockMessages = (count: number): Message[] => {
  const messages: Message[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const contributor = CONTRIBUTORS[Math.floor(Math.random() * CONTRIBUTORS.length)];
    const corner = Object.values(CornerType)[Math.floor(Math.random() * Object.values(CornerType).length)];
    const source = Math.random() > 0.3 ? MessageSource.FORM : MessageSource.EMAIL;
    const timeOffset = Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000); // within last week
    const receivedAt = new Date(now.getTime() - timeOffset).toISOString();
    
    // Weighted status generation
    let status = MessageStatus.UNREAD;
    const r = Math.random();
    if (r > 0.9) status = MessageStatus.ADOPTED;
    else if (r > 0.7) status = MessageStatus.CANDIDATE;
    else if (r > 0.5) status = MessageStatus.DONE;

    messages.push({
      id: `msg-${i + 1000}`,
      contributorName: contributor.real,
      radioName: contributor.radio,
      body: BODIES[Math.floor(Math.random() * BODIES.length)],
      receivedAt,
      source,
      corner,
      status,
      isFavorite: Math.random() > 0.9,
    });
  }
  
  // Sort by date desc
  return messages.sort((a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime());
};

// Initial Mock Data
export const INITIAL_MESSAGES = generateMockMessages(50);