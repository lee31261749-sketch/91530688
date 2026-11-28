// 4단원(입체도형의 성질) · 5단원(자료의 정리와 해석) 문제 데이터 (총 24문제)
BANK.problems.push(
  // ==================== 4단원: 입체도형의 성질 ====================
  // ---------- 4-1. 다면체 ----------
  {
    id: "u4-t1-L1",
    unit: 4,
    topic: "다면체",
    level: 1,
    q: "그림과 같은 오각기둥에서 면의 개수를 <b>a</b>, 모서리의 개수를 <b>b</b>, 꼭짓점의 개수를 <b>c</b>라 할 때, <b>a + b − c</b>의 값은?",
    figure: "<svg viewBox='0 0 320 210' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><polygon points='95,58 160,74 225,58 202,34 118,34' fill='#1f6feb' fill-opacity='0.10'/><line x1='95' y1='58' x2='95' y2='158'/><line x1='160' y1='74' x2='160' y2='174'/><line x1='225' y1='58' x2='225' y2='158'/><polyline points='95,158 160,174 225,158'/><g stroke-dasharray='5 4' stroke-opacity='0.75'><line x1='118' y1='34' x2='118' y2='134'/><line x1='202' y1='34' x2='202' y2='134'/><polyline points='95,158 118,134 202,134 225,158'/></g><text x='160' y='200' text-anchor='middle' font-size='15' fill='currentColor' stroke='none'>오각기둥</text></svg>",
    choices: ["12", "14", "15", "17", "22"],
    answer: 0,
    steps: [
      "n각기둥의 면의 개수는 n + 2, 모서리의 개수는 3n, 꼭짓점의 개수는 2n이다.",
      "오각기둥은 n = 5이므로 면의 개수 a = 5 + 2 = 7, 모서리의 개수 b = 3 × 5 = 15, 꼭짓점의 개수 c = 2 × 5 = 10이다.",
      "따라서 a + b − c = 7 + 15 − 10 = 12이므로 정답은 ①번이다."
    ],
    figureSol: null
  },
  {
    id: "u4-t1-L2",
    unit: 4,
    topic: "다면체",
    level: 2,
    q: "그림과 같이 어떤 각뿔을 밑면에 평행한 평면으로 잘라 만든 각뿔대에서 모서리의 개수와 꼭짓점의 개수의 합이 <b>45</b>일 때, 이 각뿔대의 면의 개수는?",
    figure: "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><polygon points='124,82 147,91 174,91 196,82 183,72 137,72' fill='#1f6feb' fill-opacity='0.12' stroke='#1f6feb'/><path d='M124,82 L80,158 L130,178 L190,178 L240,158 L196,82' stroke='#1f6feb'/><line x1='147' y1='91' x2='130' y2='178' stroke='#1f6feb'/><line x1='174' y1='91' x2='190' y2='178' stroke='#1f6feb'/><g stroke='#1f6feb' stroke-dasharray='5 4' stroke-opacity='0.75'><line x1='137' y1='72' x2='108' y2='136'/><line x1='183' y1='72' x2='212' y2='136'/><polyline points='80,158 108,136 212,136 240,158'/></g><g stroke='#d73a49' stroke-dasharray='4 4' stroke-width='1.6'><line x1='160' y1='18' x2='124' y2='82'/><line x1='160' y1='18' x2='147' y2='91'/><line x1='160' y1='18' x2='174' y2='91'/><line x1='160' y1='18' x2='196' y2='82'/><line x1='160' y1='18' x2='137' y2='72'/><line x1='160' y1='18' x2='183' y2='72'/></g><text x='250' y='118' font-size='15' fill='#1f6feb' stroke='none'>각뿔대</text><text x='160' y='204' text-anchor='middle' font-size='15' fill='currentColor' stroke='none'>밑면: n각형</text></svg>",
    choices: ["7", "8", "9", "10", "11"],
    answer: 4,
    steps: [
      "주어진 각뿔대를 n각뿔대라 하면 모서리의 개수는 3n, 꼭짓점의 개수는 2n, 면의 개수는 n + 2이다.",
      "모서리의 개수와 꼭짓점의 개수의 합이 45이므로 3n + 2n = 45, 즉 5n = 45에서 n = 9이다.",
      "따라서 이 입체도형은 구각뿔대이며, 면의 개수는 9 + 2 = 11이므로 정답은 ⑤번이다."
    ],
    figureSol: null
  },
  {
    id: "u4-t1-L3",
    unit: 4,
    topic: "다면체",
    level: 3,
    q: "그림과 같이 정육면체의 모든 꼭짓점에서 그 꼭짓점에 모이는 세 모서리의 중점을 지나는 평면으로 8개의 삼각뿔을 모두 잘라내어 새로운 다면체를 만들었다. 이 다면체의 면의 개수를 <b>f</b>, 모서리의 개수를 <b>e</b>, 꼭짓점의 개수를 <b>v</b>라 할 때, <b>f + e + v</b>의 값은?",
    figure: "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><rect x='90' y='75' width='100' height='100'/><polyline points='90,75 138,39 238,39 190,75'/><polyline points='238,39 238,139 190,175'/><g stroke-dasharray='5 4' stroke-opacity='0.65'><line x1='138' y1='39' x2='138' y2='139'/><line x1='90' y1='175' x2='138' y2='139'/><line x1='138' y1='139' x2='238' y2='139'/></g><polygon points='140,75 190,125 214,57' fill='#d73a49' fill-opacity='0.22' stroke='#d73a49'/><polygon points='140,75 90,125 114,57' fill='#1f6feb' fill-opacity='0.16' stroke='#1f6feb'/><circle cx='140' cy='75' r='3.5' fill='#d73a49' stroke='none'/><circle cx='190' cy='125' r='3.5' fill='#d73a49' stroke='none'/><circle cx='214' cy='57' r='3.5' fill='#d73a49' stroke='none'/><circle cx='90' cy='125' r='3.5' fill='#1f6feb' stroke='none'/><circle cx='114' cy='57' r='3.5' fill='#1f6feb' stroke='none'/><text x='160' y='202' text-anchor='middle' font-size='14' fill='currentColor' stroke='none'>각 모서리의 중점을 지나도록 절단</text></svg>",
    choices: ["44", "46", "50", "62", "74"],
    answer: 2,
    steps: [
      "원래 정육면체는 면 6개, 모서리 12개, 꼭짓점 8개를 가진다.",
      "모든 꼭짓점을 세 모서리의 중점을 지나도록 잘라내면 원래의 6개 면에는 각각 정사각형이 남고, 잘린 8개의 꼭짓점 자리에 정삼각형 면이 1개씩 생기므로 면의 개수는 f = 6 + 8 = 14이다.",
      "원래의 각 모서리는 양쪽 끝에서 중점까지 모두 잘려 나가므로 모서리의 중점만이 새 다면체의 꼭짓점이 된다. 따라서 꼭짓점의 개수는 원래 모서리의 개수와 같은 v = 12이다.",
      "잘린 단면인 정삼각형 8개는 서로 모서리를 공유하지 않으며, 새 다면체의 모든 모서리는 이 8개의 정삼각형의 변과 일치하므로 모서리의 개수는 e = 8 × 3 = 24이다.",
      "따라서 f + e + v = 14 + 24 + 12 = 50이므로 정답은 ③번이다."
    ],
    figureSol: "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linejoin='round'><g stroke-dasharray='4 4' stroke-opacity='0.45'><rect x='90' y='75' width='100' height='100'/><polyline points='90,75 138,39 238,39 190,75'/><polyline points='238,39 238,139 190,175'/><line x1='138' y1='39' x2='138' y2='139'/><line x1='90' y1='175' x2='138' y2='139'/><line x1='138' y1='139' x2='238' y2='139'/></g><g stroke='#1f6feb' stroke-width='2'><polygon points='140,75 190,125 140,175 90,125' fill='#1f6feb' fill-opacity='0.12'/><polygon points='140,75 214,57 188,39 114,57' fill='#1f6feb' fill-opacity='0.08'/><polygon points='214,57 238,89 214,157 190,125' fill='#1f6feb' fill-opacity='0.08'/><polygon points='140,75 190,125 214,57' fill='#d73a49' fill-opacity='0.18' stroke='#d73a49'/><line x1='90' y1='125' x2='114' y2='57'/><line x1='140' y1='175' x2='214' y2='157'/></g><g stroke='#1f6feb' stroke-width='1.6' stroke-dasharray='4 4' stroke-opacity='0.7'><line x1='114' y1='57' x2='138' y2='89'/><line x1='188' y1='39' x2='138' y2='89'/><line x1='90' y1='125' x2='114' y2='157'/><line x1='140' y1='175' x2='114' y2='157'/><line x1='138' y1='89' x2='114' y2='157'/><line x1='114' y1='157' x2='188' y2='139'/><line x1='138' y1='89' x2='188' y2='139'/><line x1='214' y1='157' x2='188' y2='139'/><line x1='238' y1='89' x2='188' y2='139'/></g><text x='160' y='204' text-anchor='middle' font-size='14' fill='#1f6feb' stroke='none'>새 꼭짓점 12개(모서리의 중점), 면 14개, 모서리 24개</text></svg>"
  },

  // ---------- 4-2. 정다면체 ----------
  {
    id: "u4-t2-L1",
    unit: 4,
    topic: "정다면체",
    level: 1,
    q: "그림과 같은 정팔면체에 대한 설명으로 옳지 <b>않은</b> 것은?",
    figure: "<svg viewBox='0 0 320 220' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><polygon points='160,22 82,112 148,128' fill='#1f6feb' fill-opacity='0.10'/><polygon points='160,22 148,128 238,108' fill='#1f6feb' fill-opacity='0.05'/><polyline points='82,112 160,198 238,108'/><line x1='148' y1='128' x2='160' y2='198'/><g stroke-dasharray='5 4' stroke-opacity='0.7'><line x1='160' y1='22' x2='172' y2='92'/><line x1='160' y1='198' x2='172' y2='92'/><polyline points='82,112 172,92 238,108'/></g><text x='160' y='215' text-anchor='middle' font-size='15' fill='currentColor' stroke='none'>정팔면체</text></svg>",
    choices: [
      "면의 모양은 모두 합동인 정삼각형이다.",
      "한 꼭짓점에 모이는 면의 개수는 3개이다.",
      "면의 개수는 8개이다.",
      "모서리의 개수는 12개이다.",
      "꼭짓점의 개수는 6개이다."
    ],
    answer: 1,
    steps: [
      "정팔면체는 합동인 정삼각형 8개로 이루어져 있으며, 위·아래 꼭짓점과 가운데 사각형의 꼭짓점 4개를 합쳐 꼭짓점은 6개, 모서리는 12개이다.",
      "정팔면체의 각 꼭짓점에는 정삼각형 면이 4개씩 모인다.",
      "따라서 옳지 않은 설명은 ②번이다."
    ],
    figureSol: null
  },
  {
    id: "u4-t2-L2",
    unit: 4,
    topic: "정다면체",
    level: 2,
    q: "그림과 같이 정육면체의 각 면의 중심을 연결하여 만든 정다면체를 <b>A</b>라 하고, 다시 <b>A</b>의 각 면의 중심을 연결하여 만든 정다면체를 <b>B</b>라 하자. <b>A</b>의 모서리의 개수를 <b>a</b>, <b>B</b>의 꼭짓점의 개수를 <b>b</b>, <b>A</b>와 <b>B</b>의 면의 개수의 합을 <b>c</b>라 할 때, <b>a + b + c</b>의 값은?",
    figure: "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linejoin='round'><rect x='85' y='72' width='110' height='110'/><polyline points='85,72 135,34 245,34 195,72'/><polyline points='245,34 245,144 195,182'/><g stroke-dasharray='5 4' stroke-opacity='0.55'><line x1='135' y1='34' x2='135' y2='144'/><line x1='85' y1='182' x2='135' y2='144'/><line x1='135' y1='144' x2='245' y2='144'/></g><g stroke='#1f6feb' stroke-width='2'><polygon points='165,53 110,108 140,127' fill='#1f6feb' fill-opacity='0.14'/><polygon points='165,53 140,127 220,108' fill='#1f6feb' fill-opacity='0.08'/><polyline points='110,108 165,163 220,108'/><line x1='140' y1='127' x2='165' y2='163'/></g><g stroke='#1f6feb' stroke-width='1.6' stroke-dasharray='4 4' stroke-opacity='0.75'><line x1='165' y1='53' x2='190' y2='89'/><line x1='165' y1='163' x2='190' y2='89'/><polyline points='110,108 190,89 220,108'/></g><text x='262' y='105' font-size='16' font-weight='bold' fill='#1f6feb' stroke='none'>A</text><line x1='222' y1='108' x2='256' y2='101' stroke='#1f6feb' stroke-width='1.4'/></svg>",
    choices: ["26", "28", "30", "34", "38"],
    answer: 3,
    steps: [
      "정육면체는 면이 6개이므로 각 면의 중심을 꼭짓점으로 연결한 정다면체 A는 꼭짓점이 6개인 정팔면체이다.",
      "정팔면체 A는 면이 8개이므로 A의 각 면의 중심을 꼭짓점으로 연결한 정다면체 B는 꼭짓점이 8개인 정육면체이다.",
      "A(정팔면체)의 모서리의 개수는 a = 12, B(정육면체)의 꼭짓점의 개수는 b = 8, A와 B의 면의 개수의 합은 c = 8 + 6 = 14이다.",
      "따라서 a + b + c = 12 + 8 + 14 = 34이므로 정답은 ④번이다."
    ],
    figureSol: null
  },
  {
    id: "u4-t2-L3",
    unit: 4,
    topic: "정다면체",
    level: 3,
    q: "그림과 같이 한 모서리의 길이가 <b>6 cm</b>인 정육면체 ABCD-EFGH에서 네 꼭짓점 A, C, F, H를 연결하여 정다면체 A-CFH를 만들었다. 이 정다면체의 부피는?",
    figure: "<svg viewBox='0 0 320 230' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linejoin='round'><rect x='85' y='80' width='110' height='110'/><polyline points='85,80 135,42 245,42 195,80'/><polyline points='245,42 245,152 195,190'/><g stroke-dasharray='5 4' stroke-opacity='0.55'><line x1='135' y1='42' x2='135' y2='152'/><line x1='85' y1='190' x2='135' y2='152'/><line x1='135' y1='152' x2='245' y2='152'/></g><g stroke='#1f6feb' stroke-width='2.2'><polygon points='135,42 195,80 85,190' fill='#1f6feb' fill-opacity='0.14'/><line x1='195' y1='80' x2='245' y2='152'/></g><g stroke='#1f6feb' stroke-width='1.8' stroke-dasharray='5 4'><line x1='135' y1='42' x2='245' y2='152'/><line x1='85' y1='190' x2='245' y2='152'/></g><g font-size='15' fill='currentColor' stroke='none'><text x='122' y='36'>A</text><text x='68' y='84'>B</text><text x='201' y='88'>C</text><text x='251' y='44'>D</text><text x='120' y='152'>E</text><text x='68' y='198'>F</text><text x='199' y='204'>G</text><text x='252' y='158'>H</text><text x='140' y='212' text-anchor='middle' fill='#1f6feb'>6 cm</text></g></svg>",
    choices: ["72 cm³", "84 cm³", "96 cm³", "108 cm³", "144 cm³"],
    answer: 0,
    steps: [
      "선분 AC, AF, AH, CF, CH, FH는 모두 합동인 정사각형의 대각선이므로 길이가 같다. 따라서 입체도형 A-CFH는 정삼각형 4개로 이루어진 정사면체이다.",
      "원래 정육면체의 부피는 6 × 6 × 6 = 216 (cm³)이다.",
      "정육면체에서 정사면체 A-CFH를 제외하면 꼭짓점 B, D, E, G를 각각 포함하는 합동인 삼각뿔 4개가 남는다. 삼각뿔 B-ACF는 세 모서리 BA, BC, BF가 서로 수직이고 길이가 모두 6 cm이므로 부피는 (1/3) × (1/2 × 6 × 6) × 6 = 36 (cm³)이다.",
      "따라서 4개의 삼각뿔의 부피의 합은 36 × 4 = 144 (cm³)이고, 정사면체 A-CFH의 부피는 216 − 144 = 72 (cm³)이므로 정답은 ①번이다."
    ],
    figureSol: "<svg viewBox='0 0 320 225' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linejoin='round'><rect x='85' y='75' width='110' height='110' stroke-opacity='0.5'/><polyline points='85,75 135,37 245,37 195,75' stroke-opacity='0.5'/><polyline points='245,37 245,147 195,185' stroke-opacity='0.5'/><g stroke-dasharray='4 4' stroke-opacity='0.4'><line x1='135' y1='37' x2='135' y2='147'/><line x1='85' y1='185' x2='135' y2='147'/><line x1='135' y1='147' x2='245' y2='147'/></g><polygon points='85,75 135,37 195,75' fill='#d73a49' fill-opacity='0.20' stroke='#d73a49' stroke-width='2'/><polygon points='85,75 195,75 85,185' fill='#d73a49' fill-opacity='0.14' stroke='#d73a49' stroke-width='2'/><line x1='135' y1='37' x2='85' y2='185' stroke='#d73a49' stroke-width='2'/><g font-size='14' fill='currentColor' stroke='none'><text x='122' y='32'>A</text><text x='68' y='79' fill='#d73a49' font-weight='bold'>B</text><text x='201' y='83'>C</text><text x='68' y='193'>F</text><text x='160' y='212' text-anchor='middle' fill='#d73a49'>잘라낸 삼각뿔 B-ACF (합동인 4개 중 1개)</text></g></svg>"
  },

  // ---------- 4-3. 회전체 ----------
  {
    id: "u4-t3-L1",
    unit: 4,
    topic: "회전체",
    level: 1,
    q: "그림과 같이 ∠B = 90°, AB = <b>8 cm</b>, BC = <b>5 cm</b>인 직각삼각형 ABC를 직선 AB를 회전축으로 하여 1회전 시킬 때 생기는 회전체를 회전축을 포함하는 평면으로 자른 단면의 넓이는?",
    figure: "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><line x1='160' y1='16' x2='160' y2='202' stroke-dasharray='6 4' stroke-width='1.5'/><path d='M145,26 C145,32 175,32 175,26' stroke='#1f6feb' stroke-width='1.6'/><polygon points='175,26 169,23 171,30' fill='#1f6feb' stroke='none'/><polygon points='160,44 160,168 238,168' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb'/><line x1='160' y1='44' x2='82' y2='168'/><path d='M82,168 A78,20 0 0 0 238,168'/><path d='M82,168 A78,20 0 0 1 238,168' stroke-dasharray='5 4' stroke-opacity='0.7'/><polyline points='160,156 172,156 172,168' stroke='#1f6feb' stroke-width='1.5'/><g font-size='15' fill='currentColor' stroke='none'><text x='167' y='44'>A</text><text x='144' y='182'>B</text><text x='244' y='174'>C</text><text x='122' y='112'>8 cm</text><text x='199' y='187' text-anchor='middle' fill='#1f6feb'>5 cm</text></g></svg>",
    choices: ["20 cm²", "25π cm²", "40 cm²", "60 cm²", "80 cm²"],
    answer: 2,
    steps: [
      "직각삼각형 ABC를 직선 AB를 축으로 1회전 시키면 밑면의 반지름의 길이가 5 cm, 높이가 8 cm인 원뿔이 된다.",
      "이 원뿔을 회전축을 포함하는 평면으로 자른 단면은 밑변의 길이가 5 × 2 = 10 (cm)이고 높이가 8 cm인 이등변삼각형이다.",
      "따라서 단면의 넓이는 (1/2) × 10 × 8 = 40 (cm²)이므로 정답은 ③번이다."
    ],
    figureSol: null
  },
  {
    id: "u4-t3-L2",
    unit: 4,
    topic: "회전체",
    level: 2,
    q: "그림과 같이 ∠A = ∠D = 90°이고 AB = <b>3 cm</b>, DC = <b>6 cm</b>, AD = <b>4 cm</b>, BC = <b>5 cm</b>인 사다리꼴 ABCD를 직선 AD를 회전축으로 하여 1회전 시킬 때 생기는 회전체의 전개도에서 옆면의 둘레의 길이는?",
    figure: "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><line x1='160' y1='18' x2='160' y2='200' stroke-dasharray='6 4' stroke-width='1.5'/><path d='M145,28 C145,34 175,34 175,28' stroke='#1f6feb' stroke-width='1.6'/><polygon points='175,28 169,25 171,32' fill='#1f6feb' stroke='none'/><polygon points='160,64 214,64 268,144 160,144' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb'/><ellipse cx='160' cy='64' rx='54' ry='14'/><line x1='106' y1='64' x2='52' y2='144'/><path d='M52,144 A108,24 0 0 0 268,144'/><path d='M52,144 A108,24 0 0 1 268,144' stroke-dasharray='5 4' stroke-opacity='0.7'/><polyline points='160,74 170,74 170,64' stroke='#1f6feb' stroke-width='1.4'/><polyline points='160,134 170,134 170,144' stroke='#1f6feb' stroke-width='1.4'/><g font-size='14' fill='currentColor' stroke='none'><text x='145' y='60'>A</text><text x='220' y='62'>B</text><text x='274' y='150'>C</text><text x='145' y='160'>D</text><text x='188' y='59' text-anchor='middle' fill='#1f6feb'>3 cm</text><text x='214' y='162' text-anchor='middle' fill='#1f6feb'>6 cm</text><text x='126' y='108'>4 cm</text><text x='253' y='102'>5 cm</text></g></svg>",
    choices: ["18π cm", "(9π + 10) cm", "(18π + 5) cm", "(18π + 8) cm", "(18π + 10) cm"],
    answer: 4,
    steps: [
      "사다리꼴 ABCD를 직선 AD를 축으로 1회전 시키면 윗면의 반지름의 길이가 3 cm, 아랫면의 반지름의 길이가 6 cm, 모선의 길이가 5 cm인 원뿔대가 된다.",
      "이 원뿔대의 전개도에서 옆면의 둘레는 두 밑면의 원주와 양쪽 모선 2개의 길이의 합과 같다.",
      "윗면의 둘레는 2π × 3 = 6π (cm), 아랫면의 둘레는 2π × 6 = 12π (cm)이고, 두 모선의 길이의 합은 5 × 2 = 10 (cm)이다.",
      "따라서 옆면의 둘레의 길이는 6π + 12π + 10 = (18π + 10) cm이므로 정답은 ⑤번이다."
    ],
    figureSol: "<svg viewBox='0 0 320 190' fill='none' stroke='#d73a49' stroke-width='2.2' stroke-linejoin='round'><path d='M110,72 A75,75 0 0 0 210,72 L248,128 A145,145 0 0 1 72,128 Z' fill='#d73a49' fill-opacity='0.10'/><g font-size='14' fill='#d73a49' stroke='none'><text x='160' y='74' text-anchor='middle'>6π cm</text><text x='160' y='176' text-anchor='middle'>12π cm</text><text x='74' y='96' text-anchor='end'>5 cm</text><text x='246' y='96'>5 cm</text></g></svg>"
  },
  {
    id: "u4-t3-L3",
    unit: 4,
    topic: "회전체",
    level: 3,
    q: "그림과 같이 ∠B = 90°, AB = <b>15 cm</b>, BC = <b>20 cm</b>, AC = <b>25 cm</b>인 직각삼각형 ABC를 빗변 AC를 회전축으로 하여 1회전 시킬 때 생기는 회전체의 부피는?",
    figure: "<svg viewBox='0 0 320 235' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><line x1='160' y1='14' x2='160' y2='224' stroke-dasharray='6 4' stroke-width='1.5'/><path d='M145,22 C145,28 175,28 175,22' stroke='#1f6feb' stroke-width='1.6'/><polygon points='175,22 169,19 171,26' fill='#1f6feb' stroke='none'/><polygon points='160,34 244,97 160,209' fill='#1f6feb' fill-opacity='0.13' stroke='#1f6feb'/><polyline points='160,34 76,97 160,209'/><path d='M76,97 A84,18 0 0 0 244,97'/><path d='M76,97 A84,18 0 0 1 244,97' stroke-dasharray='5 4' stroke-opacity='0.7'/><polyline points='234,90 227,99 237,106' stroke='#1f6feb' stroke-width='1.5'/><g font-size='14' fill='currentColor' stroke='none'><text x='168' y='38'>A</text><text x='251' y='102'>B</text><text x='168' y='216'>C</text><text x='218' y='60'>15 cm</text><text x='218' y='162'>20 cm</text><text x='115' y='152' text-anchor='middle'>25 cm</text></g><path d='M153,34 L145,34 L145,209 L153,209' stroke='currentColor' stroke-width='1.2'/></svg>",
    choices: ["1000π cm³", "1200π cm³", "1500π cm³", "2000π cm³", "3600π cm³"],
    answer: 1,
    steps: [
      "꼭짓점 B에서 빗변 AC에 내린 수선의 발을 H라 하면, 만들어지는 회전체는 반지름의 길이가 BH인 원을 밑면으로 공유하는 두 원뿔을 붙인 모양이다.",
      "직각삼각형 ABC의 넓이를 두 가지 방법으로 구하면 (1/2) × 15 × 20 = (1/2) × 25 × BH이므로 300 = 25 × BH에서 BH = 12 (cm)이다.",
      "위쪽 원뿔과 아래쪽 원뿔의 높이는 각각 AH, CH이고 AH + CH = AC = 25 (cm)이므로 전체 부피는 (1/3) × π × 12² × AH + (1/3) × π × 12² × CH = (1/3) × 144π × (AH + CH)이다.",
      "따라서 회전체의 부피는 48π × 25 = 1200π (cm³)이므로 정답은 ②번이다."
    ],
    figureSol: "<svg viewBox='0 0 320 225' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linejoin='round'><polygon points='160,28 244,91 160,203' fill='#1f6feb' fill-opacity='0.10' stroke='#1f6feb'/><polyline points='160,28 76,91 160,203' stroke-opacity='0.5'/><path d='M76,91 A84,18 0 0 0 244,91' stroke-opacity='0.6'/><path d='M76,91 A84,18 0 0 1 244,91' stroke-dasharray='5 4' stroke-opacity='0.5'/><line x1='160' y1='91' x2='244' y2='91' stroke='#d73a49' stroke-width='2.2'/><polyline points='160,79 172,79 172,91' stroke='#d73a49' stroke-width='1.5'/><g font-size='14' fill='currentColor' stroke='none'><text x='166' y='28'>A</text><text x='250' y='96'>B</text><text x='166' y='212'>C</text><text x='145' y='96' fill='#d73a49' font-weight='bold'>H</text><text x='204' y='84' text-anchor='middle' fill='#d73a49' font-weight='bold'>r = 12 cm</text><text x='144' y='64' text-anchor='end' fill='#1f6feb'>h₁</text><text x='144' y='152' text-anchor='end' fill='#1f6feb'>h₂</text></g></svg>"
  },

  // ---------- 4-4. 겉넓이와 부피 ----------
  {
    id: "u4-t4-L1",
    unit: 4,
    topic: "겉넓이와 부피",
    level: 1,
    q: "그림과 같이 밑면의 반지름의 길이가 <b>4 cm</b>이고 높이가 <b>7 cm</b>인 원기둥의 겉넓이는?",
    figure: "<svg viewBox='0 0 320 210' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><ellipse cx='160' cy='54' rx='56' ry='16' fill='#1f6feb' fill-opacity='0.10'/><line x1='104' y1='54' x2='104' y2='152'/><line x1='216' y1='54' x2='216' y2='152'/><path d='M104,152 A56,16 0 0 0 216,152'/><path d='M104,152 A56,16 0 0 1 216,152' stroke-dasharray='5 4' stroke-opacity='0.7'/><line x1='160' y1='54' x2='216' y2='54' stroke='#1f6feb' stroke-width='2'/><circle cx='160' cy='54' r='2.8' fill='#1f6feb' stroke='none'/><g font-size='15' fill='currentColor' stroke='none'><text x='188' y='48' text-anchor='middle' fill='#1f6feb'>4 cm</text><text x='232' y='108'>7 cm</text></g></svg>",
    choices: ["56π cm²", "72π cm²", "84π cm²", "88π cm²", "112π cm²"],
    answer: 3,
    steps: [
      "원기둥의 한 밑면의 넓이는 π × 4² = 16π (cm²)이므로 두 밑면의 넓이의 합은 16π × 2 = 32π (cm²)이다.",
      "옆면의 넓이는 (밑면의 둘레) × (높이) = (2π × 4) × 7 = 56π (cm²)이다.",
      "따라서 원기둥의 겉넓이는 32π + 56π = 88π (cm²)이므로 정답은 ④번이다."
    ],
    figureSol: null
  },
  {
    id: "u4-t4-L2",
    unit: 4,
    topic: "겉넓이와 부피",
    level: 2,
    q: "그림과 같이 반지름의 길이가 <b>6 cm</b>인 반구와 밑면의 반지름의 길이가 <b>6 cm</b>, 높이가 <b>8 cm</b>, 모선의 길이가 <b>10 cm</b>인 원뿔을 밑면이 일치하도록 붙인 입체도형의 겉넓이는?",
    figure: "<svg viewBox='0 0 320 230' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><path d='M94,102 A66,66 0 0 1 226,102' fill='#1f6feb' fill-opacity='0.09'/><path d='M94,102 A66,16 0 0 0 226,102'/><path d='M94,102 A66,16 0 0 1 226,102' stroke-dasharray='5 4' stroke-opacity='0.7'/><polyline points='94,102 160,190 226,102'/><line x1='160' y1='102' x2='160' y2='190' stroke-dasharray='4 4' stroke-width='1.6'/><line x1='160' y1='102' x2='226' y2='102' stroke='#1f6feb' stroke-width='2'/><polyline points='160,113 171,113 171,102' stroke='#1f6feb' stroke-width='1.4'/><g font-size='15' fill='currentColor' stroke='none'><text x='193' y='96' text-anchor='middle' fill='#1f6feb'>6 cm</text><text x='152' y='154' text-anchor='end'>8 cm</text><text x='204' y='158'>10 cm</text></g></svg>",
    choices: ["132π cm²", "168π cm²", "192π cm²", "204π cm²", "240π cm²"],
    answer: 0,
    steps: [
      "두 입체도형이 맞닿은 원 부분은 겉으로 드러나지 않으므로, 구하는 겉넓이는 (반구의 곡면의 넓이) + (원뿔의 옆넓이)이다.",
      "반구의 곡면의 넓이는 (1/2) × 4π × 6² = 72π (cm²)이다.",
      "원뿔의 옆넓이는 π × 6 × 10 = 60π (cm²)이다.",
      "따라서 입체도형의 겉넓이는 72π + 60π = 132π (cm²)이므로 정답은 ①번이다."
    ],
    figureSol: null
  },
  {
    id: "u4-t4-L3",
    unit: 4,
    topic: "겉넓이와 부피",
    level: 3,
    q: "그림과 같이 밑면의 반지름의 길이가 <b>6 cm</b>, 높이가 <b>12 cm</b>인 원기둥 모양의 그릇에 물이 가득 차 있다. 이 그릇에 꼭 맞게 들어가는 반지름의 길이가 <b>6 cm</b>인 구를 완전히 넣었다가 꺼낸 뒤, 남아 있는 물로 밑면의 반지름의 길이가 <b>4 cm</b>인 원뿔 모양의 그릇을 가득 채웠더니 물이 <b>80π cm<sup>3</sup></b> 남았다. 이때 원뿔 모양 그릇의 높이는?",
    figure: "<svg viewBox='0 0 360 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><ellipse cx='96' cy='46' rx='56' ry='14'/><line x1='40' y1='46' x2='40' y2='158'/><line x1='152' y1='46' x2='152' y2='158'/><path d='M40,158 A56,14 0 0 0 152,158'/><path d='M40,158 A56,14 0 0 1 152,158' stroke-dasharray='5 4' stroke-opacity='0.65'/><circle cx='96' cy='102' r='56' stroke='#1f6feb' fill='#1f6feb' fill-opacity='0.08'/><path d='M40,102 A56,14 0 0 0 152,102' stroke='#1f6feb' stroke-width='1.5'/><path d='M40,102 A56,14 0 0 1 152,102' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='4 4'/><line x1='96' y1='46' x2='152' y2='46' stroke='#1f6feb' stroke-width='1.8'/><path d='M188,102 L214,102 M206,95 L215,102 L206,109' stroke='#d73a49' stroke-width='2'/><polyline points='244,158 282,46 320,158'/><path d='M244,158 A38,11 0 0 0 320,158'/><path d='M244,158 A38,11 0 0 1 320,158' stroke-dasharray='5 4' stroke-opacity='0.65'/><line x1='282' y1='46' x2='282' y2='158' stroke='#d73a49' stroke-dasharray='4 4' stroke-width='1.6'/><line x1='282' y1='158' x2='320' y2='158' stroke='#1f6feb' stroke-width='1.8'/><g font-size='14' fill='currentColor' stroke='none'><text x='124' y='40' text-anchor='middle' fill='#1f6feb'>6 cm</text><text x='160' y='107'>12 cm</text><text x='301' y='182' text-anchor='middle' fill='#1f6feb'>4 cm</text><text x='324' y='107' fill='#d73a49' font-weight='bold'>? cm</text></g></svg>",
    choices: ["4 cm", "9 cm", "12 cm", "15 cm", "39 cm"],
    answer: 2,
    steps: [
      "원기둥 모양 그릇의 부피는 π × 6² × 12 = 432π (cm³)이다.",
      "원기둥에 꼭 맞는 반지름 6 cm인 구의 부피는 (4/3) × π × 6³ = 288π (cm³)이므로, 구를 넣었다가 꺼낸 뒤 그릇에 남아 있는 물의 부피는 432π − 288π = 144π (cm³)이다.",
      "남은 물 144π cm³로 원뿔 모양 그릇을 가득 채우고 80π cm³가 남았으므로 원뿔 모양 그릇의 부피는 144π − 80π = 64π (cm³)이다.",
      "원뿔의 높이를 h cm라 하면 (1/3) × π × 4² × h = 64π에서 (16/3)h = 64이므로 h = 12이다. 따라서 구하는 높이는 12 cm이고 정답은 ③번이다."
    ],
    figureSol: null
  },

  // ==================== 5단원: 자료의 정리와 해석 ====================
  // ---------- 5-1. 대푯값 ----------
  {
    id: "u5-t1-L1",
    unit: 5,
    topic: "대푯값",
    level: 1,
    q: "다음 표는 지민이네 모둠 학생 8명의 일주일간 독서 시간(단위: 시간)을 조사한 것이다. 이 자료의 중앙값을 <b>a</b>, 최빈값을 <b>b</b>라 할 때, <b>a + b</b>의 값은?<table style='border-collapse:collapse;margin:14px auto;font-size:16px;text-align:center'><tr><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>학생</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>A</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>B</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>C</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>D</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>E</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>F</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>G</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>H</th></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'><b>시간</b></td><td style='border:1px solid #cbd5e1;padding:6px 12px'>9</td><td style='border:1px solid #cbd5e1;padding:6px 12px'>4</td><td style='border:1px solid #cbd5e1;padding:6px 12px'>9</td><td style='border:1px solid #cbd5e1;padding:6px 12px'>2</td><td style='border:1px solid #cbd5e1;padding:6px 12px'>6</td><td style='border:1px solid #cbd5e1;padding:6px 12px'>9</td><td style='border:1px solid #cbd5e1;padding:6px 12px'>1</td><td style='border:1px solid #cbd5e1;padding:6px 12px'>8</td></tr></table>",
    figure: null,
    choices: ["15", "16", "17", "18", "22"],
    answer: 1,
    steps: [
      "자료를 작은 값부터 크기순으로 나열하면 1, 2, 4, 6, 8, 9, 9, 9이다.",
      "변량이 8개(짝수 개)이므로 중앙값은 가운데 두 값인 4번째 값(6)과 5번째 값(8)의 평균인 a = (6 + 8) ÷ 2 = 7이다.",
      "가장 많이 나타난 값은 3번 나타난 9이므로 최빈값은 b = 9이다. 따라서 a + b = 7 + 9 = 16이므로 정답은 ②번이다."
    ],
    figureSol: null
  },
  {
    id: "u5-t1-L2",
    unit: 5,
    topic: "대푯값",
    level: 2,
    q: "다음 표는 어느 동아리 학생 7명의 턱걸이 횟수를 나타낸 것이다. 이 자료의 평균이 <b>10회</b>일 때, 중앙값과 최빈값의 합은?<table style='border-collapse:collapse;margin:14px auto;font-size:16px;text-align:center'><tr><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>학생</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>1</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>2</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>3</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>4</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>5</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>6</th><th style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'>7</th></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc'><b>횟수(회)</b></td><td style='border:1px solid #cbd5e1;padding:6px 12px'>12</td><td style='border:1px solid #cbd5e1;padding:6px 12px'>7</td><td style='border:1px solid #cbd5e1;padding:6px 12px'>15</td><td style='border:1px solid #cbd5e1;padding:6px 12px'><b>x</b></td><td style='border:1px solid #cbd5e1;padding:6px 12px'>4</td><td style='border:1px solid #cbd5e1;padding:6px 12px'>12</td><td style='border:1px solid #cbd5e1;padding:6px 12px'>11</td></tr></table>",
    figure: null,
    choices: ["20", "21", "22", "23", "24"],
    answer: 3,
    steps: [
      "7명의 평균이 10회이므로 7개 변량의 총합은 10 × 7 = 70이다.",
      "알려진 6개 값의 합은 12 + 7 + 15 + 4 + 12 + 11 = 61이므로 x = 70 − 61 = 9이다.",
      "자료를 크기순으로 나열하면 4, 7, 9, 11, 12, 12, 15이므로 중앙값은 4번째 값인 11이고, 최빈값은 2번 나타난 12이다.",
      "따라서 중앙값과 최빈값의 합은 11 + 12 = 23이므로 정답은 ④번이다."
    ],
    figureSol: null
  },
  {
    id: "u5-t1-L3",
    unit: 5,
    topic: "대푯값",
    level: 3,
    q: "다음 표의 5개의 자연수 자료(단, <b>a ≤ b</b>)에서 평균이 <b>8</b>이고, 중앙값과 최빈값이 서로 같을 때(최빈값은 하나뿐이다), <b>a × b</b>의 값은?<table style='border-collapse:collapse;margin:14px auto;font-size:17px;text-align:center'><tr><td style='border:1px solid #cbd5e1;padding:8px 18px'>4</td><td style='border:1px solid #cbd5e1;padding:8px 18px'>7</td><td style='border:1px solid #cbd5e1;padding:8px 18px'>12</td><td style='border:1px solid #cbd5e1;padding:8px 18px'><b>a</b></td><td style='border:1px solid #cbd5e1;padding:8px 18px'><b>b</b></td></tr></table>",
    figure: null,
    choices: ["42", "52", "60", "66", "70"],
    answer: 4,
    steps: [
      "5개 자연수의 평균이 8이므로 총합은 8 × 5 = 40이다. 따라서 4 + 7 + 12 + a + b = 40에서 a + b = 17이다.",
      "a, b는 자연수이고 합 17이 홀수이므로 a ≠ b이다. 따라서 이 자료에 최빈값이 존재하려면 a, b 중 적어도 하나는 4, 7, 12 중 하나와 같아야 한다.",
      "각 경우를 나누어 확인하자. (ⅰ) 하나가 4이면 다른 하나는 13 → 자료 4, 4, 7, 12, 13은 중앙값 7, 최빈값 4로 다르다. (ⅱ) 하나가 12이면 다른 하나는 5 → 자료 4, 5, 7, 12, 12는 중앙값 7, 최빈값 12로 다르다.",
      "(ⅲ) 하나가 7이면 다른 하나는 10 → 자료 4, 7, 7, 10, 12는 중앙값 7, 최빈값 7로 서로 같고 최빈값도 하나뿐이다. 따라서 a = 7, b = 10이고 a × b = 70이므로 정답은 ⑤번이다."
    ],
    figureSol: null
  },

  // ---------- 5-2. 줄기와 잎 그림·도수분포표 ----------
  {
    id: "u5-t2-L1",
    unit: 5,
    topic: "줄기와 잎 그림·도수분포표",
    level: 1,
    q: "다음 줄기와 잎 그림은 어느 반 학생들의 1분간 줄넘기 횟수를 조사하여 나타낸 것이다. 줄넘기 횟수가 <b>90회 이상</b>인 학생은 전체의 몇 %인가?<table style='border-collapse:collapse;margin:14px auto;font-size:16px'><tr><th colspan='2' style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc;text-align:right;font-weight:normal'>(6 | 2는 62회)</th></tr><tr><th style='border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc'>줄기</th><th style='border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc;text-align:left'>잎</th></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px;text-align:center'><b>6</b></td><td style='border:1px solid #cbd5e1;padding:6px 16px;letter-spacing:4px'>2 5 8</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px;text-align:center'><b>7</b></td><td style='border:1px solid #cbd5e1;padding:6px 16px;letter-spacing:4px'>1 3 4 7 9</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px;text-align:center'><b>8</b></td><td style='border:1px solid #cbd5e1;padding:6px 16px;letter-spacing:4px'>0 2 5 6 7 8 9</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px;text-align:center'><b>9</b></td><td style='border:1px solid #cbd5e1;padding:6px 16px;letter-spacing:4px'>1 3 4 6 8</td></tr></table>",
    figure: null,
    choices: ["25%", "30%", "35%", "60%", "75%"],
    answer: 0,
    steps: [
      "각 줄기의 잎의 개수를 모두 더하면 전체 학생 수는 3 + 5 + 7 + 5 = 20(명)이다.",
      "줄넘기 횟수가 90회 이상인 학생은 줄기가 9인 91, 93, 94, 96, 98의 5명이다.",
      "따라서 전체에 대한 백분율은 (5 / 20) × 100 = 25(%)이므로 정답은 ①번이다."
    ],
    figureSol: null
  },
  {
    id: "u5-t2-L2",
    unit: 5,
    topic: "줄기와 잎 그림·도수분포표",
    level: 2,
    q: "다음 도수분포표는 어느 반 학생 <b>40명</b>의 하루 스마트폰 사용 시간을 조사하여 나타낸 것이다. 사용 시간이 <b>90분 이상</b>인 학생이 전체의 <b>40%</b>일 때, <b>A − B</b>의 값은?<table style='border-collapse:collapse;margin:14px auto;font-size:16px;text-align:center'><tr><th style='border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc'>사용 시간(분)</th><th style='border:1px solid #cbd5e1;padding:6px 18px;background:#f8fafc'>학생 수(명)</th></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px'>30 이상 ~ 60 미만</td><td style='border:1px solid #cbd5e1;padding:6px 18px'>6</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px'>60 이상 ~ 90 미만</td><td style='border:1px solid #cbd5e1;padding:6px 18px'><b>A</b></td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px'>90 이상 ~ 120 미만</td><td style='border:1px solid #cbd5e1;padding:6px 18px'>10</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px'>120 이상 ~ 150 미만</td><td style='border:1px solid #cbd5e1;padding:6px 18px'><b>B</b></td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc'><b>합계</b></td><td style='border:1px solid #cbd5e1;padding:6px 18px;background:#f8fafc'><b>40</b></td></tr></table>",
    figure: null,
    choices: ["6", "8", "10", "12", "18"],
    answer: 3,
    steps: [
      "사용 시간이 90분 이상인 학생은 전체 40명의 40%이므로 40 × (40 / 100) = 16(명)이다.",
      "90분 이상에 해당하는 두 계급의 도수의 합이 16이므로 10 + B = 16에서 B = 6이다.",
      "전체 도수의 합이 40이므로 6 + A + 10 + 6 = 40에서 A = 18이다.",
      "따라서 A − B = 18 − 6 = 12이므로 정답은 ④번이다."
    ],
    figureSol: null
  },
  {
    id: "u5-t2-L3",
    unit: 5,
    topic: "줄기와 잎 그림·도수분포표",
    level: 3,
    q: "다음 도수분포표는 어느 반 학생들의 50 m 달리기 기록을 조사하여 나타낸 것인데 일부가 지워졌다. 기록이 <b>8초 미만</b>인 학생은 전체의 <b>15%</b>이고, <b>A : B = 4 : 5</b>일 때, 기록이 <b>빠른 쪽에서 17번째</b>인 학생이 속하는 계급의 도수는?<table style='border-collapse:collapse;margin:14px auto;font-size:16px;text-align:center'><tr><th style='border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc'>기록(초)</th><th style='border:1px solid #cbd5e1;padding:6px 18px;background:#f8fafc'>학생 수(명)</th></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px'>7 이상 ~ 8 미만</td><td style='border:1px solid #cbd5e1;padding:6px 18px'>6</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px'>8 이상 ~ 9 미만</td><td style='border:1px solid #cbd5e1;padding:6px 18px'><b>A</b></td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px'>9 이상 ~ 10 미만</td><td style='border:1px solid #cbd5e1;padding:6px 18px'><b>B</b></td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px'>10 이상 ~ 11 미만</td><td style='border:1px solid #cbd5e1;padding:6px 18px'>7</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc'><b>합계</b></td><td style='border:1px solid #cbd5e1;padding:6px 18px;background:#f8fafc'><b>?</b></td></tr></table>",
    figure: null,
    choices: ["9명", "12명", "15명", "18명", "27명"],
    answer: 1,
    steps: [
      "전체 학생 수를 N명이라 하면 8초 미만인 학생 6명이 전체의 15%이므로 N × (15 / 100) = 6에서 N = 40(명)이다.",
      "나머지 두 계급의 도수의 합은 A + B = 40 − (6 + 7) = 27이다.",
      "A : B = 4 : 5이므로 비례배분하면 A = 27 × (4 / 9) = 12, B = 27 × (5 / 9) = 15이다.",
      "달리기는 시간이 짧을수록 기록이 빠르므로 빠른 쪽에서 1~6번째는 '7초 이상 8초 미만', 7~18번째(6 + 12 = 18)는 '8초 이상 9초 미만' 계급에 속한다.",
      "따라서 빠른 쪽에서 17번째인 학생이 속하는 계급은 '8초 이상 9초 미만'이고 그 도수는 12명이므로 정답은 ②번이다."
    ],
    figureSol: null
  },

  // ---------- 5-3. 히스토그램·도수분포다각형 ----------
  {
    id: "u5-t3-L1",
    unit: 5,
    topic: "히스토그램·도수분포다각형",
    level: 1,
    q: "다음 히스토그램은 어느 반 학생들의 수학 점수를 조사하여 나타낸 것이다. 이 히스토그램의 모든 직사각형의 넓이의 합은?",
    figure: "<svg viewBox='0 0 380 235' fill='none' stroke='currentColor' stroke-width='1.6'><g stroke='currentColor' stroke-opacity='0.18' stroke-width='1'><line x1='55' y1='40' x2='345' y2='40'/><line x1='55' y1='70' x2='345' y2='70'/><line x1='55' y1='100' x2='345' y2='100'/><line x1='55' y1='130' x2='345' y2='130'/><line x1='55' y1='160' x2='345' y2='160'/></g><g stroke='currentColor' stroke-opacity='0.10' stroke-width='1' stroke-dasharray='3 3'><line x1='55' y1='55' x2='345' y2='55'/><line x1='55' y1='85' x2='345' y2='85'/><line x1='55' y1='115' x2='345' y2='115'/><line x1='55' y1='145' x2='345' y2='145'/><line x1='55' y1='175' x2='345' y2='175'/></g><g fill='#1f6feb' fill-opacity='0.18' stroke='#1f6feb' stroke-width='2'><rect x='85' y='145' width='48' height='45'/><rect x='133' y='115' width='48' height='75'/><rect x='181' y='55' width='48' height='135'/><rect x='229' y='85' width='48' height='105'/><rect x='277' y='130' width='48' height='60'/></g><line x1='55' y1='25' x2='55' y2='190' stroke-width='2'/><polyline points='55,190 64,190 68,184 73,196 77,190 350,190' stroke-width='2'/><g font-size='14' fill='currentColor' stroke='none'><text x='46' y='45' text-anchor='end'>10</text><text x='46' y='75' text-anchor='end'>8</text><text x='46' y='105' text-anchor='end'>6</text><text x='46' y='135' text-anchor='end'>4</text><text x='46' y='165' text-anchor='end'>2</text><text x='46' y='195' text-anchor='end'>0</text><text x='32' y='20'>(명)</text><text x='85' y='212' text-anchor='middle'>50</text><text x='133' y='212' text-anchor='middle'>60</text><text x='181' y='212' text-anchor='middle'>70</text><text x='229' y='212' text-anchor='middle'>80</text><text x='277' y='212' text-anchor='middle'>90</text><text x='325' y='212' text-anchor='middle'>100</text><text x='352' y='212'>(점)</text></g></svg>",
    choices: ["28", "140", "240", "280", "300"],
    answer: 3,
    steps: [
      "히스토그램에서 각 계급의 도수를 차례대로 읽으면 3, 5, 9, 7, 4이므로 도수의 총합은 3 + 5 + 9 + 7 + 4 = 28(명)이다.",
      "히스토그램에서 모든 직사각형의 넓이의 합은 (계급의 크기) × (도수의 총합)과 같고 계급의 크기는 10이다.",
      "따라서 구하는 넓이의 합은 10 × 28 = 280이므로 정답은 ④번이다."
    ],
    figureSol: null
  },
  {
    id: "u5-t3-L2",
    unit: 5,
    topic: "히스토그램·도수분포다각형",
    level: 2,
    q: "다음 그림은 어느 반 학생들의 과학 수행평가 점수를 도수분포다각형으로 나타낸 것인데 일부가 가려졌다. 이 도수분포다각형과 가로축으로 둘러싸인 부분의 넓이가 <b>150</b>일 때, 점수가 <b>80점 이상</b>인 학생은 전체의 몇 %인가?",
    figure: "<svg viewBox='0 0 400 235' fill='none' stroke='currentColor' stroke-width='1.6'><g stroke='currentColor' stroke-opacity='0.18' stroke-width='1'><line x1='55' y1='50' x2='375' y2='50'/><line x1='55' y1='78' x2='375' y2='78'/><line x1='55' y1='106' x2='375' y2='106'/><line x1='55' y1='134' x2='375' y2='134'/><line x1='55' y1='162' x2='375' y2='162'/></g><g stroke='currentColor' stroke-opacity='0.10' stroke-width='1' stroke-dasharray='3 3'><line x1='55' y1='64' x2='375' y2='64'/><line x1='55' y1='92' x2='375' y2='92'/><line x1='55' y1='120' x2='375' y2='120'/><line x1='55' y1='148' x2='375' y2='148'/><line x1='55' y1='176' x2='375' y2='176'/></g><polyline points='92,190 136,148 180,78 224,50 246,78' stroke='#1f6feb' stroke-width='2.4'/><polyline points='290,127 312,148 356,190' stroke='#1f6feb' stroke-width='2.4'/><g fill='#1f6feb' stroke='none'><circle cx='92' cy='190' r='3.5'/><circle cx='136' cy='148' r='4'/><circle cx='180' cy='78' r='4'/><circle cx='224' cy='50' r='4'/><circle cx='312' cy='148' r='4'/><circle cx='356' cy='190' r='3.5'/></g><rect x='246' y='44' width='44' height='146' fill='#d73a49' fill-opacity='0.12' stroke='#d73a49' stroke-width='2' stroke-dasharray='5 4'/><text x='268' y='124' text-anchor='middle' font-size='20' font-weight='bold' fill='#d73a49' stroke='none'>?</text><line x1='55' y1='32' x2='55' y2='190' stroke-width='2'/><polyline points='55,190 64,190 68,184 73,196 77,190 380,190' stroke-width='2'/><g font-size='14' fill='currentColor' stroke='none'><text x='46' y='55' text-anchor='end'>10</text><text x='46' y='83' text-anchor='end'>8</text><text x='46' y='111' text-anchor='end'>6</text><text x='46' y='139' text-anchor='end'>4</text><text x='46' y='167' text-anchor='end'>2</text><text x='46' y='195' text-anchor='end'>0</text><text x='32' y='24'>(명)</text><text x='114' y='212' text-anchor='middle'>65</text><text x='158' y='212' text-anchor='middle'>70</text><text x='202' y='212' text-anchor='middle'>75</text><text x='246' y='212' text-anchor='middle'>80</text><text x='290' y='212' text-anchor='middle'>85</text><text x='334' y='212' text-anchor='middle'>90</text><text x='368' y='212'>(점)</text></g></svg>",
    choices: ["30%", "35%", "40%", "60%", "70%"],
    answer: 0,
    steps: [
      "도수분포다각형과 가로축으로 둘러싸인 부분의 넓이는 (계급의 크기) × (도수의 총합)과 같다.",
      "계급의 크기가 5이고 넓이가 150이므로 전체 학생 수는 150 ÷ 5 = 30(명)이다.",
      "가려지지 않은 네 계급의 도수는 차례대로 3, 8, 10, 3이므로 가려진 '80점 이상 85점 미만' 계급의 도수는 30 − (3 + 8 + 10 + 3) = 6(명)이다.",
      "점수가 80점 이상인 학생은 6 + 3 = 9(명)이므로 전체의 (9 / 30) × 100 = 30(%)이다. 따라서 정답은 ①번이다."
    ],
    figureSol: null
  },
  {
    id: "u5-t3-L3",
    unit: 5,
    topic: "히스토그램·도수분포다각형",
    level: 3,
    q: "다음 히스토그램은 어느 반 학생들의 통학 시간을 조사하여 나타낸 것인데 일부가 찢어졌다. 통학 시간이 <b>20분 미만</b>인 학생은 전체의 <b>30%</b>이고, <b>20분 이상 30분 미만</b>과 <b>30분 이상 40분 미만</b>인 두 계급의 직사각형의 넓이의 비가 <b>5 : 4</b>일 때, 통학 시간이 <b>30분 이상</b>인 학생들에 해당하는 직사각형들의 넓이의 합은?",
    figure: "<svg viewBox='0 0 390 235' fill='none' stroke='currentColor' stroke-width='1.6'><g stroke='currentColor' stroke-opacity='0.18' stroke-width='1'><line x1='55' y1='50' x2='360' y2='50'/><line x1='55' y1='78' x2='360' y2='78'/><line x1='55' y1='106' x2='360' y2='106'/><line x1='55' y1='134' x2='360' y2='134'/><line x1='55' y1='162' x2='360' y2='162'/></g><g fill='#1f6feb' fill-opacity='0.18' stroke='#1f6feb' stroke-width='2'><rect x='55' y='134' width='48' height='56'/><rect x='103' y='78' width='48' height='112'/><rect x='247' y='106' width='48' height='84'/><rect x='295' y='134' width='48' height='56'/></g><path d='M151,190 L151,42 L168,52 L185,40 L203,54 L222,42 L247,50 L247,190 Z' fill='#d73a49' fill-opacity='0.12' stroke='#d73a49' stroke-width='2' stroke-dasharray='5 4'/><text x='199' y='125' text-anchor='middle' font-size='20' font-weight='bold' fill='#d73a49' stroke='none'>?</text><line x1='55' y1='32' x2='55' y2='190' stroke-width='2'/><line x1='55' y1='190' x2='365' y2='190' stroke-width='2'/><g font-size='14' fill='currentColor' stroke='none'><text x='46' y='55' text-anchor='end'>10</text><text x='46' y='83' text-anchor='end'>8</text><text x='46' y='111' text-anchor='end'>6</text><text x='46' y='139' text-anchor='end'>4</text><text x='46' y='167' text-anchor='end'>2</text><text x='46' y='195' text-anchor='end'>0</text><text x='32' y='24'>(명)</text><text x='55' y='212' text-anchor='middle'>0</text><text x='103' y='212' text-anchor='middle'>10</text><text x='151' y='212' text-anchor='middle'>20</text><text x='199' y='212' text-anchor='middle'>30</text><text x='247' y='212' text-anchor='middle'>40</text><text x='295' y='212' text-anchor='middle'>50</text><text x='343' y='212' text-anchor='middle'>60</text><text x='362' y='212'>(분)</text></g></svg>",
    choices: ["80", "100", "180", "200", "280"],
    answer: 2,
    steps: [
      "통학 시간이 20분 미만인 학생 수는 4 + 8 = 12(명)이고 이것이 전체의 30%이므로, 전체 학생 수를 N명이라 하면 N × (30 / 100) = 12에서 N = 40(명)이다.",
      "찢어진 두 계급 '20~30분'과 '30~40분'의 도수를 각각 a명, b명이라 하면 a + b = 40 − (4 + 8 + 6 + 4) = 18이다.",
      "히스토그램에서 각 계급의 크기(가로 길이)가 모두 10으로 같으므로 두 직사각형의 넓이의 비 5 : 4는 곧 도수의 비 a : b = 5 : 4와 같다. 따라서 a = 18 × (5 / 9) = 10, b = 18 × (4 / 9) = 8이다.",
      "통학 시간이 30분 이상인 학생 수는 8 + 6 + 4 = 18(명)이므로 해당하는 직사각형들의 넓이의 합은 10 × 18 = 180이다. 따라서 정답은 ③번이다."
    ],
    figureSol: null
  },

  // ---------- 5-4. 상대도수 ----------
  {
    id: "u5-t4-L1",
    unit: 5,
    topic: "상대도수",
    level: 1,
    q: "다음 표는 어느 동아리 회원 <b>50명</b>의 나이를 조사하여 만든 상대도수의 분포표이다. <b>a + b</b>의 값은?<table style='border-collapse:collapse;margin:14px auto;font-size:16px;text-align:center'><tr><th style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc'>나이(세)</th><th style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc'>도수(명)</th><th style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc'>상대도수</th></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 14px'>10 이상 ~ 15 미만</td><td style='border:1px solid #cbd5e1;padding:6px 14px'>8</td><td style='border:1px solid #cbd5e1;padding:6px 14px'>0.16</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 14px'>15 이상 ~ 20 미만</td><td style='border:1px solid #cbd5e1;padding:6px 14px'><b>a</b></td><td style='border:1px solid #cbd5e1;padding:6px 14px'>0.34</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 14px'>20 이상 ~ 25 미만</td><td style='border:1px solid #cbd5e1;padding:6px 14px'>15</td><td style='border:1px solid #cbd5e1;padding:6px 14px'>0.30</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 14px'>25 이상 ~ 30 미만</td><td style='border:1px solid #cbd5e1;padding:6px 14px'>10</td><td style='border:1px solid #cbd5e1;padding:6px 14px'><b>b</b></td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc'><b>합계</b></td><td style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc'><b>50</b></td><td style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc'><b>1</b></td></tr></table>",
    figure: null,
    choices: ["15.2", "16.2", "16.8", "17.1", "17.2"],
    answer: 4,
    steps: [
      "(어떤 계급의 도수) = (도수의 총합) × (그 계급의 상대도수)이므로 a = 50 × 0.34 = 17이다.",
      "상대도수의 합은 항상 1이므로 b = 1 − (0.16 + 0.34 + 0.30) = 0.20이다. (또는 10 ÷ 50 = 0.20)",
      "따라서 a + b = 17 + 0.2 = 17.2이므로 정답은 ⑤번이다."
    ],
    figureSol: null
  },
  {
    id: "u5-t4-L2",
    unit: 5,
    topic: "상대도수",
    level: 2,
    q: "다음 그림은 전체 학생 수가 각각 <b>40명</b>, <b>60명</b>인 A반과 B반 학생들의 영어 점수를 상대도수의 분포 그래프로 나타낸 것이다. 점수가 <b>80점 이상</b>인 학생 수는 B반이 A반보다 몇 명 더 많은가?",
    figure: "<svg viewBox='0 0 400 245' fill='none' stroke='currentColor' stroke-width='1.6'><g stroke='currentColor' stroke-opacity='0.18' stroke-width='1'><line x1='62' y1='51' x2='375' y2='51'/><line x1='62' y1='87' x2='375' y2='87'/><line x1='62' y1='123' x2='375' y2='123'/><line x1='62' y1='159' x2='375' y2='159'/></g><g stroke='currentColor' stroke-opacity='0.11' stroke-width='1' stroke-dasharray='3 3'><line x1='62' y1='69' x2='375' y2='69'/><line x1='62' y1='105' x2='375' y2='105'/><line x1='62' y1='141' x2='375' y2='141'/><line x1='62' y1='177' x2='375' y2='177'/></g><polyline points='96,195 140,159 184,123 228,69 272,105 316,159 360,195' stroke='#1f6feb' stroke-width='2.4'/><g fill='#1f6feb' stroke='none'><circle cx='96' cy='195' r='3.5'/><circle cx='140' cy='159' r='4'/><circle cx='184' cy='123' r='4'/><circle cx='228' cy='69' r='4'/><circle cx='272' cy='105' r='4'/><circle cx='316' cy='159' r='4'/><circle cx='360' cy='195' r='3.5'/></g><polyline points='96,195 140,177 184,105 228,51 272,141 316,141 360,195' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='6 4'/><g fill='#d73a49' stroke='none'><rect x='136.5' y='173.5' width='7' height='7'/><rect x='180.5' y='101.5' width='7' height='7'/><rect x='224.5' y='47.5' width='7' height='7'/><rect x='268.5' y='137.5' width='7' height='7'/><rect x='312.5' y='137.5' width='7' height='7'/></g><line x1='62' y1='32' x2='62' y2='195' stroke-width='2'/><polyline points='62,195 71,195 75,189 80,201 84,195 380,195' stroke-width='2'/><g font-size='14' fill='currentColor' stroke='none'><text x='54' y='56' text-anchor='end'>0.4</text><text x='54' y='92' text-anchor='end'>0.3</text><text x='54' y='128' text-anchor='end'>0.2</text><text x='54' y='164' text-anchor='end'>0.1</text><text x='54' y='200' text-anchor='end'>0</text><text x='18' y='24'>(상대도수)</text><text x='118' y='217' text-anchor='middle'>50</text><text x='162' y='217' text-anchor='middle'>60</text><text x='206' y='217' text-anchor='middle'>70</text><text x='250' y='217' text-anchor='middle'>80</text><text x='294' y='217' text-anchor='middle'>90</text><text x='338' y='217' text-anchor='middle'>100</text><text x='366' y='217'>(점)</text></g><line x1='286' y1='26' x2='314' y2='26' stroke='#1f6feb' stroke-width='2.4'/><circle cx='300' cy='26' r='3.5' fill='#1f6feb' stroke='none'/><text x='320' y='31' font-size='14' fill='#1f6feb' stroke='none'>A반</text><line x1='286' y1='46' x2='314' y2='46' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5 3'/><rect x='297' y='43' width='6' height='6' fill='#d73a49' stroke='none'/><text x='320' y='51' font-size='14' fill='#d73a49' stroke='none'>B반</text></svg>",
    choices: ["2명", "4명", "5명", "6명", "9명"],
    answer: 1,
    steps: [
      "그래프에서 80점 이상('80~90점', '90~100점')의 상대도수의 합을 구하면 A반은 0.25 + 0.10 = 0.35이고, B반은 0.15 + 0.15 = 0.30이다.",
      "A반의 전체 학생 수는 40명이므로 80점 이상인 학생 수는 40 × 0.35 = 14(명)이다.",
      "B반의 전체 학생 수는 60명이므로 80점 이상인 학생 수는 60 × 0.30 = 18(명)이다.",
      "따라서 B반이 A반보다 18 − 14 = 4(명) 더 많으므로 정답은 ②번이다."
    ],
    figureSol: null
  },
  {
    id: "u5-t4-L3",
    unit: 5,
    topic: "상대도수",
    level: 3,
    q: "다음 표와 같이 A 중학교와 B 중학교 1학년 전체 학생 수의 비는 <b>3 : 2</b>이고, 국어 성적이 80점 이상 90점 미만인 학생 수의 비는 <b>9 : 8</b>이다. A 중학교에서 이 계급의 상대도수가 <b>0.30</b>일 때, A 중학교와 B 중학교 1학년 전체를 합쳤을 때 80점 이상 90점 미만인 계급의 상대도수는?<table style='border-collapse:collapse;margin:14px auto;font-size:16px;text-align:center'><tr><th style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc'>구분</th><th style='border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc'>A 중학교</th><th style='border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc'>B 중학교</th></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc'><b>전체 학생 수의 비</b></td><td style='border:1px solid #cbd5e1;padding:6px 16px'>3</td><td style='border:1px solid #cbd5e1;padding:6px 16px'>2</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc'><b>80~90점 학생 수의 비</b></td><td style='border:1px solid #cbd5e1;padding:6px 16px'>9</td><td style='border:1px solid #cbd5e1;padding:6px 16px'>8</td></tr><tr><td style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc'><b>80~90점 상대도수</b></td><td style='border:1px solid #cbd5e1;padding:6px 16px'>0.30</td><td style='border:1px solid #cbd5e1;padding:6px 16px'><b>?</b></td></tr></table>",
    figure: null,
    choices: ["0.28", "0.32", "0.34", "0.35", "0.40"],
    answer: 2,
    steps: [
      "A 중학교와 B 중학교의 1학년 전체 학생 수를 각각 3k명, 2k명(k > 0)이라 하면 두 학교 전체 학생 수의 합은 3k + 2k = 5k(명)이다.",
      "A 중학교에서 80점 이상 90점 미만인 계급의 상대도수가 0.30이므로 이 계급의 학생 수는 3k × 0.30 = 0.9k(명)이다.",
      "두 학교의 80점 이상 90점 미만인 학생 수의 비가 9 : 8이므로 B 중학교의 이 계급의 학생 수는 0.9k × (8 / 9) = 0.8k(명)이다.",
      "두 학교 전체에서 80점 이상 90점 미만인 학생 수의 합은 0.9k + 0.8k = 1.7k(명)이므로 구하는 상대도수는 1.7k ÷ 5k = 0.34이다. 따라서 정답은 ③번이다."
    ],
    figureSol: null
  }
);
