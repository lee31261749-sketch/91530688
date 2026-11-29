// 중1 2학기 1~3단원 문제 은행 (기본 도형 · 작도와 합동 · 평면도형의 성질)
// 각 단원 4토픽 × 3레벨 = 12문제, 총 36문제

// ==================== 1단원: 기본 도형 ====================
BANK.problems.push(
  {
    id: "u1-t1-L1",
    unit: 1,
    topic: "점·선·면과 교점·교선",
    level: 1,
    q: "그림과 같은 삼각기둥에서 교점의 개수를 a, 교선의 개수를 b라 할 때, a + b의 값은?",
    figure: "<svg viewBox='0 0 320 200'><polygon points='100,52 215,52 155,22' fill='#1f6feb' fill-opacity='0.12' stroke='currentColor' stroke-width='2'/><line x1='100' y1='52' x2='100' y2='156' stroke='currentColor' stroke-width='2'/><line x1='215' y1='52' x2='215' y2='156' stroke='currentColor' stroke-width='2'/><line x1='155' y1='22' x2='155' y2='126' stroke='currentColor' stroke-width='1.5' stroke-dasharray='5,4'/><line x1='100' y1='156' x2='215' y2='156' stroke='currentColor' stroke-width='2'/><line x1='100' y1='156' x2='155' y2='126' stroke='currentColor' stroke-width='1.5' stroke-dasharray='5,4'/><line x1='215' y1='156' x2='155' y2='126' stroke='currentColor' stroke-width='1.5' stroke-dasharray='5,4'/><circle cx='100' cy='52' r='3.5' fill='#1f6feb'/><circle cx='215' cy='52' r='3.5' fill='#1f6feb'/><circle cx='155' cy='22' r='3.5' fill='#1f6feb'/><circle cx='100' cy='156' r='3.5' fill='#1f6feb'/><circle cx='215' cy='156' r='3.5' fill='#1f6feb'/><circle cx='155' cy='126' r='3.5' fill='#1f6feb'/><text x='158' y='186' font-size='14' text-anchor='middle' fill='currentColor'>삼각기둥</text></svg>",
    choices: ["11", "12", "14", "15", "18"],
    answer: 3,
    steps: [
      "입체도형에서 교점의 개수는 꼭짓점의 개수와 같고, 교선의 개수는 모서리의 개수와 같다. 삼각기둥의 꼭짓점은 두 밑면에 각각 3개씩이므로 a = 6이다.",
      "삼각기둥의 모서리는 두 밑면에 3개씩, 옆면에 3개이므로 b = 9이다. 따라서 a + b = 6 + 9 = 15이다."
    ],
    figureSol: null
  },
  {
    id: "u1-t1-L2",
    unit: 1,
    topic: "점·선·면과 교점·교선",
    level: 2,
    q: "그림과 같이 한 직선 위에 네 점 A, B, C, D가 차례로 놓여 있다. 선분 AB : 선분 BC : 선분 CD = 2 : 3 : 5이고 선분 AD = 40 cm일 때, 선분 AB의 중점 M과 선분 CD의 중점 N 사이의 거리 MN은?",
    figure: "<svg viewBox='0 0 320 160'><line x1='20' y1='78' x2='300' y2='78' stroke='currentColor' stroke-width='2'/><line x1='48' y1='72' x2='48' y2='84' stroke='#1f6feb' stroke-width='2'/><line x1='230' y1='72' x2='230' y2='84' stroke='#1f6feb' stroke-width='2'/><line x1='34' y1='73' x2='34' y2='83' stroke='currentColor' stroke-width='1.5'/><line x1='62' y1='73' x2='62' y2='83' stroke='currentColor' stroke-width='1.5'/><line x1='193' y1='73' x2='193' y2='83' stroke='currentColor' stroke-width='1.5'/><line x1='198' y1='73' x2='198' y2='83' stroke='currentColor' stroke-width='1.5'/><line x1='263' y1='73' x2='263' y2='83' stroke='currentColor' stroke-width='1.5'/><line x1='268' y1='73' x2='268' y2='83' stroke='currentColor' stroke-width='1.5'/><circle cx='20' cy='78' r='3.5' fill='currentColor'/><circle cx='48' cy='78' r='3.5' fill='#1f6feb'/><circle cx='76' cy='78' r='3.5' fill='currentColor'/><circle cx='160' cy='78' r='3.5' fill='currentColor'/><circle cx='230' cy='78' r='3.5' fill='#1f6feb'/><circle cx='300' cy='78' r='3.5' fill='currentColor'/><text x='20' y='62' font-size='14' text-anchor='middle' fill='currentColor'>A</text><text x='48' y='62' font-size='14' text-anchor='middle' fill='#1f6feb'>M</text><text x='76' y='62' font-size='14' text-anchor='middle' fill='currentColor'>B</text><text x='160' y='62' font-size='14' text-anchor='middle' fill='currentColor'>C</text><text x='230' y='62' font-size='14' text-anchor='middle' fill='#1f6feb'>N</text><text x='300' y='62' font-size='14' text-anchor='middle' fill='currentColor'>D</text><path d='M20,96 Q160,126 300,96' fill='none' stroke='currentColor' stroke-width='1.5' stroke-dasharray='4,3'/><text x='160' y='132' font-size='14' text-anchor='middle' fill='currentColor'>40 cm</text><path d='M48,40 Q139,14 230,40' fill='none' stroke='#1f6feb' stroke-width='1.8'/><text x='139' y='24' font-size='14' text-anchor='middle' fill='#1f6feb'>?</text></svg>",
    choices: ["20 cm", "24 cm", "26 cm", "28 cm", "30 cm"],
    answer: 2,
    steps: [
      "전체 길이 40 cm를 2 : 3 : 5로 비례배분하면 AB = 40 × (2/10) = 8 cm, BC = 40 × (3/10) = 12 cm, CD = 40 × (5/10) = 20 cm이다.",
      "점 M은 선분 AB의 중점이므로 MB = 8 ÷ 2 = 4 cm이고, 점 N은 선분 CD의 중점이므로 CN = 20 ÷ 2 = 10 cm이다.",
      "따라서 MN = MB + BC + CN = 4 + 12 + 10 = 26 cm이다."
    ],
    figureSol: null
  },
  {
    id: "u1-t1-L3",
    unit: 1,
    topic: "점·선·면과 교점·교선",
    level: 3,
    q: "그림과 같이 평면 위에 6개의 점 A, B, C, D, E, F가 있다. 네 점 A, B, C, D는 한 직선 l 위에 있고, 두 점 E, F는 직선 l 밖에 있으며 직선 EF는 직선 l과 평행하다. 이 6개의 점 중 두 점을 이어 만들 수 있는 서로 다른 직선의 개수를 x, 서로 다른 반직선의 개수를 y라 할 때, y − x의 값은?",
    figure: "<svg viewBox='0 0 320 190'><line x1='22' y1='138' x2='298' y2='138' stroke='currentColor' stroke-width='2'/><text x='304' y='143' font-size='14' fill='currentColor'>l</text><circle cx='58' cy='138' r='4' fill='currentColor'/><circle cx='126' cy='138' r='4' fill='currentColor'/><circle cx='194' cy='138' r='4' fill='currentColor'/><circle cx='262' cy='138' r='4' fill='currentColor'/><text x='58' y='162' font-size='14' text-anchor='middle' fill='currentColor'>A</text><text x='126' y='162' font-size='14' text-anchor='middle' fill='currentColor'>B</text><text x='194' y='162' font-size='14' text-anchor='middle' fill='currentColor'>C</text><text x='262' y='162' font-size='14' text-anchor='middle' fill='currentColor'>D</text><circle cx='110' cy='54' r='4.5' fill='#1f6feb'/><circle cx='210' cy='54' r='4.5' fill='#1f6feb'/><text x='110' y='40' font-size='14' text-anchor='middle' fill='#1f6feb'>E</text><text x='210' y='40' font-size='14' text-anchor='middle' fill='#1f6feb'>F</text></svg>",
    choices: ["10", "12", "14", "16", "20"],
    answer: 2,
    steps: [
      "서로 다른 직선의 개수 x를 구한다. 전체 6개의 점에서 두 점을 고르는 경우는 (6 × 5) ÷ 2 = 15가지이지만, 직선 l 위의 네 점으로 만드는 (4 × 3) ÷ 2 = 6가지 쌍은 모두 같은 직선 l 하나가 된다. 따라서 x = 15 − 6 + 1 = 10이다.",
      "서로 다른 반직선의 개수 y를 시작점별로 나누어 구한다. 직선 l 밖의 점 E와 F는 다른 어느 두 점과도 한 직선 위에 있지 않으므로, E에서 시작하는 반직선 5개, F에서 시작하는 반직선 5개가 생긴다.",
      "직선 l 위의 끝점 A에서는 오른쪽 방향(AB = AC = AD) 1개와 E, F 방향 2개로 총 3개, D에서도 왼쪽 방향 1개와 E, F 방향 2개로 총 3개가 생긴다. 가운데 점 B와 C에서는 l 위 양쪽 방향 2개와 E, F 방향 2개로 각각 4개씩 생긴다.",
      "따라서 y = 5 + 5 + 3 + 3 + 4 + 4 = 24이므로 y − x = 24 − 10 = 14이다."
    ],
    figureSol: "<svg viewBox='0 0 320 200'><line x1='22' y1='140' x2='298' y2='140' stroke='#1f6feb' stroke-width='2.4'/><line x1='55' y1='52' x2='265' y2='52' stroke='#d73a49' stroke-width='1.4' stroke-dasharray='5,4'/><line x1='110' y1='52' x2='58' y2='140' stroke='#d73a49' stroke-width='1.2' stroke-dasharray='4,3'/><line x1='110' y1='52' x2='126' y2='140' stroke='#d73a49' stroke-width='1.2' stroke-dasharray='4,3'/><line x1='110' y1='52' x2='194' y2='140' stroke='#d73a49' stroke-width='1.2' stroke-dasharray='4,3'/><line x1='110' y1='52' x2='262' y2='140' stroke='#d73a49' stroke-width='1.2' stroke-dasharray='4,3'/><line x1='210' y1='52' x2='58' y2='140' stroke='#d73a49' stroke-width='1.2' stroke-dasharray='4,3'/><line x1='210' y1='52' x2='126' y2='140' stroke='#d73a49' stroke-width='1.2' stroke-dasharray='4,3'/><line x1='210' y1='52' x2='194' y2='140' stroke='#d73a49' stroke-width='1.2' stroke-dasharray='4,3'/><line x1='210' y1='52' x2='262' y2='140' stroke='#d73a49' stroke-width='1.2' stroke-dasharray='4,3'/><circle cx='58' cy='140' r='4' fill='currentColor'/><circle cx='126' cy='140' r='4' fill='currentColor'/><circle cx='194' cy='140' r='4' fill='currentColor'/><circle cx='262' cy='140' r='4' fill='currentColor'/><circle cx='110' cy='52' r='4.5' fill='#1f6feb'/><circle cx='210' cy='52' r='4.5' fill='#1f6feb'/><text x='110' y='34' font-size='14' text-anchor='middle' fill='#1f6feb'>E(5개)</text><text x='210' y='34' font-size='14' text-anchor='middle' fill='#1f6feb'>F(5개)</text><text x='58' y='162' font-size='14' text-anchor='middle' fill='currentColor'>A(3)</text><text x='126' y='162' font-size='14' text-anchor='middle' fill='currentColor'>B(4)</text><text x='194' y='162' font-size='14' text-anchor='middle' fill='currentColor'>C(4)</text><text x='262' y='162' font-size='14' text-anchor='middle' fill='currentColor'>D(3)</text><text x='160' y='188' font-size='14' text-anchor='middle' fill='#d73a49'>직선 10개, 반직선 24개</text></svg>"
  },
  {
    id: "u1-t2-L1",
    unit: 1,
    topic: "각과 맞꼭지각",
    level: 1,
    q: "그림과 같이 세 직선이 한 점 O에서 만날 때, ∠x의 크기는?",
    figure: "<svg viewBox='0 0 320 200'><line x1='30' y1='100' x2='290' y2='100' stroke='currentColor' stroke-width='2'/><line x1='66' y1='15' x2='254' y2='185' stroke='currentColor' stroke-width='2'/><line x1='203' y1='15' x2='117' y2='185' stroke='currentColor' stroke-width='2'/><circle cx='160' cy='100' r='3' fill='currentColor'/><path d='M124,100 A36,36 0 0,1 133,76' fill='none' stroke='currentColor' stroke-width='1.5'/><path d='M196,100 A36,36 0 0,0 176,68' fill='none' stroke='currentColor' stroke-width='1.5'/><path d='M145,130 A34,34 0 0,0 185,123' fill='#1f6feb' fill-opacity='0.15' stroke='#1f6feb' stroke-width='2'/><text x='100' y='88' font-size='14' fill='currentColor'>42°</text><text x='198' y='84' font-size='14' fill='currentColor'>63°</text><text x='164' y='152' font-size='15' text-anchor='middle' fill='#1f6feb'>x</text><text x='150' y='118' font-size='14' fill='currentColor'>O</text></svg>",
    choices: ["65°", "75°", "85°", "95°", "105°"],
    answer: 1,
    steps: [
      "맞꼭지각의 크기는 서로 같으므로 ∠x와 맞꼭지각인 위쪽 가운데 각의 크기도 ∠x이다.",
      "평각의 크기는 180°이므로 42° + ∠x + 63° = 180°에서 ∠x = 180° − 105° = 75°이다."
    ],
    figureSol: null
  },
  {
    id: "u1-t2-L2",
    unit: 1,
    topic: "각과 맞꼭지각",
    level: 2,
    q: "그림과 같이 점 O가 직선 AB 위에 있고, ∠AOC : ∠COD : ∠DOB = 2 : 3 : 4이다. 반직선 OM이 ∠AOC를 이등분하고 반직선 ON이 ∠DOB를 이등분할 때, ∠MON의 크기는?",
    figure: "<svg viewBox='0 0 320 200'><line x1='24' y1='164' x2='296' y2='164' stroke='currentColor' stroke-width='2'/><line x1='160' y1='164' x2='48' y2='123' stroke='#1f6feb' stroke-width='2'/><line x1='160' y1='164' x2='68' y2='87' stroke='currentColor' stroke-width='2'/><line x1='160' y1='164' x2='181' y2='46' stroke='currentColor' stroke-width='2'/><line x1='160' y1='164' x2='252' y2='87' stroke='#1f6feb' stroke-width='2'/><path d='M120,149 A42,42 0 0,1 192,137' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='2'/><circle cx='120' cy='157' r='2.5' fill='currentColor'/><circle cx='126' cy='144' r='2.5' fill='currentColor'/><line x1='194' y1='149' x2='202' y2='155' stroke='currentColor' stroke-width='1.5'/><line x1='181' y1='132' x2='188' y2='140' stroke='currentColor' stroke-width='1.5'/><circle cx='160' cy='164' r='3.5' fill='currentColor'/><text x='24' y='184' font-size='14' fill='currentColor'>A</text><text x='160' y='185' font-size='14' text-anchor='middle' fill='currentColor'>O</text><text x='288' y='184' font-size='14' fill='currentColor'>B</text><text x='36' y='118' font-size='14' fill='#1f6feb'>M</text><text x='56' y='80' font-size='14' fill='currentColor'>C</text><text x='183' y='38' font-size='14' fill='currentColor'>D</text><text x='258' y='82' font-size='14' fill='#1f6feb'>N</text></svg>",
    choices: ["90°", "100°", "110°", "120°", "140°"],
    answer: 3,
    steps: [
      "직선 AB가 이루는 평각은 180°이므로 2 : 3 : 4로 비례배분하면 ∠AOC = 180° × (2/9) = 40°, ∠COD = 180° × (3/9) = 60°, ∠DOB = 180° × (4/9) = 80°이다.",
      "반직선 OM, ON은 각각 ∠AOC와 ∠DOB의 이등분선이므로 ∠MOC = 40° ÷ 2 = 20°, ∠DON = 80° ÷ 2 = 40°이다.",
      "따라서 ∠MON = ∠MOC + ∠COD + ∠DON = 20° + 60° + 40° = 120°이다."
    ],
    figureSol: null
  },
  {
    id: "u1-t2-L3",
    unit: 1,
    topic: "각과 맞꼭지각",
    level: 3,
    q: "그림과 같이 5개의 직선이 네 점 A, B, C, D에서 만난다. 점 A에서는 직선 m을 포함한 4개의 직선이 만나고, 직선 l은 직선 m과 평행하며 점 B, C, D에서는 각각 2개의 직선이 만난다. 이 도형 전체에서 찾을 수 있는 평각이 아닌 맞꼭지각은 모두 몇 쌍인가?",
    figure: "<svg viewBox='0 0 320 200'><line x1='24' y1='56' x2='296' y2='56' stroke='currentColor' stroke-width='2'/><line x1='24' y1='144' x2='296' y2='144' stroke='currentColor' stroke-width='2'/><polyline points='254,51 262,56 254,61' fill='none' stroke='#1f6feb' stroke-width='1.8'/><polyline points='254,139 262,144 254,149' fill='none' stroke='#1f6feb' stroke-width='1.8'/><line x1='190' y1='16' x2='70' y2='178' stroke='currentColor' stroke-width='1.8'/><line x1='160' y1='14' x2='160' y2='182' stroke='currentColor' stroke-width='1.8'/><line x1='130' y1='16' x2='250' y2='178' stroke='currentColor' stroke-width='1.8'/><circle cx='160' cy='56' r='4' fill='#1f6feb'/><circle cx='95' cy='144' r='4' fill='currentColor'/><circle cx='160' cy='144' r='4' fill='currentColor'/><circle cx='225' cy='144' r='4' fill='currentColor'/><text x='300' y='61' font-size='14' fill='currentColor'>m</text><text x='300' y='149' font-size='14' fill='currentColor'>l</text><text x='174' y='48' font-size='14' fill='#1f6feb'>A</text><text x='80' y='164' font-size='14' fill='currentColor'>B</text><text x='172' y='164' font-size='14' fill='currentColor'>C</text><text x='240' y='164' font-size='14' fill='currentColor'>D</text></svg>",
    choices: ["10쌍", "12쌍", "14쌍", "16쌍", "18쌍"],
    answer: 4,
    steps: [
      "한 점에서 n개의 직선이 만날 때 생기는 평각이 아닌 맞꼭지각은 서로 다른 두 직선을 고르는 방법의 수에 2를 곱한 n(n − 1)쌍이다.",
      "점 A에서는 4개의 직선이 만나므로 맞꼭지각은 4 × 3 = 12쌍(작은 각 1개짜리 4쌍, 2개 합친 각 4쌍, 3개 합친 각 4쌍)이 생긴다.",
      "직선 l은 직선 m과 평행하므로 나머지 3개의 직선과만 점 B, C, D에서 만난다. 각 점에서는 2개의 직선이 만나므로 2 × 1 = 2쌍씩, 모두 2 × 3 = 6쌍이 생긴다.",
      "따라서 이 도형 전체에서 찾을 수 있는 평각이 아닌 맞꼭지각은 모두 12 + 6 = 18쌍이다."
    ],
    figureSol: "<svg viewBox='0 0 320 205'><line x1='24' y1='58' x2='296' y2='58' stroke='currentColor' stroke-width='1.8'/><line x1='24' y1='144' x2='296' y2='144' stroke='currentColor' stroke-width='1.8'/><line x1='190' y1='18' x2='70' y2='178' stroke='currentColor' stroke-width='1.6'/><line x1='160' y1='16' x2='160' y2='182' stroke='currentColor' stroke-width='1.6'/><line x1='130' y1='18' x2='250' y2='178' stroke='currentColor' stroke-width='1.6'/><circle cx='160' cy='58' r='18' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='2' stroke-dasharray='4,3'/><circle cx='95' cy='144' r='12' fill='#d73a49' fill-opacity='0.14' stroke='#d73a49' stroke-width='1.8'/><circle cx='160' cy='144' r='12' fill='#d73a49' fill-opacity='0.14' stroke='#d73a49' stroke-width='1.8'/><circle cx='225' cy='144' r='12' fill='#d73a49' fill-opacity='0.14' stroke='#d73a49' stroke-width='1.8'/><text x='244' y='44' font-size='14' text-anchor='middle' fill='#1f6feb'>A: 4×3 = 12쌍</text><text x='160' y='194' font-size='14' text-anchor='middle' fill='#d73a49'>B, C, D: 각 2쌍 × 3 = 6쌍</text></svg>"
  },
  {
    id: "u1-t3-L1",
    unit: 1,
    topic: "점·직선·평면의 위치 관계",
    level: 1,
    q: "그림과 같은 직육면체 ABCD−EFGH에서 모서리 AB와 꼬인 위치에 있는 모서리의 개수는?",
    figure: "<svg viewBox='0 0 320 205'><polygon points='75,65 205,65 245,35 115,35' fill='none' stroke='currentColor' stroke-width='2'/><line x1='75' y1='65' x2='205' y2='65' stroke='#1f6feb' stroke-width='3.5'/><line x1='75' y1='65' x2='75' y2='165' stroke='currentColor' stroke-width='2'/><line x1='205' y1='65' x2='205' y2='165' stroke='currentColor' stroke-width='2'/><line x1='245' y1='35' x2='245' y2='135' stroke='currentColor' stroke-width='2'/><line x1='115' y1='35' x2='115' y2='135' stroke='currentColor' stroke-width='1.5' stroke-dasharray='5,4'/><line x1='75' y1='165' x2='205' y2='165' stroke='currentColor' stroke-width='2'/><line x1='205' y1='165' x2='245' y2='135' stroke='currentColor' stroke-width='2'/><line x1='75' y1='165' x2='115' y2='135' stroke='currentColor' stroke-width='1.5' stroke-dasharray='5,4'/><line x1='115' y1='135' x2='245' y2='135' stroke='currentColor' stroke-width='1.5' stroke-dasharray='5,4'/><text x='60' y='68' font-size='14' fill='#1f6feb'>A</text><text x='212' y='74' font-size='14' fill='#1f6feb'>B</text><text x='253' y='38' font-size='14' fill='currentColor'>C</text><text x='102' y='30' font-size='14' fill='currentColor'>D</text><text x='60' y='175' font-size='14' fill='currentColor'>E</text><text x='210' y='178' font-size='14' fill='currentColor'>F</text><text x='253' y='140' font-size='14' fill='currentColor'>G</text><text x='98' y='132' font-size='14' fill='currentColor'>H</text></svg>",
    choices: ["2개", "3개", "4개", "5개", "6개"],
    answer: 2,
    steps: [
      "공간에서 두 직선이 만나지도 않고 평행하지도 않을 때 꼬인 위치에 있다고 한다. 직육면체의 모서리는 모두 12개이다.",
      "모서리 AB와 만나는 모서리는 AD, BC, AE, BF(4개), 평행한 모서리는 CD, EF, GH(3개)이므로 꼬인 위치에 있는 모서리는 CG, DH, EH, FG의 4개이다."
    ],
    figureSol: null
  },
  {
    id: "u1-t3-L2",
    unit: 1,
    topic: "점·직선·평면의 위치 관계",
    level: 2,
    q: "그림과 같은 정오각기둥 ABCDE−FGHIJ에서 모서리 AB와 꼬인 위치에 있는 모서리의 개수를 a, 면 ABCDE와 수직인 모서리의 개수를 b라 할 때, a − b의 값은?",
    figure: "<svg viewBox='0 0 320 215'><polygon points='110,66 196,66 232,42 153,24 74,42' fill='#1f6feb' fill-opacity='0.08' stroke='currentColor' stroke-width='2'/><line x1='110' y1='66' x2='196' y2='66' stroke='#1f6feb' stroke-width='3.5'/><line x1='110' y1='66' x2='110' y2='176' stroke='currentColor' stroke-width='2'/><line x1='196' y1='66' x2='196' y2='176' stroke='currentColor' stroke-width='2'/><line x1='232' y1='42' x2='232' y2='152' stroke='currentColor' stroke-width='2'/><line x1='74' y1='42' x2='74' y2='152' stroke='currentColor' stroke-width='2'/><line x1='153' y1='24' x2='153' y2='134' stroke='currentColor' stroke-width='1.5' stroke-dasharray='5,4'/><line x1='74' y1='152' x2='110' y2='176' stroke='currentColor' stroke-width='2'/><line x1='110' y1='176' x2='196' y2='176' stroke='currentColor' stroke-width='2'/><line x1='196' y1='176' x2='232' y2='152' stroke='currentColor' stroke-width='2'/><line x1='74' y1='152' x2='153' y2='134' stroke='currentColor' stroke-width='1.5' stroke-dasharray='5,4'/><line x1='232' y1='152' x2='153' y2='134' stroke='currentColor' stroke-width='1.5' stroke-dasharray='5,4'/><text x='98' y='80' font-size='14' fill='#1f6feb'>A</text><text x='201' y='80' font-size='14' fill='#1f6feb'>B</text><text x='240' y='46' font-size='14' fill='currentColor'>C</text><text x='153' y='17' font-size='14' text-anchor='middle' fill='currentColor'>D</text><text x='58' y='46' font-size='14' fill='currentColor'>E</text><text x='104' y='196' font-size='14' fill='currentColor'>F</text><text x='198' y='196' font-size='14' fill='currentColor'>G</text><text x='240' y='158' font-size='14' fill='currentColor'>H</text><text x='158' y='128' font-size='14' fill='currentColor'>I</text><text x='58' y='158' font-size='14' fill='currentColor'>J</text></svg>",
    choices: ["1", "2", "3", "4", "5"],
    answer: 1,
    steps: [
      "같은 평면 위에 있으면서 평행하지 않은 두 모서리는 연장하면 만나므로 꼬인 위치가 아니다. 정오각형에는 서로 평행한 변이 없으므로 윗면 ABCDE의 모서리 BC, CD, DE, EA(4개)는 모두 모서리 AB와 만난다.",
      "전체 15개의 모서리 중 자기 자신 AB(1개), 만나는 모서리 BC, CD, DE, EA, AF, BG(6개), 평행한 모서리 FG(1개)를 제외하면 꼬인 위치에 있는 모서리는 CH, DI, EJ, GH, HI, IJ, JF로 a = 7이다.",
      "면 ABCDE와 수직인 모서리는 옆면의 5개 모서리 AF, BG, CH, DI, EJ이므로 b = 5이다. 따라서 a − b = 7 − 5 = 2이다."
    ],
    figureSol: null
  },
  {
    id: "u1-t3-L3",
    unit: 1,
    topic: "점·직선·평면의 위치 관계",
    level: 3,
    q: "그림과 같은 전개도를 접어 정육면체를 만들 때, 모서리 CD와 꼬인 위치에 있는 모서리만으로 짝지어진 것은?",
    figure: "<svg viewBox='0 0 320 215'><rect x='104' y='28' width='52' height='52' fill='none' stroke='currentColor' stroke-width='1.8'/><rect x='52' y='80' width='52' height='52' fill='none' stroke='currentColor' stroke-width='1.8'/><rect x='104' y='80' width='52' height='52' fill='#1f6feb' fill-opacity='0.08' stroke='currentColor' stroke-width='1.8'/><rect x='156' y='80' width='52' height='52' fill='none' stroke='currentColor' stroke-width='1.8'/><rect x='208' y='80' width='52' height='52' fill='none' stroke='currentColor' stroke-width='1.8'/><rect x='156' y='132' width='52' height='52' fill='none' stroke='currentColor' stroke-width='1.8'/><line x1='104' y1='28' x2='156' y2='28' stroke='#1f6feb' stroke-width='3.5'/><text x='40' y='82' font-size='14' fill='currentColor'>A</text><text x='92' y='74' font-size='14' fill='currentColor'>B</text><text x='94' y='22' font-size='14' fill='#1f6feb'>C</text><text x='156' y='22' font-size='14' fill='#1f6feb'>D</text><text x='161' y='74' font-size='14' fill='currentColor'>E</text><text x='208' y='74' font-size='14' fill='currentColor'>F</text><text x='264' y='82' font-size='14' fill='currentColor'>G</text><text x='264' y='140' font-size='14' fill='currentColor'>H</text><text x='214' y='148' font-size='14' fill='currentColor'>I</text><text x='212' y='198' font-size='14' fill='currentColor'>J</text><text x='144' y='198' font-size='14' fill='currentColor'>K</text><text x='144' y='148' font-size='14' fill='currentColor'>L</text><text x='96' y='148' font-size='14' fill='currentColor'>M</text><text x='38' y='142' font-size='14' fill='currentColor'>N</text></svg>",
    choices: [
      "모서리 BM, 모서리 JK",
      "모서리 AN, 모서리 EL",
      "모서리 HI, 모서리 BM",
      "모서리 KL, 모서리 LI",
      "모서리 GH, 모서리 JK"
    ],
    answer: 0,
    steps: [
      "정사각형 BELM을 앞면으로 고정하고 전개도를 접으면, 겹치는 꼭짓점은 A = C = G, D = F, K = M, H = J = N이 된다.",
      "따라서 모서리 CD는 정육면체의 윗면과 뒷면이 만나는 모서리(모서리 FG와 일치)가 된다.",
      "각 보기의 모서리를 정육면체에서 확인하면, 모서리 AN과 GH는 점 C(= A = G)에서 모서리 CD와 만나고, 모서리 HI와 KL은 모서리 CD와 평행하다.",
      "반면 모서리 BM(앞면의 왼쪽 세로 모서리)과 모서리 JK(= MN, 아랫면의 왼쪽 모서리)는 모두 모서리 CD와 만나지도 않고 평행하지도 않은 꼬인 위치에 있다. 따라서 정답은 모서리 BM, 모서리 JK이다."
    ],
    figureSol: "<svg viewBox='0 0 320 215'><polygon points='82,74 192,74 238,38 128,38' fill='none' stroke='currentColor' stroke-width='1.8'/><line x1='128' y1='38' x2='238' y2='38' stroke='#1f6feb' stroke-width='3.5'/><line x1='82' y1='74' x2='82' y2='168' stroke='#d73a49' stroke-width='3'/><line x1='192' y1='74' x2='192' y2='168' stroke='currentColor' stroke-width='1.8'/><line x1='238' y1='38' x2='238' y2='132' stroke='currentColor' stroke-width='1.8'/><line x1='128' y1='38' x2='128' y2='132' stroke='currentColor' stroke-width='1.4' stroke-dasharray='5,4'/><line x1='82' y1='168' x2='192' y2='168' stroke='currentColor' stroke-width='1.8'/><line x1='192' y1='168' x2='238' y2='132' stroke='currentColor' stroke-width='1.8'/><line x1='82' y1='168' x2='128' y2='132' stroke='#d73a49' stroke-width='3' stroke-dasharray='6,3'/><line x1='128' y1='132' x2='238' y2='132' stroke='currentColor' stroke-width='1.4' stroke-dasharray='5,4'/><text x='64' y='78' font-size='14' fill='#d73a49'>B</text><text x='198' y='82' font-size='14' fill='currentColor'>E</text><text x='244' y='40' font-size='14' fill='#1f6feb'>D(F)</text><text x='108' y='26' font-size='14' fill='#1f6feb'>C(A,G)</text><text x='50' y='184' font-size='14' fill='#d73a49'>M(K)</text><text x='198' y='184' font-size='14' fill='currentColor'>L</text><text x='246' y='138' font-size='14' fill='currentColor'>I</text><text x='128' y='124' font-size='14' fill='#d73a49'>N(H,J)</text><text x='160' y='206' font-size='14' text-anchor='middle' fill='#d73a49'>꼬인 위치: BM, JK(=MN)</text></svg>"
  },
  {
    id: "u1-t4-L1",
    unit: 1,
    topic: "평행선의 성질",
    level: 1,
    q: "그림에서 두 직선 l, m이 평행할 때, x의 값은?",
    figure: "<svg viewBox='0 0 320 200'><line x1='24' y1='56' x2='286' y2='56' stroke='currentColor' stroke-width='2'/><line x1='24' y1='144' x2='286' y2='144' stroke='currentColor' stroke-width='2'/><polyline points='248,51 256,56 248,61' fill='none' stroke='#1f6feb' stroke-width='1.8'/><polyline points='248,139 256,144 248,149' fill='none' stroke='#1f6feb' stroke-width='1.8'/><line x1='192' y1='16' x2='128' y2='188' stroke='currentColor' stroke-width='2'/><path d='M147,56 A30,30 0 0,0 166,84' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='1.8'/><path d='M174,144 A30,30 0 0,0 155,116' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='1.8'/><text x='294' y='61' font-size='14' fill='currentColor'>l</text><text x='294' y='149' font-size='14' fill='currentColor'>m</text><text x='74' y='82' font-size='14' fill='#1f6feb'>3x + 10°</text><text x='176' y='132' font-size='14' fill='#1f6feb'>x + 50°</text></svg>",
    choices: ["20", "25", "30", "35", "40"],
    answer: 0,
    steps: [
      "두 직선 l, m이 평행하므로 엇각의 크기는 서로 같다. 따라서 3x + 10 = x + 50이다.",
      "2x = 40이므로 x = 20이다."
    ],
    figureSol: null
  },
  {
    id: "u1-t4-L2",
    unit: 1,
    topic: "평행선의 성질",
    level: 2,
    q: "그림에서 l ∥ m일 때, ∠x의 크기는?",
    figure: "<svg viewBox='0 0 320 220'><line x1='24' y1='36' x2='286' y2='36' stroke='currentColor' stroke-width='2'/><line x1='24' y1='188' x2='286' y2='188' stroke='currentColor' stroke-width='2'/><polyline points='254,31 262,36 254,41' fill='none' stroke='#1f6feb' stroke-width='1.8'/><polyline points='254,183 262,188 254,193' fill='none' stroke='#1f6feb' stroke-width='1.8'/><polyline points='95,36 183,91 122,146 201,188' fill='none' stroke='currentColor' stroke-width='2.2'/><path d='M127,36 A32,32 0 0,1 122,53' fill='none' stroke='currentColor' stroke-width='1.5'/><path d='M157,75 A30,30 0 0,0 160,111' fill='none' stroke='currentColor' stroke-width='1.5'/><path d='M145,125 A30,30 0 0,1 149,160' fill='#1f6feb' fill-opacity='0.15' stroke='#1f6feb' stroke-width='2'/><path d='M169,188 A32,32 0 0,1 173,173' fill='none' stroke='currentColor' stroke-width='1.5'/><text x='294' y='41' font-size='14' fill='currentColor'>l</text><text x='294' y='193' font-size='14' fill='currentColor'>m</text><text x='134' y='56' font-size='14' fill='currentColor'>32°</text><text x='124' y='98' font-size='14' fill='currentColor'>74°</text><text x='158' y='150' font-size='15' fill='#1f6feb'>x</text><text x='136' y='182' font-size='14' fill='currentColor'>28°</text></svg>",
    choices: ["64°", "70°", "74°", "78°", "84°"],
    answer: 1,
    steps: [
      "두 꺾인 점을 지나고 직선 l, m에 평행한 두 보조선 p, q를 긋는다.",
      "위쪽 꺾인 점에서 보조선 p의 위쪽 각은 32°의 엇각이므로 32°이고, 아래쪽 각은 74° − 32° = 42°이다.",
      "아래쪽 꺾인 점에서 보조선 q의 위쪽 각은 42°의 엇각이므로 42°이고, 아래쪽 각은 28°의 엇각이므로 28°이다. 따라서 ∠x = 42° + 28° = 70°이다."
    ],
    figureSol: "<svg viewBox='0 0 320 220'><line x1='24' y1='36' x2='286' y2='36' stroke='currentColor' stroke-width='2'/><line x1='24' y1='188' x2='286' y2='188' stroke='currentColor' stroke-width='2'/><line x1='34' y1='91' x2='276' y2='91' stroke='#d73a49' stroke-width='1.6' stroke-dasharray='6,4'/><line x1='34' y1='146' x2='276' y2='146' stroke='#d73a49' stroke-width='1.6' stroke-dasharray='6,4'/><polyline points='95,36 183,91 122,146 201,188' fill='none' stroke='currentColor' stroke-width='2.2'/><text x='284' y='96' font-size='14' fill='#d73a49'>p</text><text x='284' y='151' font-size='14' fill='#d73a49'>q</text><text x='132' y='56' font-size='14' fill='currentColor'>32°</text><text x='116' y='85' font-size='14' fill='#d73a49'>32°</text><text x='116' y='109' font-size='14' fill='#d73a49'>42°</text><text x='164' y='140' font-size='14' fill='#1f6feb'>42°</text><text x='164' y='164' font-size='14' fill='#1f6feb'>28°</text><text x='132' y='182' font-size='14' fill='currentColor'>28°</text></svg>"
  },
  {
    id: "u1-t4-L3",
    unit: 1,
    topic: "평행선의 성질",
    level: 3,
    q: "그림과 같이 폭이 일정한 직사각형 모양의 종이테이프 ABCD에서 먼저 선분 EF를 접는 선으로 하여 선분 FC가 선분 FG에 겹치도록 접고, 다시 선분 FG를 접는 선으로 하여 선분 FE가 선분 FE'에 겹치도록 접었다. ∠BFE' = 27°일 때, ∠DEF의 크기는?",
    figure: "<svg viewBox='0 0 320 195'><line x1='24' y1='46' x2='296' y2='46' stroke='currentColor' stroke-width='2'/><line x1='24' y1='146' x2='296' y2='146' stroke='currentColor' stroke-width='2'/><line x1='256' y1='46' x2='175' y2='146' stroke='currentColor' stroke-width='1.8' stroke-dasharray='5,4'/><line x1='154' y1='46' x2='175' y2='146' stroke='currentColor' stroke-width='1.8' stroke-dasharray='5,4'/><line x1='175' y1='146' x2='60' y2='88' stroke='#1f6feb' stroke-width='2.2'/><path d='M139,146 A36,36 0 0,1 143,130' fill='#1f6feb' fill-opacity='0.15' stroke='#1f6feb' stroke-width='1.8'/><path d='M282,46 A26,26 0 0,1 240,66' fill='#1f6feb' fill-opacity='0.15' stroke='#1f6feb' stroke-width='1.8'/><text x='16' y='40' font-size='14' fill='currentColor'>A</text><text x='292' y='40' font-size='14' fill='currentColor'>D</text><text x='16' y='168' font-size='14' fill='currentColor'>B</text><text x='292' y='168' font-size='14' fill='currentColor'>C</text><text x='254' y='38' font-size='14' text-anchor='middle' fill='currentColor'>E</text><text x='175' y='168' font-size='14' text-anchor='middle' fill='currentColor'>F</text><text x='152' y='38' font-size='14' text-anchor='middle' fill='currentColor'>G</text><text x='44' y='88' font-size='14' fill='#1f6feb'>E'</text><text x='100' y='140' font-size='14' fill='#1f6feb'>27°</text><text x='262' y='82' font-size='15' fill='#1f6feb'>x</text></svg>",
    choices: ["102°", "114°", "120°", "126°", "129°"],
    answer: 4,
    steps: [
      "∠EFC = a라 하자. 선분 EF를 접는 선으로 하여 선분 FC가 선분 FG에 겹치도록 접었으므로 접은 각의 크기가 같아 ∠EFG = ∠EFC = a이다.",
      "다시 선분 FG를 접는 선으로 하여 선분 FE가 선분 FE'에 겹치도록 접었으므로 ∠GFE' = ∠EFG = a이다.",
      "직선 BC가 이루는 평각은 180°이므로 27° + a + a + a = 180°에서 3a = 153°, a = 51°이다.",
      "AD ∥ BC이므로 엇각의 성질에 의해 ∠AEF = ∠EFC = 51°이다. 따라서 ∠DEF = 180° − 51° = 129°이다."
    ],
    figureSol: "<svg viewBox='0 0 320 195'><line x1='24' y1='46' x2='296' y2='46' stroke='currentColor' stroke-width='2'/><line x1='24' y1='146' x2='296' y2='146' stroke='currentColor' stroke-width='2'/><line x1='256' y1='46' x2='175' y2='146' stroke='#d73a49' stroke-width='1.8' stroke-dasharray='5,4'/><line x1='154' y1='46' x2='175' y2='146' stroke='#d73a49' stroke-width='1.8' stroke-dasharray='5,4'/><line x1='175' y1='146' x2='60' y2='88' stroke='#1f6feb' stroke-width='2'/><path d='M207,146 A32,32 0 0,0 195,121' fill='none' stroke='#d73a49' stroke-width='1.8'/><path d='M195,121 A32,32 0 0,0 168,115' fill='none' stroke='#d73a49' stroke-width='1.8'/><path d='M168,115 A32,32 0 0,0 146,131' fill='none' stroke='#d73a49' stroke-width='1.8'/><path d='M226,46 A30,30 0 0,0 237,69' fill='#1f6feb' fill-opacity='0.15' stroke='#1f6feb' stroke-width='2'/><text x='214' y='138' font-size='14' fill='#d73a49'>a</text><text x='184' y='112' font-size='14' fill='#d73a49'>a</text><text x='145' y='116' font-size='14' fill='#d73a49'>a</text><text x='100' y='140' font-size='14' fill='currentColor'>27°</text><text x='210' y='66' font-size='14' fill='#1f6feb'>a</text><text x='262' y='80' font-size='14' fill='#1f6feb'>180°−a</text><text x='160' y='182' font-size='14' text-anchor='middle' fill='#d73a49'>3a + 27° = 180° → a = 51°</text></svg>"
  }
);

// ==================== 2단원: 작도와 합동 ====================
BANK.problems.push(
  {
    id: "u2-t1-L1",
    unit: 2,
    topic: "기본 도형의 작도",
    level: 1,
    q: "그림은 직선 l 밖의 한 점 P를 지나고 직선 l에 평행한 직선 m을 동위각을 이용하여 작도하는 과정이다. 작도 순서를 바르게 나열한 것은?",
    figure: "<svg viewBox='0 0 320 205'><line x1='30' y1='156' x2='288' y2='156' stroke='currentColor' stroke-width='2'/><line x1='74' y1='74' x2='288' y2='74' stroke='#1f6feb' stroke-width='2'/><line x1='86' y1='194' x2='208' y2='8' stroke='currentColor' stroke-width='1.8'/><path d='M154,156 A44,44 0 0,0 133.6,118.8' fill='none' stroke='#d73a49' stroke-width='1.6' stroke-dasharray='4,3'/><path d='M206,74 A44,44 0 0,0 185.6,36.8' fill='none' stroke='#d73a49' stroke-width='1.6' stroke-dasharray='4,3'/><path d='M196,80 A42.4,42.4 0 0,0 218,56' fill='none' stroke='#1f6feb' stroke-width='1.6' stroke-dasharray='4,3'/><circle cx='110' cy='156' r='3' fill='currentColor'/><circle cx='162' cy='74' r='3.5' fill='#1f6feb'/><circle cx='154' cy='156' r='3' fill='currentColor'/><circle cx='133.6' cy='118.8' r='3' fill='currentColor'/><circle cx='185.6' cy='36.8' r='3' fill='currentColor'/><circle cx='206' cy='74' r='3' fill='#1f6feb'/><text x='294' y='161' font-size='14' fill='currentColor'>l</text><text x='294' y='79' font-size='14' fill='#1f6feb'>m</text><text x='96' y='175' font-size='14' fill='currentColor'>Q</text><text x='145' y='68' font-size='14' fill='#1f6feb'>P</text><text x='156' y='175' font-size='14' fill='currentColor'>A</text><text x='117' y='118' font-size='14' fill='currentColor'>B</text><text x='170' y='34' font-size='14' fill='currentColor'>C</text><text x='212' y='92' font-size='14' fill='#1f6feb'>D</text><text x='72' y='192' font-size='14' fill='currentColor'>㉢</text><text x='154' y='132' font-size='14' fill='#d73a49'>㉠</text><text x='204' y='44' font-size='14' fill='#d73a49'>㉣</text><text x='224' y='62' font-size='14' fill='#1f6feb'>㉡</text><text x='262' y='64' font-size='14' fill='#1f6feb'>㉤</text></svg>",
    choices: [
      "㉠ → ㉢ → ㉣ → ㉡ → ㉤",
      "㉢ → ㉠ → ㉡ → ㉣ → ㉤",
      "㉢ → ㉠ → ㉣ → ㉡ → ㉤",
      "㉢ → ㉣ → ㉠ → ㉡ → ㉤",
      "㉣ → ㉢ → ㉠ → ㉡ → ㉤"
    ],
    answer: 2,
    steps: [
      "먼저 점 P를 지나 직선 l과 만나는 직선(㉢)을 긋고, 교점 Q를 중심으로 원(㉠)을 그려 교점 A, B를 잡는다.",
      "같은 반지름으로 점 P를 중심으로 하는 원(㉣)을 그려 교점 C를 잡고, 점 C를 중심으로 반지름 AB인 원(㉡)을 그려 교점 D를 찾은 뒤 직선 PD(㉤)를 긋는다. 따라서 바른 순서는 ㉢ → ㉠ → ㉣ → ㉡ → ㉤이다."
    ],
    figureSol: null
  },
  {
    id: "u2-t1-L2",
    unit: 2,
    topic: "기본 도형의 작도",
    level: 2,
    q: "그림은 ∠XOY와 크기가 같은 각 ∠CPD를 작도한 것이다. 다음 중 항상 옳다고 할 수 <b>없는</b> 것은?",
    figure: "<svg viewBox='0 0 320 190'><line x1='26' y1='148' x2='146' y2='148' stroke='currentColor' stroke-width='2'/><line x1='26' y1='148' x2='118' y2='65' stroke='currentColor' stroke-width='2'/><path d='M94,148 A68,68 0 0,0 76.5,102.5' fill='none' stroke='#d73a49' stroke-width='1.7' stroke-dasharray='4,3'/><line x1='176' y1='148' x2='296' y2='148' stroke='currentColor' stroke-width='2'/><line x1='176' y1='148' x2='268' y2='65' stroke='#1f6feb' stroke-width='2'/><path d='M244,148 A68,68 0 0,0 226.5,102.5' fill='none' stroke='#d73a49' stroke-width='1.7' stroke-dasharray='4,3'/><path d='M214,111 A48.7,48.7 0 0,1 238,98' fill='none' stroke='#1f6feb' stroke-width='1.7' stroke-dasharray='4,3'/><circle cx='94' cy='148' r='3' fill='currentColor'/><circle cx='76.5' cy='102.5' r='3' fill='currentColor'/><circle cx='244' cy='148' r='3' fill='currentColor'/><circle cx='226.5' cy='102.5' r='3' fill='#1f6feb'/><text x='14' y='158' font-size='14' fill='currentColor'>O</text><text x='146' y='168' font-size='14' fill='currentColor'>X</text><text x='120' y='60' font-size='14' fill='currentColor'>Y</text><text x='90' y='168' font-size='14' fill='currentColor'>A</text><text x='62' y='98' font-size='14' fill='currentColor'>B</text><text x='164' y='158' font-size='14' fill='currentColor'>P</text><text x='296' y='168' font-size='14' fill='currentColor'>Q</text><text x='240' y='168' font-size='14' fill='currentColor'>C</text><text x='214' y='92' font-size='14' fill='#1f6feb'>D</text></svg>",
    choices: [
      "선분 OA = 선분 PC",
      "선분 OB = 선분 PD",
      "선분 AB = 선분 CD",
      "선분 OA = 선분 AB",
      "△OAB ≡ △PCD"
    ],
    answer: 3,
    steps: [
      "점 O와 점 P를 중심으로 같은 반지름의 원을 그렸으므로 OA = OB = PC = PD이다.",
      "점 C를 중심으로 반지름의 길이가 AB인 원을 그려 교점 D를 잡았으므로 AB = CD이고, 세 쌍의 대응변의 길이가 같으므로 △OAB ≡ △PCD(SSS 합동)이다.",
      "그러나 OA는 임의로 정한 원의 반지름이고 AB는 ∠XOY의 크기에 따라 달라지는 길이이므로, ∠XOY = 60°가 아닌 한 OA = AB라고 할 수 없다. 따라서 항상 옳지 않은 것은 선분 OA = 선분 AB이다."
    ],
    figureSol: null
  },
  {
    id: "u2-t1-L3",
    unit: 2,
    topic: "기본 도형의 작도",
    level: 3,
    q: "그림은 직선 l 밖의 점 P에서 직선 l에 내린 수선 PH를 작도하는 과정이다. 점 P를 중심으로 원을 그려 직선 l과의 교점을 A, B라 하고, 두 점 A, B를 중심으로 반지름의 길이가 같은 원을 그려 교점을 Q라 한 뒤 직선 PQ와 직선 l의 교점을 H라 하였다. ∠PAH = 58°, ∠QBH = 47°일 때, ∠AQB − ∠APB의 크기는?",
    figure: "<svg viewBox='0 0 320 205'><line x1='26' y1='110' x2='294' y2='110' stroke='currentColor' stroke-width='2'/><line x1='160' y1='16' x2='160' y2='188' stroke='currentColor' stroke-width='1.6' stroke-dasharray='5,4'/><line x1='160' y1='30' x2='110' y2='110' stroke='currentColor' stroke-width='1.8'/><line x1='160' y1='164' x2='210' y2='110' stroke='currentColor' stroke-width='1.8'/><path d='M98,101 A94.3,94.3 0 0,0 124,117' fill='none' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='4,3'/><path d='M196,117 A94.3,94.3 0 0,0 222,101' fill='none' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='4,3'/><path d='M145,176 A73.6,73.6 0 0,0 172,152' fill='none' stroke='#d73a49' stroke-width='1.5' stroke-dasharray='4,3'/><path d='M148,152 A73.6,73.6 0 0,0 175,176' fill='none' stroke='#d73a49' stroke-width='1.5' stroke-dasharray='4,3'/><circle cx='160' cy='30' r='3.5' fill='#1f6feb'/><circle cx='160' cy='164' r='3.5' fill='#d73a49'/><circle cx='110' cy='110' r='3' fill='currentColor'/><circle cx='210' cy='110' r='3' fill='currentColor'/><circle cx='160' cy='110' r='3' fill='currentColor'/><text x='298' y='115' font-size='14' fill='currentColor'>l</text><text x='170' y='34' font-size='14' fill='#1f6feb'>P</text><text x='170' y='178' font-size='14' fill='#d73a49'>Q</text><text x='92' y='130' font-size='14' fill='currentColor'>A</text><text x='214' y='130' font-size='14' fill='currentColor'>B</text><text x='146' y='126' font-size='14' fill='currentColor'>H</text><text x='122' y='103' font-size='14' fill='#1f6feb'>58°</text><text x='174' y='128' font-size='14' fill='#d73a49'>47°</text></svg>",
    choices: ["11°", "22°", "32°", "43°", "64°"],
    answer: 1,
    steps: [
      "점 P를 중심으로 같은 반지름의 원을 그렸으므로 PA = PB이고, 두 점 A, B를 중심으로 같은 반지름의 원을 그렸으므로 QA = QB이다. 선분 PQ는 공통이므로 △PAQ ≡ △PBQ(SSS 합동)이다.",
      "대응각이 같으므로 ∠APH = ∠BPH이고, PA = PB, PH는 공통이므로 △PAH ≡ △PBH(SAS 합동)이다. 따라서 ∠PHA = ∠PHB = 90°이고 AH = BH이다.",
      "직각삼각형 PAH에서 ∠APH = 90° − 58° = 32°이므로 ∠APB = 32° × 2 = 64°이다.",
      "마찬가지로 △QAH ≡ △QBH(SSS 합동)이고 직각삼각형 QBH에서 ∠BQH = 90° − 47° = 43°이므로 ∠AQB = 43° × 2 = 86°이다. 따라서 ∠AQB − ∠APB = 86° − 64° = 22°이다."
    ],
    figureSol: "<svg viewBox='0 0 320 205'><line x1='26' y1='110' x2='294' y2='110' stroke='currentColor' stroke-width='2'/><line x1='160' y1='30' x2='160' y2='164' stroke='currentColor' stroke-width='1.8'/><polygon points='160,30 110,110 160,164 210,110' fill='#1f6feb' fill-opacity='0.08' stroke='#d73a49' stroke-width='2' stroke-dasharray='5,3'/><polyline points='160,98 172,98 172,110' fill='none' stroke='#1f6feb' stroke-width='1.8'/><text x='160' y='22' font-size='14' text-anchor='middle' fill='#1f6feb'>P (32°+32°=64°)</text><text x='160' y='190' font-size='14' text-anchor='middle' fill='#d73a49'>Q (43°+43°=86°)</text><text x='92' y='115' font-size='14' fill='currentColor'>A</text><text x='218' y='115' font-size='14' fill='currentColor'>B</text><text x='122' y='103' font-size='14' fill='currentColor'>58°</text><text x='176' y='132' font-size='14' fill='currentColor'>47°</text></svg>"
  },
  {
    id: "u2-t2-L1",
    unit: 2,
    topic: "삼각형의 결정 조건",
    level: 1,
    q: "그림과 같이 세 변의 길이가 각각 5 cm, 9 cm, x cm인 삼각형이 만들어질 때, x의 값이 될 수 <b>없는</b> 것은?",
    figure: "<svg viewBox='0 0 320 185'><polygon points='62,152 260,152 128,44' fill='#1f6feb' fill-opacity='0.08' stroke='currentColor' stroke-width='2.2'/><text x='74' y='92' font-size='14' fill='currentColor'>5 cm</text><text x='160' y='174' font-size='14' text-anchor='middle' fill='currentColor'>9 cm</text><text x='204' y='92' font-size='15' fill='#1f6feb'>x cm</text></svg>",
    choices: ["4", "6", "9", "11", "13"],
    answer: 0,
    steps: [
      "삼각형이 되려면 가장 긴 변의 길이가 나머지 두 변의 길이의 합보다 작아야 하므로 9 − 5 < x < 9 + 5, 즉 4 < x < 14이어야 한다.",
      "보기 중 이 범위에 속하지 않는 값은 4이다(4 + 5 = 9이므로 삼각형을 만들 수 없다)."
    ],
    figureSol: null
  },
  {
    id: "u2-t2-L2",
    unit: 2,
    topic: "삼각형의 결정 조건",
    level: 2,
    q: "그림의 △ABC에서 선분 BC = 8 cm, ∠B = 50°일 때, 다음 조건 중 하나를 추가하여 △ABC가 하나로 결정되는 것을 <b>모두</b> 고른 것은?<br><br>ㄱ. 선분 AB = 6 cm &nbsp;&nbsp; ㄴ. 선분 AC = 7 cm<br>ㄷ. ∠C = 70° &nbsp;&nbsp; ㄹ. ∠A = 60° &nbsp;&nbsp; ㅁ. ∠C = 135°",
    figure: "<svg viewBox='0 0 320 190'><polygon points='64,154 256,154 146,42' fill='none' stroke='currentColor' stroke-width='2'/><line x1='64' y1='154' x2='256' y2='154' stroke='#1f6feb' stroke-width='3'/><path d='M100,154 A36,36 0 0,0 89,128' fill='#1f6feb' fill-opacity='0.18' stroke='#1f6feb' stroke-width='2'/><text x='146' y='32' font-size='14' text-anchor='middle' fill='currentColor'>A</text><text x='48' y='162' font-size='14' fill='#1f6feb'>B</text><text x='262' y='162' font-size='14' fill='currentColor'>C</text><text x='160' y='176' font-size='14' text-anchor='middle' fill='#1f6feb'>8 cm</text><text x='104' y='142' font-size='14' fill='#1f6feb'>50°</text></svg>",
    choices: [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㅁ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ, ㅁ"
    ],
    answer: 3,
    steps: [
      "ㄱ은 두 변 AB, BC와 그 끼인각 ∠B가 주어지므로 하나로 결정된다. ㄷ은 한 변 BC와 양 끝각 ∠B = 50°, ∠C = 70°(합 120° < 180°)가 주어지므로 하나로 결정된다.",
      "ㄹ은 ∠A = 60°, ∠B = 50°에서 나머지 한 각 ∠C = 180° − (60° + 50°) = 70°가 정해지므로 한 변과 그 양 끝각이 주어지는 경우와 같아 하나로 결정된다.",
      "반면 ㄴ은 두 변과 끼인각이 아닌 각이 주어져 삼각형이 2개 그려지고, ㅁ은 ∠B + ∠C = 185° > 180°이므로 삼각형이 만들어지지 않는다. 따라서 정답은 ㄱ, ㄷ, ㄹ이다."
    ],
    figureSol: null
  },
  {
    id: "u2-t2-L3",
    unit: 2,
    topic: "삼각형의 결정 조건",
    level: 3,
    q: "그림과 같이 세 변의 길이 a, b, c(a ≤ b ≤ c)가 모두 자연수이고 둘레의 길이가 18 cm인 삼각형을 만들 때, 서로 다른 삼각형은 모두 몇 개 만들 수 있는가? (단, 합동인 삼각형은 같은 것으로 본다.)",
    figure: "<svg viewBox='0 0 320 185'><polygon points='58,142 262,142 132,36' fill='#1f6feb' fill-opacity='0.08' stroke='currentColor' stroke-width='2.2'/><text x='78' y='82' font-size='15' fill='currentColor'>a</text><text x='208' y='82' font-size='15' fill='currentColor'>b</text><text x='160' y='162' font-size='15' text-anchor='middle' fill='#1f6feb'>c</text><text x='160' y='182' font-size='14' text-anchor='middle' fill='currentColor'>a ≤ b ≤ c,  a + b + c = 18 cm</text></svg>",
    choices: ["6개", "7개", "8개", "9개", "11개"],
    answer: 1,
    steps: [
      "가장 긴 변의 길이를 c라 하면 삼각형의 결정 조건에 의해 a + b > c이고, a + b = 18 − c이므로 18 − c > c에서 c < 9이다. 또한 3c ≥ a + b + c = 18이므로 c ≥ 6이다. 따라서 자연수 c는 6, 7, 8만 가능하다.",
      "c = 8일 때 a + b = 10(a ≤ b ≤ 8)이므로 (a, b, c)는 (2, 8, 8), (3, 7, 8), (4, 6, 8), (5, 5, 8)의 4가지이다.",
      "c = 7일 때 a + b = 11(a ≤ b ≤ 7)이므로 (4, 7, 7), (5, 6, 7)의 2가지이고, c = 6일 때 a + b = 12(a ≤ b ≤ 6)이므로 (6, 6, 6)의 1가지이다.",
      "따라서 만들 수 있는 서로 다른 삼각형은 모두 4 + 2 + 1 = 7개이다."
    ],
    figureSol: "<svg viewBox='0 0 320 195'><rect x='14' y='14' width='292' height='54' rx='6' fill='#1f6feb' fill-opacity='0.08' stroke='#1f6feb' stroke-width='1.5'/><text x='24' y='36' font-size='14' fill='#1f6feb'>c = 8 (a + b = 10) : 4개</text><text x='24' y='58' font-size='14' fill='currentColor'>(2,8,8)  (3,7,8)  (4,6,8)  (5,5,8)</text><rect x='14' y='78' width='292' height='46' rx='6' fill='#d73a49' fill-opacity='0.08' stroke='#d73a49' stroke-width='1.5'/><text x='24' y='100' font-size='14' fill='#d73a49'>c = 7 (a + b = 11) : 2개 → (4,7,7), (5,6,7)</text><rect x='14' y='134' width='292' height='46' rx='6' fill='none' stroke='currentColor' stroke-width='1.5'/><text x='24' y='162' font-size='14' fill='currentColor'>c = 6 (a + b = 12) : 1개 → (6,6,6)  [총 7개]</text></svg>"
  },
  {
    id: "u2-t3-L1",
    unit: 2,
    topic: "삼각형의 합동 조건",
    level: 1,
    q: "그림의 두 삼각형 △ABC와 △DEF에서 선분 AB = 선분 DE, 선분 BC = 선분 EF이고 ∠A = 65°, ∠B = ∠E = 55°일 때, 두 삼각형의 합동 조건과 ∠F의 크기를 바르게 짝지은 것은?",
    figure: "<svg viewBox='0 0 320 190'><polygon points='26,154 146,154 91,62' fill='none' stroke='currentColor' stroke-width='2'/><line x1='54' y1='103' x2='64' y2='111' stroke='#1f6feb' stroke-width='2'/><line x1='83' y1='148' x2='83' y2='160' stroke='#d73a49' stroke-width='2'/><line x1='89' y1='148' x2='89' y2='160' stroke='#d73a49' stroke-width='2'/><text x='91' y='52' font-size='14' text-anchor='middle' fill='currentColor'>A</text><text x='14' y='162' font-size='14' fill='currentColor'>B</text><text x='150' y='162' font-size='14' fill='currentColor'>C</text><text x='78' y='92' font-size='14' fill='currentColor'>65°</text><text x='44' y='146' font-size='14' fill='#1f6feb'>55°</text><polygon points='176,154 296,154 241,62' fill='none' stroke='currentColor' stroke-width='2'/><line x1='204' y1='103' x2='214' y2='111' stroke='#1f6feb' stroke-width='2'/><line x1='233' y1='148' x2='233' y2='160' stroke='#d73a49' stroke-width='2'/><line x1='239' y1='148' x2='239' y2='160' stroke='#d73a49' stroke-width='2'/><text x='241' y='52' font-size='14' text-anchor='middle' fill='currentColor'>D</text><text x='164' y='162' font-size='14' fill='currentColor'>E</text><text x='300' y='162' font-size='14' fill='#1f6feb'>F</text><text x='194' y='146' font-size='14' fill='#1f6feb'>55°</text><text x='264' y='146' font-size='15' fill='#1f6feb'>?</text></svg>",
    choices: [
      "SSS 합동, 60°",
      "SAS 합동, 55°",
      "SAS 합동, 65°",
      "ASA 합동, 60°",
      "SAS 합동, 60°"
    ],
    answer: 4,
    steps: [
      "△ABC와 △DEF에서 AB = DE, BC = EF이고 그 끼인각인 ∠B = ∠E = 55°이므로 △ABC ≡ △DEF(SAS 합동)이다.",
      "△ABC에서 ∠C = 180° − (65° + 55°) = 60°이고, 합동인 두 삼각형의 대응각의 크기는 같으므로 ∠F = ∠C = 60°이다."
    ],
    figureSol: null
  },
  {
    id: "u2-t3-L2",
    unit: 2,
    topic: "삼각형의 합동 조건",
    level: 2,
    q: "그림에서 AB ∥ CD이고 두 선분 AD, BC가 점 O에서 만난다. 선분 OB = 선분 OC = 6 cm, 선분 OA = 5 cm, 선분 CD = 7 cm일 때, 선분 AD + 선분 AB의 길이는?",
    figure: "<svg viewBox='0 0 320 200'><line x1='96' y1='58' x2='96' y2='160' stroke='currentColor' stroke-width='2.2'/><line x1='224' y1='40' x2='224' y2='142' stroke='currentColor' stroke-width='2.2'/><polyline points='91,106 96,114 101,106' fill='none' stroke='#1f6feb' stroke-width='1.8'/><polyline points='219,88 224,96 229,88' fill='none' stroke='#1f6feb' stroke-width='1.8'/><line x1='96' y1='58' x2='224' y2='142' stroke='currentColor' stroke-width='2'/><line x1='96' y1='160' x2='224' y2='40' stroke='currentColor' stroke-width='2'/><line x1='124' y1='126' x2='132' y2='134' stroke='#d73a49' stroke-width='2'/><line x1='188' y1='66' x2='196' y2='74' stroke='#d73a49' stroke-width='2'/><circle cx='160' cy='100' r='3.5' fill='currentColor'/><text x='80' y='56' font-size='14' fill='currentColor'>A</text><text x='80' y='172' font-size='14' fill='currentColor'>B</text><text x='230' y='38' font-size='14' fill='currentColor'>C</text><text x='230' y='152' font-size='14' fill='currentColor'>D</text><text x='156' y='88' font-size='14' fill='currentColor'>O</text><text x='128' y='74' font-size='14' fill='#1f6feb'>5 cm</text><text x='110' y='156' font-size='14' fill='#d73a49'>6 cm</text><text x='172' y='56' font-size='14' fill='#d73a49'>6 cm</text><text x='234' y='96' font-size='14' fill='#1f6feb'>7 cm</text></svg>",
    choices: ["12 cm", "13 cm", "15 cm", "16 cm", "17 cm"],
    answer: 4,
    steps: [
      "△OAB와 △ODC에서 AB ∥ CD이므로 엇각의 성질에 의해 ∠ABO = ∠DCO이고, 맞꼭지각이므로 ∠AOB = ∠DOC이다.",
      "또한 OB = OC = 6 cm이므로 한 변의 길이와 그 양 끝각의 크기가 각각 같아 △OAB ≡ △ODC(ASA 합동)이다.",
      "대응변의 길이가 같으므로 OD = OA = 5 cm, AB = CD = 7 cm이다. 따라서 AD = OA + OD = 10 cm이므로 AD + AB = 10 + 7 = 17 cm이다."
    ],
    figureSol: null
  },
  {
    id: "u2-t3-L3",
    unit: 2,
    topic: "삼각형의 합동 조건",
    level: 3,
    q: "그림의 △ABC에서 선분 AD는 ∠A의 이등분선이고 ∠B = 2∠C이다. 선분 AB = 7 cm, 선분 BD = 5 cm일 때, 선분 AC의 길이는?",
    figure: "<svg viewBox='0 0 320 200'><polygon points='45,165 275,165 101,60' fill='none' stroke='currentColor' stroke-width='2.2'/><line x1='101' y1='60' x2='130' y2='165' stroke='#1f6feb' stroke-width='2'/><circle cx='96' cy='86' r='2.5' fill='#1f6feb'/><circle cx='116' cy='84' r='2.5' fill='#1f6feb'/><path d='M75,165 A30,30 0 0,0 59,138' fill='none' stroke='#d73a49' stroke-width='1.8'/><path d='M70,165 A25,25 0 0,0 57,143' fill='none' stroke='#d73a49' stroke-width='1.8'/><path d='M240,165 A35,35 0 0,1 245,147' fill='none' stroke='#d73a49' stroke-width='1.8'/><text x='101' y='48' font-size='14' text-anchor='middle' fill='currentColor'>A</text><text x='32' y='175' font-size='14' fill='currentColor'>B</text><text x='280' y='175' font-size='14' fill='currentColor'>C</text><text x='130' y='184' font-size='14' text-anchor='middle' fill='#1f6feb'>D</text><text x='36' y='108' font-size='14' fill='currentColor'>7 cm</text><text x='88' y='184' font-size='14' text-anchor='middle' fill='currentColor'>5 cm</text><text x='204' y='100' font-size='15' fill='#1f6feb'>?</text></svg>",
    choices: ["12 cm", "13 cm", "14 cm", "15 cm", "17 cm"],
    answer: 0,
    steps: [
      "변 AC 위에 AE = AB = 7 cm가 되도록 점 E를 잡고 보조선 DE를 긋는다.",
      "△ABD와 △AED에서 AB = AE, ∠BAD = ∠EAD(각의 이등분선), AD는 공통이므로 △ABD ≡ △AED(SAS 합동)이다.",
      "합동에 의해 DE = BD = 5 cm이고 ∠AED = ∠B이다. ∠C = a라 하면 ∠B = 2a이므로 ∠AED = 2a이고, 평각에서 ∠DEC = 180° − 2a이다.",
      "△DEC에서 ∠EDC = 180° − a − (180° − 2a) = a = ∠C이므로 △DEC는 DE = EC인 이등변삼각형이다. 따라서 EC = DE = 5 cm이고 AC = AE + EC = 7 + 5 = 12 cm이다."
    ],
    figureSol: "<svg viewBox='0 0 320 205'><polygon points='45,165 275,165 101,60' fill='none' stroke='currentColor' stroke-width='2'/><polygon points='45,165 130,165 101,60' fill='#1f6feb' fill-opacity='0.1' stroke='none'/><polygon points='101,60 130,165 202,121' fill='#1f6feb' fill-opacity='0.1' stroke='none'/><line x1='101' y1='60' x2='130' y2='165' stroke='#1f6feb' stroke-width='2'/><line x1='130' y1='165' x2='202' y2='121' stroke='#d73a49' stroke-width='2.4' stroke-dasharray='6,3'/><circle cx='202' cy='121' r='3.5' fill='#d73a49'/><text x='101' y='48' font-size='14' text-anchor='middle' fill='currentColor'>A</text><text x='32' y='175' font-size='14' fill='currentColor'>B</text><text x='280' y='175' font-size='14' fill='currentColor'>C</text><text x='130' y='184' font-size='14' text-anchor='middle' fill='currentColor'>D</text><text x='212' y='116' font-size='14' fill='#d73a49'>E</text><text x='152' y='82' font-size='14' fill='#1f6feb'>7 cm</text><text x='242' y='138' font-size='14' fill='#d73a49'>5 cm</text><text x='166' y='158' font-size='14' fill='#d73a49'>5 cm</text><text x='62' y='156' font-size='14' fill='#1f6feb'>2a</text><text x='236' y='158' font-size='14' fill='#d73a49'>a</text><text x='180' y='124' font-size='14' fill='#1f6feb'>2a</text></svg>"
  },
  {
    id: "u2-t4-L1",
    unit: 2,
    topic: "삼각형의 합동 활용",
    level: 1,
    q: "그림과 같이 한 직선 위에 세 점 B, C, E가 놓여 있고, 선분 BC와 선분 CE를 각각 한 변으로 하는 두 정삼각형 △ABC와 △DCE를 그렸다. ∠EAC = 23°일 때, ∠BDC의 크기는?",
    figure: "<svg viewBox='0 0 320 195'><line x1='24' y1='166' x2='296' y2='166' stroke='currentColor' stroke-width='1.8'/><polygon points='46,166 162,166 104,65' fill='#1f6feb' fill-opacity='0.07' stroke='currentColor' stroke-width='2'/><polygon points='162,166 237,166 199,101' fill='#1f6feb' fill-opacity='0.07' stroke='currentColor' stroke-width='2'/><line x1='104' y1='65' x2='237' y2='166' stroke='#1f6feb' stroke-width='2'/><line x1='46' y1='166' x2='199' y2='101' stroke='#d73a49' stroke-width='2'/><text x='104' y='54' font-size='14' text-anchor='middle' fill='currentColor'>A</text><text x='42' y='186' font-size='14' text-anchor='middle' fill='currentColor'>B</text><text x='162' y='186' font-size='14' text-anchor='middle' fill='currentColor'>C</text><text x='204' y='92' font-size='14' fill='currentColor'>D</text><text x='240' y='186' font-size='14' text-anchor='middle' fill='currentColor'>E</text><text x='132' y='84' font-size='14' fill='#1f6feb'>23°</text><text x='164' y='128' font-size='15' fill='#d73a49'>x</text></svg>",
    choices: ["23°", "30°", "37°", "43°", "60°"],
    answer: 2,
    steps: [
      "△ACE와 △BCD에서 AC = BC, CE = CD이고 ∠ACE = 180° − 60° = 120° = ∠BCD이므로 △ACE ≡ △BCD(SAS 합동)이다.",
      "△ACE에서 ∠AEC = 180° − (120° + 23°) = 37°이고, 합동인 두 삼각형의 대응각이 같으므로 ∠BDC = ∠AEC = 37°이다."
    ],
    figureSol: null
  },
  {
    id: "u2-t4-L2",
    unit: 2,
    topic: "삼각형의 합동 활용",
    level: 2,
    q: "그림과 같이 정사각형 ABCD의 꼭짓점 B를 지나는 직선 l에 두 꼭짓점 A, C에서 수선을 내려 그 발을 각각 E, F라 하자. 선분 AE = 4 cm, 선분 CF = 6 cm일 때, 사다리꼴 AEFC의 넓이는?",
    figure: "<svg viewBox='0 0 320 205'><polygon points='88,127 88,175 208,175 208,103' fill='#1f6feb' fill-opacity='0.1' stroke='none'/><line x1='30' y1='175' x2='290' y2='175' stroke='currentColor' stroke-width='2'/><polygon points='88,127 160,175 208,103 136,55' fill='none' stroke='currentColor' stroke-width='2.2'/><line x1='88' y1='127' x2='88' y2='175' stroke='#1f6feb' stroke-width='2'/><line x1='208' y1='103' x2='208' y2='175' stroke='#1f6feb' stroke-width='2'/><line x1='88' y1='127' x2='208' y2='103' stroke='currentColor' stroke-width='1.5' stroke-dasharray='5,4'/><polyline points='88,163 100,163 100,175' fill='none' stroke='currentColor' stroke-width='1.5'/><polyline points='196,175 196,163 208,163' fill='none' stroke='currentColor' stroke-width='1.5'/><text x='294' y='180' font-size='14' fill='currentColor'>l</text><text x='72' y='125' font-size='14' fill='currentColor'>A</text><text x='160' y='194' font-size='14' text-anchor='middle' fill='currentColor'>B</text><text x='214' y='100' font-size='14' fill='currentColor'>C</text><text x='136' y='44' font-size='14' text-anchor='middle' fill='currentColor'>D</text><text x='88' y='194' font-size='14' text-anchor='middle' fill='currentColor'>E</text><text x='208' y='194' font-size='14' text-anchor='middle' fill='currentColor'>F</text><text x='46' y='156' font-size='14' fill='#1f6feb'>4 cm</text><text x='216' y='145' font-size='14' fill='#1f6feb'>6 cm</text></svg>",
    choices: ["24 cm²", "40 cm²", "48 cm²", "50 cm²", "52 cm²"],
    answer: 3,
    steps: [
      "△ABE와 △BCF에서 AB = BC이고 ∠AEB = ∠BFC = 90°이다. ∠ABE = a라 하면 ∠BAE = 90° − a이고, 평각에서 ∠CBF = 180° − 90° − a = 90° − a = ∠BAE이며 ∠BCF = a = ∠ABE이다.",
      "따라서 △ABE ≡ △BCF(ASA 합동)이므로 BE = CF = 6 cm, BF = AE = 4 cm이다.",
      "사다리꼴 AEFC에서 평행한 두 변의 길이는 AE = 4 cm, CF = 6 cm이고 높이는 EF = BE + BF = 6 + 4 = 10 cm이므로, 넓이는 (4 + 6) × 10 ÷ 2 = 50 cm²이다."
    ],
    figureSol: null
  },
  {
    id: "u2-t4-L3",
    unit: 2,
    topic: "삼각형의 합동 활용",
    level: 3,
    q: "그림과 같이 한 변의 길이가 12 cm인 정사각형 ABCD에서 변 BC 위의 점 E와 변 CD 위의 점 F에 대하여 ∠EAF = 45°일 때, △CEF의 둘레의 길이는?",
    figure: "<svg viewBox='0 0 320 200'><polygon points='160,155 240,155 240,95' fill='#1f6feb' fill-opacity='0.14' stroke='none'/><rect x='120' y='35' width='120' height='120' fill='none' stroke='currentColor' stroke-width='2.2'/><line x1='120' y1='35' x2='160' y2='155' stroke='currentColor' stroke-width='2'/><line x1='120' y1='35' x2='240' y2='95' stroke='currentColor' stroke-width='2'/><line x1='160' y1='155' x2='240' y2='95' stroke='#1f6feb' stroke-width='2.2'/><path d='M132,71 A38,38 0 0,0 154,52' fill='#1f6feb' fill-opacity='0.16' stroke='#1f6feb' stroke-width='1.8'/><text x='106' y='34' font-size='14' fill='currentColor'>A</text><text x='106' y='168' font-size='14' fill='currentColor'>B</text><text x='246' y='168' font-size='14' fill='currentColor'>C</text><text x='246' y='34' font-size='14' fill='currentColor'>D</text><text x='160' y='175' font-size='14' text-anchor='middle' fill='#1f6feb'>E</text><text x='250' y='100' font-size='14' fill='#1f6feb'>F</text><text x='72' y='100' font-size='14' fill='currentColor'>12 cm</text><text x='146' y='80' font-size='14' fill='#1f6feb'>45°</text></svg>",
    choices: ["16 cm", "18 cm", "20 cm", "22 cm", "24 cm"],
    answer: 4,
    steps: [
      "변 CB의 연장선 위에 BG = DF가 되도록 점 G를 잡고 보조선 AG를 긋는다.",
      "△ABG와 △ADF에서 AB = AD, BG = DF, ∠ABG = ∠ADF = 90°이므로 △ABG ≡ △ADF(SAS 합동)이다. 따라서 AG = AF, ∠BAG = ∠DAF이다.",
      "정사각형의 내각은 90°이고 ∠EAF = 45°이므로 ∠BAE + ∠DAF = 45°이다. 따라서 ∠GAE = ∠BAG + ∠BAE = ∠DAF + ∠BAE = 45° = ∠EAF이다.",
      "△GAE와 △FAE에서 AG = AF, ∠GAE = ∠FAE = 45°, AE는 공통이므로 △GAE ≡ △FAE(SAS 합동)이다. 따라서 EF = GE = BG + BE = DF + BE이다.",
      "구하는 △CEF의 둘레의 길이는 CE + CF + EF = CE + CF + BE + DF = (BE + CE) + (DF + CF) = BC + CD = 12 + 12 = 24 cm이다."
    ],
    figureSol: "<svg viewBox='0 0 320 205'><polygon points='60,155 120,155 120,35' fill='#d73a49' fill-opacity='0.12' stroke='none'/><polygon points='120,35 240,35 240,95' fill='#d73a49' fill-opacity='0.12' stroke='none'/><rect x='120' y='35' width='120' height='120' fill='none' stroke='currentColor' stroke-width='2'/><line x1='60' y1='155' x2='120' y2='155' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5,3'/><line x1='120' y1='35' x2='60' y2='155' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5,3'/><line x1='120' y1='35' x2='160' y2='155' stroke='#1f6feb' stroke-width='2'/><line x1='120' y1='35' x2='240' y2='95' stroke='#1f6feb' stroke-width='2'/><line x1='160' y1='155' x2='240' y2='95' stroke='#1f6feb' stroke-width='2.2'/><text x='118' y='26' font-size='14' text-anchor='middle' fill='currentColor'>A</text><text x='120' y='174' font-size='14' text-anchor='middle' fill='currentColor'>B</text><text x='246' y='168' font-size='14' fill='currentColor'>C</text><text x='246' y='34' font-size='14' fill='currentColor'>D</text><text x='160' y='174' font-size='14' text-anchor='middle' fill='#1f6feb'>E</text><text x='250' y='100' font-size='14' fill='#1f6feb'>F</text><text x='52' y='174' font-size='14' fill='#d73a49'>G</text><text x='86' y='146' font-size='14' fill='#d73a49'>=DF</text><text x='160' y='196' font-size='14' text-anchor='middle' fill='#d73a49'>△ABG≡△ADF, △GAE≡△FAE → EF = DF + BE</text></svg>"
  }
);

// ==================== 3단원: 평면도형의 성질 ====================
BANK.problems.push(
  {
    id: "u3-t1-L1",
    unit: 3,
    topic: "다각형의 대각선",
    level: 1,
    q: "그림과 같은 정팔각형에서 그을 수 있는 대각선의 총 개수는?",
    figure: "<svg viewBox='0 0 320 200'><polygon points='132,32 188,32 228,72 228,128 188,168 132,168 92,128 92,72' fill='#1f6feb' fill-opacity='0.06' stroke='currentColor' stroke-width='2.2'/><line x1='132' y1='32' x2='228' y2='72' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='5,4'/><line x1='132' y1='32' x2='228' y2='128' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='5,4'/><line x1='132' y1='32' x2='188' y2='168' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='5,4'/><line x1='132' y1='32' x2='132' y2='168' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='5,4'/><line x1='132' y1='32' x2='92' y2='128' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='5,4'/><circle cx='132' cy='32' r='4' fill='#1f6feb'/><text x='160' y='192' font-size='14' text-anchor='middle' fill='currentColor'>정팔각형</text></svg>",
    choices: ["16개", "20개", "24개", "28개", "40개"],
    answer: 1,
    steps: [
      "n각형의 대각선의 총 개수는 n(n − 3) ÷ 2이다.",
      "정팔각형은 n = 8이므로 대각선의 총 개수는 8 × (8 − 3) ÷ 2 = 20개이다."
    ],
    figureSol: null
  },
  {
    id: "u3-t1-L2",
    unit: 3,
    topic: "다각형의 대각선",
    level: 2,
    q: "그림과 같이 어떤 다각형의 한 꼭짓점에서 대각선을 모두 그었더니 9개의 삼각형으로 나누어졌다. 이 다각형의 대각선의 총 개수는?",
    figure: "<svg viewBox='0 0 320 205'><polygon points='160,24 201,36 229,68 235,111 217,150 181,173 139,173 103,150 85,111 91,68 119,36' fill='#1f6feb' fill-opacity='0.06' stroke='currentColor' stroke-width='2'/><line x1='160' y1='24' x2='229' y2='68' stroke='#1f6feb' stroke-width='1.5'/><line x1='160' y1='24' x2='235' y2='111' stroke='#1f6feb' stroke-width='1.5'/><line x1='160' y1='24' x2='217' y2='150' stroke='#1f6feb' stroke-width='1.5'/><line x1='160' y1='24' x2='181' y2='173' stroke='#1f6feb' stroke-width='1.5'/><line x1='160' y1='24' x2='139' y2='173' stroke='#1f6feb' stroke-width='1.5'/><line x1='160' y1='24' x2='103' y2='150' stroke='#1f6feb' stroke-width='1.5'/><line x1='160' y1='24' x2='85' y2='111' stroke='#1f6feb' stroke-width='1.5'/><line x1='160' y1='24' x2='91' y2='68' stroke='#1f6feb' stroke-width='1.5'/><circle cx='160' cy='24' r='4' fill='#1f6feb'/><text x='160' y='196' font-size='14' text-anchor='middle' fill='#1f6feb'>삼각형 9개</text></svg>",
    choices: ["27개", "35개", "44개", "54개", "88개"],
    answer: 2,
    steps: [
      "n각형의 한 꼭짓점에서 그을 수 있는 대각선은 (n − 3)개이고, 이때 나누어지는 삼각형의 개수는 (n − 2)개이다.",
      "n − 2 = 9이므로 n = 11, 즉 이 다각형은 십일각형이다.",
      "따라서 십일각형의 대각선의 총 개수는 11 × (11 − 3) ÷ 2 = 44개이다."
    ],
    figureSol: null
  },
  {
    id: "u3-t1-L3",
    unit: 3,
    topic: "다각형의 대각선",
    level: 3,
    q: "그림과 같이 두 정다각형 A, B가 있다. B의 변의 개수는 A의 변의 개수보다 4개 더 많고, B의 대각선의 총 개수는 A의 대각선의 총 개수보다 38개 더 많다. 이때 두 다각형 A, B의 대각선의 총 개수의 합은?",
    figure: "<svg viewBox='0 0 320 185'><polygon points='76,42 114,56 126,95 104,130 62,136 32,108 38,66' fill='#1f6feb' fill-opacity='0.08' stroke='currentColor' stroke-width='2' stroke-dasharray='6,3'/><text x='78' y='96' font-size='14' text-anchor='middle' fill='currentColor'>A (n각형)</text><line x1='136' y1='90' x2='178' y2='90' stroke='#1f6feb' stroke-width='2'/><polyline points='170,84 180,90 170,96' fill='none' stroke='#1f6feb' stroke-width='2'/><text x='158' y='74' font-size='14' text-anchor='middle' fill='#1f6feb'>+4변</text><polygon points='242,32 278,44 294,76 286,114 260,138 224,138 198,114 190,76 206,44' fill='#1f6feb' fill-opacity='0.12' stroke='#1f6feb' stroke-width='2' stroke-dasharray='6,3'/><text x='242' y='92' font-size='14' text-anchor='middle' fill='#1f6feb'>B</text><text x='242' y='112' font-size='14' text-anchor='middle' fill='#1f6feb'>(n+4)각형</text><text x='160' y='170' font-size='14' text-anchor='middle' fill='#d73a49'>B의 대각선 수 − A의 대각선 수 = 38</text></svg>",
    choices: ["54개", "74개", "84개", "92개", "112개"],
    answer: 3,
    steps: [
      "k각형에 꼭짓점 1개를 추가하여 (k + 1)각형을 만들면, 원래 변이었던 선분 1개가 대각선이 되고 새 꼭짓점에서 (k − 2)개의 대각선을 더 그을 수 있으므로 대각선은 모두 (k − 1)개 늘어난다.",
      "A를 n각형이라 하면 B는 (n + 4)각형이므로, n각형에서 꼭짓점을 4개 추가할 때 늘어나는 대각선의 개수는 (n − 1) + n + (n + 1) + (n + 2) = 4n + 2이다.",
      "4n + 2 = 38에서 4n = 36이므로 n = 9이다. 즉 A는 구각형, B는 십삼각형이다.",
      "구각형의 대각선은 9 × 6 ÷ 2 = 27개, 십삼각형의 대각선은 13 × 10 ÷ 2 = 65개이므로 두 다각형의 대각선의 총 개수의 합은 27 + 65 = 92개이다."
    ],
    figureSol: "<svg viewBox='0 0 320 195'><polygon points='84,56 144,56 164,106 114,142 64,106' fill='none' stroke='currentColor' stroke-width='1.8'/><polyline points='84,56 114,22 144,56' fill='none' stroke='#d73a49' stroke-width='2.2'/><line x1='84' y1='56' x2='144' y2='56' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5,3'/><line x1='114' y1='22' x2='64' y2='106' stroke='#1f6feb' stroke-width='1.8' stroke-dasharray='4,3'/><line x1='114' y1='22' x2='114' y2='142' stroke='#1f6feb' stroke-width='1.8' stroke-dasharray='4,3'/><line x1='114' y1='22' x2='164' y2='106' stroke='#1f6feb' stroke-width='1.8' stroke-dasharray='4,3'/><circle cx='114' cy='22' r='4' fill='#d73a49'/><text x='182' y='44' font-size='14' fill='#d73a49'>새 꼭짓점 +1</text><text x='182' y='72' font-size='14' fill='#d73a49'>옛 변 → 대각선 (+1)</text><text x='182' y='100' font-size='14' fill='#1f6feb'>새 대각선 +(k−2)</text><text x='182' y='128' font-size='14' fill='currentColor'>합계: +(k−1)개</text><text x='160' y='178' font-size='14' text-anchor='middle' fill='#1f6feb'>(n−1)+n+(n+1)+(n+2) = 4n+2 = 38</text></svg>"
  },
  {
    id: "u3-t2-L1",
    unit: 3,
    topic: "다각형의 내각과 외각",
    level: 1,
    q: "그림과 같이 한 외각의 크기가 30°인 정다각형의 내각의 크기의 합은?",
    figure: "<svg viewBox='0 0 320 185'><polyline points='34,116 74,142 174,142 260,92' fill='none' stroke='currentColor' stroke-width='2.4'/><line x1='174' y1='142' x2='284' y2='142' stroke='currentColor' stroke-width='1.8' stroke-dasharray='5,4'/><path d='M220,142 A46,46 0 0,0 214,119' fill='#1f6feb' fill-opacity='0.18' stroke='#1f6feb' stroke-width='2'/><text x='232' y='132' font-size='14' fill='#1f6feb'>30°</text><text x='160' y='172' font-size='14' text-anchor='middle' fill='currentColor'>정다각형의 한 꼭짓점</text></svg>",
    choices: ["1080°", "1260°", "1440°", "1620°", "1800°"],
    answer: 4,
    steps: [
      "정n각형의 한 외각의 크기는 360° ÷ n이므로 360° ÷ n = 30°에서 n = 12, 즉 정십이각형이다.",
      "정십이각형의 내각의 크기의 합은 180° × (12 − 2) = 1800°이다."
    ],
    figureSol: null
  },
  {
    id: "u3-t2-L2",
    unit: 3,
    topic: "다각형의 내각과 외각",
    level: 2,
    q: "그림의 △ABC에서 ∠B의 이등분선과 ∠C의 외각의 이등분선의 교점을 D라 하자. ∠A = 68°일 때, ∠D의 크기는?",
    figure: "<svg viewBox='0 0 320 200'><line x1='50' y1='165' x2='290' y2='165' stroke='currentColor' stroke-width='2'/><polygon points='50,165 170,165 119,77' fill='none' stroke='currentColor' stroke-width='2.2'/><line x1='50' y1='165' x2='217' y2='84' stroke='#1f6feb' stroke-width='2'/><line x1='170' y1='165' x2='217' y2='84' stroke='#1f6feb' stroke-width='2'/><circle cx='78' cy='158' r='2.5' fill='#1f6feb'/><circle cx='72' cy='148' r='2.5' fill='#1f6feb'/><line x1='178' y1='140' x2='184' y2='146' stroke='#d73a49' stroke-width='1.8'/><line x1='184' y1='140' x2='178' y2='146' stroke='#d73a49' stroke-width='1.8'/><line x1='190' y1='150' x2='196' y2='156' stroke='#d73a49' stroke-width='1.8'/><line x1='196' y1='150' x2='190' y2='156' stroke='#d73a49' stroke-width='1.8'/><text x='119' y='64' font-size='14' text-anchor='middle' fill='currentColor'>A</text><text x='44' y='184' font-size='14' text-anchor='middle' fill='currentColor'>B</text><text x='170' y='184' font-size='14' text-anchor='middle' fill='currentColor'>C</text><text x='224' y='78' font-size='14' fill='#1f6feb'>D</text><text x='288' y='184' font-size='14' fill='currentColor'>E</text><text x='104' y='105' font-size='14' fill='currentColor'>68°</text><text x='188' y='106' font-size='15' fill='#1f6feb'>x</text></svg>",
    choices: ["28°", "34°", "44°", "56°", "68°"],
    answer: 1,
    steps: [
      "∠ABD = ∠DBC = a, ∠ACD = ∠DCE = b라 하자.",
      "△ABC의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합과 같으므로 2b = 68° + 2a, 즉 b − a = 34°이다.",
      "△DBC에서도 같은 성질에 의해 b = ∠D + a이므로 ∠D = b − a = 34°이다."
    ],
    figureSol: null
  },
  {
    id: "u3-t2-L3",
    unit: 3,
    topic: "다각형의 내각과 외각",
    level: 3,
    q: "그림과 같이 볼록칠각형의 각 변을 연장하여 만든 별 모양 도형에서 7개의 뾰족한 각을 ∠a, ∠b, ∠c, ∠d, ∠e, ∠f, ∠g라 할 때, ∠a + ∠b + ∠c + ∠d + ∠e + ∠f + ∠g의 크기는?",
    figure: "<svg viewBox='0 0 320 210'><line x1='127.4' y1='34.3' x2='233.2' y2='85.3' stroke='currentColor' stroke-width='2'/><line x1='192.6' y1='34.3' x2='218.7' y2='148.8' stroke='currentColor' stroke-width='2'/><line x1='233.2' y1='85.3' x2='160' y2='177.1' stroke='currentColor' stroke-width='2'/><line x1='218.7' y1='148.8' x2='101.3' y2='148.8' stroke='currentColor' stroke-width='2'/><line x1='160' y1='177.1' x2='86.8' y2='85.3' stroke='currentColor' stroke-width='2'/><line x1='101.3' y1='148.8' x2='127.4' y2='34.3' stroke='currentColor' stroke-width='2'/><line x1='86.8' y1='85.3' x2='192.6' y2='34.3' stroke='currentColor' stroke-width='2'/><text x='194' y='24' font-size='14' text-anchor='middle' fill='#1f6feb'>a</text><text x='246' y='88' font-size='14' fill='#1f6feb'>b</text><text x='228' y='162' font-size='14' fill='#1f6feb'>c</text><text x='160' y='198' font-size='14' text-anchor='middle' fill='#1f6feb'>d</text><text x='86' y='162' font-size='14' fill='#1f6feb'>e</text><text x='68' y='88' font-size='14' fill='#1f6feb'>f</text><text x='124' y='24' font-size='14' text-anchor='middle' fill='#1f6feb'>g</text></svg>",
    choices: ["180°", "360°", "540°", "720°", "900°"],
    answer: 2,
    steps: [
      "가운데 칠각형의 각 변을 밑변으로 하는 바깥쪽 삼각형은 모두 7개이므로, 이 7개 삼각형의 내각의 총합은 180° × 7 = 1260°이다.",
      "각 바깥쪽 삼각형의 두 밑각은 가운데 칠각형의 외각이다. 시계 방향으로 잡은 외각 7개의 합은 360°이고, 반시계 방향으로 잡은 외각 7개의 합도 360°이다.",
      "7개의 꼭지각의 합은 7개 삼각형의 내각의 총합에서 두 묶음의 외각의 합을 모두 뺀 것과 같다.",
      "따라서 ∠a + ∠b + ∠c + ∠d + ∠e + ∠f + ∠g = 1260° − 360° − 360° = 540°이다."
    ],
    figureSol: "<svg viewBox='0 0 320 215'><polygon points='160,50 200.7,69.6 210.7,113.6 182.6,148.9 137.4,148.9 109.3,113.6 119.3,69.6' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='2.2'/><line x1='127.4' y1='34.3' x2='233.2' y2='85.3' stroke='currentColor' stroke-width='1.6'/><line x1='192.6' y1='34.3' x2='218.7' y2='148.8' stroke='currentColor' stroke-width='1.6'/><line x1='233.2' y1='85.3' x2='160' y2='177.1' stroke='currentColor' stroke-width='1.6'/><line x1='218.7' y1='148.8' x2='101.3' y2='148.8' stroke='currentColor' stroke-width='1.6'/><line x1='160' y1='177.1' x2='86.8' y2='85.3' stroke='currentColor' stroke-width='1.6'/><line x1='101.3' y1='148.8' x2='127.4' y2='34.3' stroke='currentColor' stroke-width='1.6'/><line x1='86.8' y1='85.3' x2='192.6' y2='34.3' stroke='currentColor' stroke-width='1.6'/><circle cx='176' cy='50' r='3.2' fill='#1f6feb'/><circle cx='206' cy='86' r='3.2' fill='#1f6feb'/><circle cx='202' cy='131' r='3.2' fill='#1f6feb'/><circle cx='160' cy='156' r='3.2' fill='#1f6feb'/><circle cx='118' cy='131' r='3.2' fill='#1f6feb'/><circle cx='114' cy='86' r='3.2' fill='#1f6feb'/><circle cx='144' cy='50' r='3.2' fill='#1f6feb'/><circle cx='193' cy='58' r='3.2' fill='#d73a49'/><circle cx='217' cy='96' r='3.2' fill='#d73a49'/><circle cx='194' cy='144' r='3.2' fill='#d73a49'/><circle cx='146' cy='158' r='3.2' fill='#d73a49'/><circle cx='106' cy='125' r='3.2' fill='#d73a49'/><circle cx='109' cy='76' r='3.2' fill='#d73a49'/><circle cx='152' cy='43' r='3.2' fill='#d73a49'/><text x='160' y='106' font-size='14' text-anchor='middle' fill='#1f6feb'>칠각형</text><text x='160' y='204' font-size='14' text-anchor='middle' fill='#d73a49'>180°×7 − 360°(시계) − 360°(반시계) = 540°</text></svg>"
  },
  {
    id: "u3-t3-L1",
    unit: 3,
    topic: "부채꼴의 호의 길이와 넓이",
    level: 1,
    q: "그림과 같이 반지름의 길이가 6 cm이고 중심각의 크기가 120°인 부채꼴 OAB의 넓이는?",
    figure: "<svg viewBox='0 0 320 190'><path d='M160,148 L92.5,109 A78,78 0 0,1 227.5,109 Z' fill='#1f6feb' fill-opacity='0.14' stroke='currentColor' stroke-width='2.2'/><path d='M139,136 A24,24 0 0,1 181,136' fill='none' stroke='#1f6feb' stroke-width='2'/><text x='160' y='170' font-size='14' text-anchor='middle' fill='currentColor'>O</text><text x='76' y='112' font-size='14' fill='currentColor'>A</text><text x='234' y='112' font-size='14' fill='currentColor'>B</text><text x='160' y='116' font-size='14' text-anchor='middle' fill='#1f6feb'>120°</text><text x='206' y='148' font-size='14' fill='currentColor'>6 cm</text></svg>",
    choices: ["4π cm²", "6π cm²", "8π cm²", "12π cm²", "18π cm²"],
    answer: 3,
    steps: [
      "반지름의 길이가 r이고 중심각의 크기가 x°인 부채꼴의 넓이는 πr² × (x / 360)이다.",
      "r = 6, x = 120을 대입하면 부채꼴 OAB의 넓이는 π × 6² × (120 / 360) = 36π × (1/3) = 12π cm²이다."
    ],
    figureSol: null
  },
  {
    id: "u3-t3-L2",
    unit: 3,
    topic: "부채꼴의 호의 길이와 넓이",
    level: 2,
    q: "그림과 같이 반지름의 길이가 r cm, 호의 길이가 6π cm이고 넓이가 30π cm²인 부채꼴의 중심각의 크기 x는?",
    figure: "<svg viewBox='0 0 320 195'><path d='M160,152 L95.3,105 A80,80 0 0,1 224.7,105 Z' fill='#1f6feb' fill-opacity='0.14' stroke='currentColor' stroke-width='2.2'/><path d='M139,137 A26,26 0 0,1 181,137' fill='none' stroke='#1f6feb' stroke-width='2'/><text x='160' y='122' font-size='14' text-anchor='middle' fill='#1f6feb'>x°</text><text x='160' y='96' font-size='14' text-anchor='middle' fill='currentColor'>넓이 30π cm²</text><text x='160' y='56' font-size='14' text-anchor='middle' fill='#1f6feb'>6π cm</text><text x='206' y='148' font-size='14' fill='currentColor'>r cm</text></svg>",
    choices: ["108°", "120°", "135°", "144°", "150°"],
    answer: 0,
    steps: [
      "부채꼴의 넓이 공식 S = (1/2)rl에 S = 30π, l = 6π를 대입하면 30π = (1/2) × r × 6π = 3πr이므로 r = 10이다.",
      "호의 길이 공식 l = 2πr × (x / 360)에 r = 10, l = 6π를 대입하면 6π = 20π × (x / 360)이다.",
      "따라서 x / 360 = 6 / 20 = 3 / 10이므로 x = 360 × (3 / 10) = 108°이다."
    ],
    figureSol: null
  },
  {
    id: "u3-t3-L3",
    unit: 3,
    topic: "부채꼴의 호의 길이와 넓이",
    level: 3,
    q: "그림과 같이 한 변의 길이가 6 m인 정삼각형 모양의 울타리의 한 꼭짓점 A에 길이가 8 m인 끈으로 강아지가 묶여 있다. 강아지가 울타리 안으로는 들어갈 수 없을 때, 울타리 밖에서 움직일 수 있는 영역의 최대 넓이는?",
    figure: "<svg viewBox='0 0 320 205'><polygon points='160,100 133,146.8 187,146.8' fill='currentColor' fill-opacity='0.14' stroke='currentColor' stroke-width='2.2'/><line x1='160' y1='100' x2='220' y2='60' stroke='#1f6feb' stroke-width='2.4'/><circle cx='160' cy='100' r='4' fill='#1f6feb'/><circle cx='220' cy='60' r='4.5' fill='#d73a49'/><text x='144' y='96' font-size='14' fill='#1f6feb'>A</text><text x='118' y='162' font-size='14' fill='currentColor'>B</text><text x='192' y='162' font-size='14' fill='currentColor'>C</text><text x='160' y='168' font-size='14' text-anchor='middle' fill='currentColor'>6 m</text><text x='194' y='66' font-size='14' fill='#1f6feb'>8 m</text><text x='160' y='192' font-size='14' text-anchor='middle' fill='currentColor'>정삼각형 울타리</text></svg>",
    choices: ["56π m²", "58π m²", "60π m²", "62π m²", "64π m²"],
    answer: 0,
    steps: [
      "정삼각형의 한 내각은 60°이므로, 꼭짓점 A를 중심으로 반지름이 8 m이고 중심각이 360° − 60° = 300°인 큰 부채꼴 영역을 움직일 수 있다. 이 넓이는 π × 8² × (300 / 360) = (160/3)π m²이다.",
      "끈이 변 AB를 지나 꼭짓점 B에 걸리면 남은 끈의 길이는 8 − 6 = 2 m이고, 정삼각형의 외각의 크기인 120°만큼 더 움직일 수 있다. 이 부채꼴의 넓이는 π × 2² × (120 / 360) = (4/3)π m²이다.",
      "마찬가지로 꼭짓점 C에 걸렸을 때도 반지름 2 m, 중심각 120°인 부채꼴 영역이 생기며 넓이는 (4/3)π m²이다. (2 + 2 = 4 < 6이므로 두 작은 부채꼴은 겹치지 않는다.)",
      "따라서 구하는 최대 넓이는 (160/3)π + (4/3)π + (4/3)π = (168/3)π = 56π m²이다."
    ],
    figureSol: "<svg viewBox='0 0 320 210'><path d='M160,100 L124,162.4 A72,72 0 1,1 196,162.4 Z' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='2'/><path d='M133,146.8 L124,162.4 A18,18 0 0,0 151,146.8 Z' fill='#d73a49' fill-opacity='0.22' stroke='#d73a49' stroke-width='2'/><path d='M187,146.8 L169,146.8 A18,18 0 0,0 196,162.4 Z' fill='#d73a49' fill-opacity='0.22' stroke='#d73a49' stroke-width='2'/><polygon points='160,100 133,146.8 187,146.8' fill='currentColor' fill-opacity='0.2' stroke='currentColor' stroke-width='2'/><line x1='133' y1='146.8' x2='124' y2='162.4' stroke='#d73a49' stroke-width='1.5' stroke-dasharray='4,3'/><line x1='187' y1='146.8' x2='196' y2='162.4' stroke='#d73a49' stroke-width='1.5' stroke-dasharray='4,3'/><text x='160' y='58' font-size='14' text-anchor='middle' fill='#1f6feb'>300°, r=8 m</text><text x='142' y='180' font-size='14' text-anchor='end' fill='#d73a49'>120°, r=2 m</text><text x='178' y='180' font-size='14' text-anchor='start' fill='#d73a49'>120°, r=2 m</text><text x='160' y='202' font-size='14' text-anchor='middle' fill='#1f6feb'>(160/3)π + (4/3)π + (4/3)π = 56π m²</text></svg>"
  },
  {
    id: "u3-t4-L1",
    unit: 3,
    topic: "중심각과 호·현의 관계",
    level: 1,
    q: "그림의 원 O에서 ∠AOB = 40°, ∠COD = 120°이고 호 AB의 길이가 5 cm일 때, 다음 중 옳은 것은?",
    figure: "<svg viewBox='0 0 320 205'><circle cx='160' cy='102' r='74' fill='none' stroke='currentColor' stroke-width='2'/><path d='M160,102 L87.1,89.2 A74,74 0 0,1 112.4,45.3 Z' fill='#1f6feb' fill-opacity='0.14' stroke='currentColor' stroke-width='1.8'/><path d='M160,102 L185.3,32.5 A74,74 0 0,1 207.6,158.7 Z' fill='#d73a49' fill-opacity='0.1' stroke='currentColor' stroke-width='1.8'/><line x1='87.1' y1='89.2' x2='112.4' y2='45.3' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='4,3'/><line x1='185.3' y1='32.5' x2='207.6' y2='158.7' stroke='#d73a49' stroke-width='1.5' stroke-dasharray='4,3'/><circle cx='160' cy='102' r='3' fill='currentColor'/><text x='146' y='118' font-size='14' fill='currentColor'>O</text><text x='68' y='94' font-size='14' fill='currentColor'>A</text><text x='100' y='38' font-size='14' fill='currentColor'>B</text><text x='188' y='24' font-size='14' fill='currentColor'>C</text><text x='214' y='172' font-size='14' fill='currentColor'>D</text><text x='106' y='88' font-size='14' fill='#1f6feb'>40°</text><text x='172' y='106' font-size='14' fill='#d73a49'>120°</text><text x='50' y='56' font-size='14' fill='#1f6feb'>5 cm</text></svg>",
    choices: [
      "호 CD의 길이는 15 cm이다.",
      "현 CD의 길이는 현 AB의 길이의 3배이다.",
      "△OCD의 넓이는 △OAB의 넓이의 3배이다.",
      "부채꼴 OCD의 넓이는 부채꼴 OAB의 넓이의 9배이다.",
      "현 CD의 길이는 호 CD의 길이보다 길다."
    ],
    answer: 0,
    steps: [
      "한 원에서 부채꼴의 호의 길이와 넓이는 중심각의 크기에 정비례하지만, 현의 길이와 삼각형의 넓이는 중심각의 크기에 정비례하지 않는다.",
      "∠COD = 120°는 ∠AOB = 40°의 3배이므로 호 CD의 길이는 호 AB의 길이의 3배인 5 × 3 = 15 cm이다. 따라서 옳은 것은 '호 CD의 길이는 15 cm이다.'이다."
    ],
    figureSol: null
  },
  {
    id: "u3-t4-L2",
    unit: 3,
    topic: "중심각과 호·현의 관계",
    level: 2,
    q: "그림의 반원 O에서 선분 OC ∥ 선분 AD이고 ∠DAO = 30°이다. 호 CD의 길이가 4 cm일 때, 호 AD의 길이는?",
    figure: "<svg viewBox='0 0 320 195'><path d='M50,160 A110,110 0 0,1 270,160 Z' fill='none' stroke='currentColor' stroke-width='2.2'/><line x1='50' y1='160' x2='215' y2='65' stroke='currentColor' stroke-width='2'/><line x1='160' y1='160' x2='255' y2='105' stroke='currentColor' stroke-width='2'/><polyline points='130,110 139,109 135,117' fill='none' stroke='#1f6feb' stroke-width='1.8'/><polyline points='205,130 214,129 210,137' fill='none' stroke='#1f6feb' stroke-width='1.8'/><path d='M215,65 A110,110 0 0,1 255,105' fill='none' stroke='#1f6feb' stroke-width='3.5'/><circle cx='160' cy='160' r='3.5' fill='currentColor'/><text x='36' y='168' font-size='14' fill='currentColor'>A</text><text x='160' y='182' font-size='14' text-anchor='middle' fill='currentColor'>O</text><text x='276' y='168' font-size='14' fill='currentColor'>B</text><text x='262' y='104' font-size='14' fill='currentColor'>C</text><text x='218' y='56' font-size='14' fill='currentColor'>D</text><text x='92' y='152' font-size='14' fill='currentColor'>30°</text><text x='246' y='74' font-size='14' fill='#1f6feb'>4 cm</text></svg>",
    choices: ["8 cm", "10 cm", "12 cm", "14 cm", "16 cm"],
    answer: 4,
    steps: [
      "보조선 OD를 그으면 OA = OD(원의 반지름)이므로 △OAD는 이등변삼각형이다. 따라서 ∠ODA = ∠DAO = 30°이고, ∠AOD = 180° − (30° + 30°) = 120°이다.",
      "OC ∥ AD이므로 엇각의 성질에 의해 ∠DOC = ∠ODA = 30°이다.",
      "한 원에서 호의 길이는 중심각의 크기에 정비례하므로 호 AD : 호 CD = 120° : 30° = 4 : 1이다. 따라서 호 AD = 4 × 4 = 16 cm이다."
    ],
    figureSol: "<svg viewBox='0 0 320 195'><path d='M50,160 A110,110 0 0,1 270,160 Z' fill='none' stroke='currentColor' stroke-width='2'/><line x1='50' y1='160' x2='215' y2='65' stroke='currentColor' stroke-width='1.8'/><line x1='160' y1='160' x2='255' y2='105' stroke='currentColor' stroke-width='1.8'/><line x1='160' y1='160' x2='215' y2='65' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='6,3'/><text x='36' y='168' font-size='14' fill='currentColor'>A</text><text x='160' y='182' font-size='14' text-anchor='middle' fill='currentColor'>O</text><text x='276' y='168' font-size='14' fill='currentColor'>B</text><text x='262' y='104' font-size='14' fill='currentColor'>C</text><text x='218' y='56' font-size='14' fill='#d73a49'>D</text><text x='92' y='152' font-size='14' fill='currentColor'>30°</text><text x='184' y='92' font-size='14' fill='#d73a49'>30°</text><text x='134' y='140' font-size='14' fill='#1f6feb'>120°</text><text x='186' y='138' font-size='14' fill='#d73a49'>30°</text></svg>"
  },
  {
    id: "u3-t4-L3",
    unit: 3,
    topic: "중심각과 호·현의 관계",
    level: 3,
    q: "그림과 같이 선분 AB를 지름으로 하는 반원 O에서 현 CD의 연장선과 지름 AB의 연장선이 만나는 점을 P라 하자. 선분 DP의 길이가 반원 O의 반지름의 길이와 같고 호 BD의 길이가 6 cm일 때, 호 AC의 길이는?",
    figure: "<svg viewBox='0 0 320 195'><path d='M40,155 A75,75 0 0,1 190,155' fill='none' stroke='currentColor' stroke-width='2.2'/><line x1='40' y1='155' x2='276' y2='155' stroke='currentColor' stroke-width='2'/><line x1='84.5' y1='86.5' x2='254' y2='155' stroke='currentColor' stroke-width='2'/><path d='M184.5,126.9 A75,75 0 0,1 190,155' fill='none' stroke='#1f6feb' stroke-width='3.5'/><line x1='152' y1='149' x2='152' y2='161' stroke='#d73a49' stroke-width='2'/><line x1='216' y1='134' x2='223' y2='146' stroke='#d73a49' stroke-width='2'/><circle cx='115' cy='155' r='3.5' fill='currentColor'/><circle cx='84.5' cy='86.5' r='3' fill='currentColor'/><circle cx='184.5' cy='126.9' r='3' fill='currentColor'/><circle cx='254' cy='155' r='3.5' fill='currentColor'/><text x='32' y='175' font-size='14' fill='currentColor'>A</text><text x='115' y='175' font-size='14' text-anchor='middle' fill='currentColor'>O</text><text x='190' y='175' font-size='14' text-anchor='middle' fill='currentColor'>B</text><text x='254' y='175' font-size='14' text-anchor='middle' fill='currentColor'>P</text><text x='72' y='78' font-size='14' fill='currentColor'>C</text><text x='188' y='118' font-size='14' fill='currentColor'>D</text><text x='198' y='146' font-size='14' fill='#1f6feb'>6 cm</text></svg>",
    choices: ["12 cm", "18 cm", "21 cm", "24 cm", "30 cm"],
    answer: 1,
    steps: [
      "보조선 OC, OD를 긋고 ∠P = a라 하자. 선분 DP의 길이가 반지름의 길이와 같으므로 OD = DP = OC이다.",
      "△ODP는 OD = DP인 이등변삼각형이므로 ∠DOP = ∠P = a이고, 삼각형의 한 외각의 성질에 의해 ∠ODC = a + a = 2a이다.",
      "△OCD도 OC = OD인 이등변삼각형이므로 ∠OCD = ∠ODC = 2a이다. 따라서 △OCP의 외각의 성질에 의해 ∠AOC = ∠OCP + ∠OPC = 2a + a = 3a이다.",
      "한 원에서 호의 길이는 중심각의 크기에 정비례하므로 호 AC : 호 BD = 3a : a = 3 : 1이다. 따라서 호 AC = 6 × 3 = 18 cm이다."
    ],
    figureSol: "<svg viewBox='0 0 320 200'><path d='M40,155 A75,75 0 0,1 190,155' fill='none' stroke='currentColor' stroke-width='2'/><line x1='40' y1='155' x2='266' y2='155' stroke='currentColor' stroke-width='2'/><line x1='84.5' y1='86.5' x2='254' y2='155' stroke='currentColor' stroke-width='2'/><line x1='115' y1='155' x2='84.5' y2='86.5' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5,3'/><line x1='115' y1='155' x2='184.5' y2='126.9' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5,3'/><path d='M40,155 A75,75 0 0,1 84.5,86.5' fill='none' stroke='#1f6feb' stroke-width='3.5'/><text x='32' y='175' font-size='14' fill='currentColor'>A</text><text x='115' y='175' font-size='14' text-anchor='middle' fill='currentColor'>O</text><text x='190' y='175' font-size='14' text-anchor='middle' fill='currentColor'>B</text><text x='254' y='175' font-size='14' text-anchor='middle' fill='currentColor'>P</text><text x='72' y='78' font-size='14' fill='currentColor'>C</text><text x='188' y='118' font-size='14' fill='currentColor'>D</text><text x='220' y='150' font-size='14' fill='#d73a49'>a</text><text x='150' y='150' font-size='14' fill='#d73a49'>a</text><text x='152' y='128' font-size='14' fill='#d73a49'>2a</text><text x='98' y='112' font-size='14' fill='#d73a49'>2a</text><text x='72' y='146' font-size='14' fill='#1f6feb'>3a</text><text x='160' y='194' font-size='14' text-anchor='middle' fill='#1f6feb'>호 AC : 호 BD = 3a : a = 3 : 1</text></svg>"
  }
);
