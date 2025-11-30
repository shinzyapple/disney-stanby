// Tokyo Disney Resort API設定
const API_BASE_URL = 'https://api.themeparks.wiki/v1';

const PARKS = {
  disneyland: {
    id: '3cc919f1-d16d-43e0-8c3f-1dd269bd1a42',
    name: 'Tokyo Disneyland',
    displayName: '東京ディズニーランド'
  },
  disneysea: {
    id: '67b290d5-3478-4f23-b601-2f8fb71ba803',
    name: 'Tokyo DisneySea',
    displayName: '東京ディズニーシー'
  }
};

// アトラクション名の日本語マッピング
const ATTRACTION_NAMES_JP = {
  // ディズニーランド
  "Big Thunder Mountain": "ビッグサンダー・マウンテン",
  "Space Mountain": "スペース・マウンテン",
  "Splash Mountain": "スプラッシュ・マウンテン",
  "Haunted Mansion": "ホーンテッドマンション",
  'Haunted Mansion "Holiday Nightmare"': 'ホーンテッドマンション "ホリデーナイトメアー"',
  "Pirates of the Caribbean": "カリブの海賊",
  "Jungle Cruise: Wildlife Expeditions": "ジャングルクルーズ：ワイルドライフ・エクスペディション",
  "Western River Railroad": "ウエスタンリバー鉄道",
  "Mark Twain Riverboat": "蒸気船マークトウェイン号",
  "It's a Small World": "イッツ・ア・スモールワールド",
  "Pooh's Hunny Hunt": "プーさんのハニーハント",
  "Monsters, Inc. Ride & Go Seek!": "モンスターズ・インク \"ライド&ゴーシーク!\"",
  "Buzz Lightyear's Astro Blasters": "バズ・ライトイヤーのアストロブラスター",
  "Star Tours: The Adventures Continue": "スター・ツアーズ：ザ・アドベンチャーズ・コンティニュー",
  "The Happy Ride with Baymax": "ベイマックスのハッピーライド",
  "Gadget's Go Coaster": "ガジェットのゴーコースター",
  "Chip 'n Dale's Treehouse": "チップとデールのツリーハウス",
  "Donald's Boat": "ドナルドのボート",
  "Goofy's Paint 'n' Play House": "グーフィーのペイント&プレイハウス",
  "Minnie's House": "ミニーの家",
  "Mickey's House and Meet Mickey": "ミッキーの家とミート・ミッキー",
  "Roger Rabbit's Car Toon Spin": "ロジャーラビットのカートゥーンスピン",
  "Alice's Tea Party": "アリスのティーパーティー",
  "Castle Carrousel": "キャッスルカルーセル",
  "Dumbo the Flying Elephant": "空飛ぶダンボ",
  "Peter Pan's Flight": "ピーターパン空の旅",
  "Snow White's Adventures": "白雪姫と七人のこびと",
  "Cinderella's Fairy Tale Hall": "シンデレラのフェアリーテイル・ホール",
  "Enchanted Tale of Beauty and the Beast": "美女と野獣 \"魔法のものがたり\"",
  'The Enchanted Tiki Room: Stitch Presents "Aloha E Komo Mai!"': '魅惑のチキルーム：スティッチ・プレゼンツ "アロハ・エ・コモ・マイ!"',
  "Swiss Family Treehouse": "スイスファミリー・ツリーハウス",
  "Omnibus": "オムニバス",
  "Penny Arcade": "ペニーアーケード",

  // ディズニーシー
  "Tower of Terror": "タワー・オブ・テラー",
  "Journey to the Center of the Earth": "センター・オブ・ジ・アース",
  "Indiana Jones Adventure: Temple of the Crystal Skull": "インディ・ジョーンズ・アドベンチャー：クリスタルスカルの魔宮",
  "Raging Spirits": "レイジングスピリッツ",
  "20,000 Leagues Under the Sea": "海底2万マイル",
  "Nemo & Friends SeaRider": "ニモ&フレンズ・シーライダー",
  "Aquatopia": "アクアトピア",
  "Toy Story Mania!": "トイ・ストーリー・マニア!",
  "Turtle Talk": "タートル・トーク",
  "Soaring: Fantastic Flight": "ソアリン：ファンタスティック・フライト",
  "Sindbad's Storybook Voyage": "シンドバッド・ストーリーブック・ヴォヤッジ",
  "Caravan Carousel": "キャラバンカルーセル",
  "Jasmine's Flying Carpets": "ジャスミンのフライングカーペット",
  "The Magic Lamp Theater": "マジックランプシアター",
  "Scuttle's Scooters": "スカットルのスクーター",
  "Jumpin' Jellyfish": "ジャンピン・ジェリーフィッシュ",
  "Blowfish Balloon Race": "ブローフィッシュ・バルーンレース",
  "The Whirlpool": "ワールプール",
  "Flounder's Flying Fish Coaster": "フランダーのフライングフィッシュコースター",
  "Mermaid Lagoon Theater": "マーメイドラグーンシアター",
  "Big City Vehicles": "ビッグシティ・ヴィークル",
  "DisneySea Electric Railway": "ディズニーシー・エレクトリックレールウェイ",
  "DisneySea Transit Steamer Line": "ディズニーシー・トランジットスチーマーライン",
  "Venetian Gondolas": "ヴェネツィアン・ゴンドラ",
  "Fortress Explorations": "フォートレス・エクスプロレーション"
};

// 現在のパークを取得（グローバル変数から）
const currentPark = window.CURRENT_PARK || 'disneyland';

// 初期化
document.addEventListener('DOMContentLoaded', () => {
  loadParkData();

  // 5分ごとに自動更新
  setInterval(() => {
    loadParkData();
  }, 5 * 60 * 1000);
});

// パークデータの取得
async function loadParkData() {
  const park = PARKS[currentPark];

  try {
    // 全セクションにローディング表示
    showLoading();

    // APIからデータ取得
    const response = await fetch(`${API_BASE_URL}/entity/${park.id}/live`);

    if (!response.ok) {
      throw new Error('データの取得に失敗しました');
    }

    const data = await response.json();

    // データを表示
    renderParkData(data);

  } catch (error) {
    console.error('Error loading park data:', error);
    showError(error.message);
  }
}

// ローディング表示
function showLoading() {
  const loadingHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <div class="loading-text">データを読み込み中...</div>
    </div>
  `;

  document.getElementById('top-5-grid').innerHTML = loadingHTML;
  document.getElementById('bottom-5-grid').innerHTML = loadingHTML;
  document.getElementById('all-attractions-grid').innerHTML = loadingHTML;
}

// エラー表示
function showError(message) {
  const errorHTML = `
    <div class="error-message">
      <h3>⚠️ エラーが発生しました</h3>
      <p>${message}</p>
      <p style="margin-top: 1rem; font-size: 0.875rem;">しばらくしてから再度お試しください。</p>
    </div>
  `;

  document.getElementById('top-5-grid').innerHTML = errorHTML;
  document.getElementById('bottom-5-grid').innerHTML = errorHTML;
  document.getElementById('all-attractions-grid').innerHTML = errorHTML;
}

// パークデータの表示
function renderParkData(data) {
  const park = PARKS[currentPark];

  // アトラクションのみをフィルタリング
  const attractions = data.liveData.filter(item => item.entityType === 'ATTRACTION');

  // 営業中で待ち時間があるアトラクションのみを抽出
  const operatingAttractions = attractions.filter(a => {
    const waitTime = a.queue?.STANDBY?.waitTime;
    return a.status === 'OPERATING' && waitTime !== null && waitTime !== undefined && waitTime > 0;
  });

  // 待ち時間でソート
  const sortedByWaitTime = [...operatingAttractions].sort((a, b) => {
    const aWaitTime = a.queue?.STANDBY?.waitTime || 0;
    const bWaitTime = b.queue?.STANDBY?.waitTime || 0;
    return bWaitTime - aWaitTime;
  });

  // トップ5（待ち時間が長い）
  const top5 = sortedByWaitTime.slice(0, 5);

  // ボトム5（待ち時間が短い）
  const bottom5 = sortedByWaitTime.slice(-5).reverse();

  // 全アトラクションをソート（営業中を優先、待ち時間の長い順）
  const allSorted = attractions.sort((a, b) => {
    const aOperating = a.status === 'OPERATING';
    const bOperating = b.status === 'OPERATING';

    if (aOperating !== bOperating) {
      return bOperating - aOperating;
    }

    const aWaitTime = a.queue?.STANDBY?.waitTime || 0;
    const bWaitTime = b.queue?.STANDBY?.waitTime || 0;

    return bWaitTime - aWaitTime;
  });

  // パーク情報の取得
  const parkInfo = data.liveData.find(item => item.id === park.id);
  const isOpen = parkInfo?.status === 'OPERATING';
  const lastUpdated = new Date(parkInfo?.lastUpdated || Date.now());

  // パーク情報を表示
  document.getElementById('park-info').innerHTML = `
    <div class="park-info">
      <div class="park-status">
        <div>
          <h2 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">
            ${park.displayName}
          </h2>
          <span class="status-badge ${isOpen ? 'open' : 'closed'}">
            <span class="status-indicator"></span>
            ${isOpen ? '営業中' : '閉園中'}
          </span>
        </div>
        <div class="last-updated">
          最終更新: ${formatTime(lastUpdated)}
        </div>
      </div>
    </div>
  `;

  // トップ5を表示
  if (top5.length > 0) {
    document.getElementById('top-5-grid').innerHTML = top5
      .map((attraction, index) => renderAttractionCard(attraction, index, true))
      .join('');
  } else {
    document.getElementById('top-5-grid').innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--color-text-muted);">
        現在、待ち時間情報のあるアトラクションがありません
      </div>
    `;
  }

  // ボトム5を表示
  if (bottom5.length > 0) {
    document.getElementById('bottom-5-grid').innerHTML = bottom5
      .map((attraction, index) => renderAttractionCard(attraction, index, true))
      .join('');
  } else {
    document.getElementById('bottom-5-grid').innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--color-text-muted);">
        現在、待ち時間情報のあるアトラクションがありません
      </div>
    `;
  }

  // 全アトラクションを表示
  document.getElementById('all-attractions-grid').innerHTML = allSorted
    .map((attraction, index) => renderAttractionCard(attraction, index))
    .join('');

  // クリックイベントを追加
  setupCardClickEvents();
}

// アトラクションカードの生成
function renderAttractionCard(attraction, index, isHighlight = false) {
  const waitTime = attraction.queue?.STANDBY?.waitTime;
  const status = attraction.status;

  // 日本語名を取得（マッピングにない場合は英語名をそのまま使用）
  const attractionName = ATTRACTION_NAMES_JP[attraction.name] || attraction.name;

  let statusClass = 'closed';
  let statusText = '運休中';

  if (status === 'OPERATING') {
    statusClass = 'operating';
    statusText = '運営中';
  } else if (status === 'DOWN') {
    statusClass = 'down';
    statusText = '一時停止';
  } else if (status === 'REFURBISHMENT') {
    statusClass = 'refurbishment';
    statusText = 'メンテナンス';
  } else if (status === 'CLOSED') {
    statusClass = 'closed';
    statusText = '運休中';
  }

  const animationDelay = `style="animation-delay: ${index * 0.05}s"`;

  // ハイライトカード用の追加クラス
  const highlightClass = isHighlight ? 'highlight-card' : '';

  // データ属性として情報を保存
  const dataAttrs = `
    data-attraction-id="${attraction.id}"
    data-attraction-name="${attractionName}"
    data-wait-time="${waitTime || '-'}"
    data-status="${statusText}"
    data-status-class="${statusClass}"
    data-return-time="${attraction.queue?.RETURN_TIME?.state || ''}"
    data-paid-return-time="${attraction.queue?.PAID_RETURN_TIME?.state || ''}"
  `;

  return `
    <div class="attraction-card ${highlightClass}" ${animationDelay} ${dataAttrs}>
      <div class="attraction-header">
        <h3 class="attraction-name">${attractionName}</h3>
        <span class="attraction-status ${statusClass}">${statusText}</span>
      </div>
      
      ${waitTime !== null && waitTime !== undefined ? `
        <div class="wait-time-display">
          <div class="wait-time-value">${waitTime}</div>
          <div class="wait-time-unit">分</div>
        </div>
        <div class="wait-time-label">待ち時間</div>
      ` : `
        <div class="wait-time-display">
          <div class="wait-time-value" style="font-size: 1.5rem;">-</div>
        </div>
        <div class="wait-time-label">待ち時間情報なし</div>
      `}
      
      ${attraction.queue?.RETURN_TIME?.state === 'AVAILABLE' ? `
        <div style="margin-top: 1rem; padding: 0.5rem; background: hsla(142, 71%, 45%, 0.1); border-radius: 8px; font-size: 0.875rem; color: var(--color-success);">
          ✨ プライオリティパス利用可能
        </div>
      ` : ''}
      
      ${attraction.queue?.PAID_RETURN_TIME?.state === 'AVAILABLE' ? `
        <div style="margin-top: 1rem; padding: 0.5rem; background: hsla(280, 70%, 60%, 0.1); border-radius: 8px; font-size: 0.875rem; color: var(--color-accent);">
          💫 ディズニー・プレミアアクセス対象
        </div>
      ` : ''}
    </div>
  `;
}

// カードクリックイベントの設定
function setupCardClickEvents() {
  const cards = document.querySelectorAll('.attraction-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      showFullscreenModal(card);
    });
  });
}

// 全画面モーダル表示
function showFullscreenModal(card) {
  const name = card.dataset.attractionName;
  const waitTime = card.dataset.waitTime;
  const status = card.dataset.status;
  const statusClass = card.dataset.statusClass;
  const returnTime = card.dataset.returnTime;
  const paidReturnTime = card.dataset.paidReturnTime;

  // モーダルHTML生成
  const modalHTML = `
    <div class="fullscreen-modal" id="fullscreen-modal">
      <div class="modal-content">
        <button class="modal-close" onclick="closeFullscreenModal()">✕</button>
        
        <div class="modal-header">
          <h1 class="modal-title">${name}</h1>
          <span class="attraction-status ${statusClass}">${status}</span>
        </div>
        
        <div class="modal-wait-time">
          <div class="modal-wait-value">${waitTime}</div>
          <div class="modal-wait-unit">${waitTime !== '-' ? '分' : ''}</div>
        </div>
        <div class="modal-wait-label">${waitTime !== '-' ? '現在の待ち時間' : '待ち時間情報なし'}</div>
        
        ${returnTime === 'AVAILABLE' ? `
          <div class="modal-info-badge success">
            ✨ プライオリティパス利用可能
          </div>
        ` : ''}
        
        ${paidReturnTime === 'AVAILABLE' ? `
          <div class="modal-info-badge premium">
            💫 ディズニー・プレミアアクセス対象
          </div>
        ` : ''}
        
        <div class="modal-footer">
          <p>タップまたはクリックで閉じる</p>
        </div>
      </div>
    </div>
  `;

  // モーダルを追加
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  // モーダル背景クリックで閉じる
  const modal = document.getElementById('fullscreen-modal');
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeFullscreenModal();
    }
  });

  // ESCキーで閉じる
  document.addEventListener('keydown', handleEscKey);
}

// モーダルを閉じる
function closeFullscreenModal() {
  const modal = document.getElementById('fullscreen-modal');
  if (modal) {
    modal.remove();
  }
  document.removeEventListener('keydown', handleEscKey);
}

// ESCキーハンドラー
function handleEscKey(e) {
  if (e.key === 'Escape') {
    closeFullscreenModal();
  }
}

// 時刻フォーマット
function formatTime(date) {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}
