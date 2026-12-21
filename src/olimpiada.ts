// Olympiad-style training problems for class 7 (written for the caiet, in the format of the Romanian informatics
// olympiad: two requirements chosen by the first number C), each with a worked solution and hidden tests. No DOM.
import type { Problema } from './probleme.js';

const H = '#include <iostream>\nusing namespace std;\n\n';

export const OLIMPIADA: Problema[] = [
  {
    id: 90001, slug: 'trepte', nume: 'Trepte', sub: 3, dif: 1, olimp: true,
    cerinta: 'Ana urcă pe o scară cu n trepte. Treptele nu au toate aceeași înălțime: treapta i are înălțimea hᵢ centimetri. O porțiune de scară este „bună” dacă e formată din trepte vecine și fiecare treaptă din ea este strict mai înaltă decât treapta dinaintea ei (o singură treaptă este și ea o porțiune bună, de lungime 1).\n\n'
      + 'Scrieți un program care:\n\n'
      + '- dacă C = 1, afișează lungimea celei mai lungi porțiuni bune;\n'
      + '- dacă C = 2, afișează de câte ori apare pe scară o porțiune bună de lungime maximă, care nu poate fi lungită nici la stânga, nici la dreapta.',
    intrare: 'Se citesc, în ordine: numărul C (1 sau 2), numărul n, apoi cele n înălțimi h₁, h₂, …, hₙ.',
    iesire: 'Programul afișează un singur număr: răspunsul la cerința C.',
    restrictii: '- 1 ≤ n ≤ 100.000\n- 1 ≤ hᵢ ≤ 1.000.000.000\n- Pentru 50% din punctaj, C = 1.',
    ex: [
      { in: '1\n9\n3 5 8 2 4 6 9 1 7', out: '4', ex: 'Porțiunile bune care nu se mai pot lungi sunt 3 5 8, apoi 2 4 6 9, apoi 1 7. Cea mai lungă are 4 trepte.' },
      { in: '2\n8\n1 2 3 1 5 9 4 4', out: '2', ex: 'Porțiunile 1 2 3 și 1 5 9 au amândouă lungimea maximă, 3.' },
    ],
    teste: ['1\n1\n7', '2\n1\n7', '1\n6\n5 5 5 5 5 5', '2\n6\n5 5 5 5 5 5', '1\n7\n1 2 3 4 5 6 7', '2\n7\n7 6 5 4 3 2 1',
      '1\n12\n10 20 30 5 6 7 8 1 2 3 4 5', '2\n12\n1 2 3 4 1 2 3 4 1 2 3 4', '2\n10\n9 1 1000000000 2 3 1 4 2 5 6'],
    sol: {
      text: 'Ideea: nu trebuie să ținem minte toate înălțimile. Le citim pe rând și ne uităm doar la treapta de acum și la cea de dinainte.\n\n'
        + 'Variabila lung spune câte trepte are porțiunea bună care se termină la treapta de acum. Dacă treapta nouă e mai înaltă decât cea dinainte, porțiunea continuă (lung crește cu 1). Altfel, începe o porțiune nouă (lung devine 1).\n\n'
        + 'După fiecare treaptă comparăm lung cu cea mai bună lungime găsită până acum, maxim. Pentru cerința 2 numărăm și de câte ori am ajuns la lungimea maximă:\n\n'
        + '- dacă lung > maxim, am găsit o lungime nouă, mai mare: maxim = lung și numărul devine 1;\n'
        + '- dacă lung == maxim, încă o porțiune ajunge la maxim: numărul crește cu 1.\n\n'
        + 'O porțiune ajunge la lungimea maximă o singură dată (la ultima ei treaptă), deci nu o numărăm de două ori. Programul face un singur drum prin cele n înălțimi, așa că e rapid chiar pentru n = 100.000.',
      code: H + 'int main() {\n    int c, n, h, prev, lung, maxim, cate;\n    cin >> c >> n >> prev;\n    lung = 1;\n    maxim = 1;\n    cate = 1;\n'
        + '    for (int i = 2; i <= n; i++) {\n        cin >> h;\n        if (h > prev) {\n            lung++;\n        } else {\n            lung = 1;\n        }\n'
        + '        if (lung > maxim) {\n            maxim = lung;\n            cate = 1;\n        } else if (lung == maxim) {\n            cate++;\n        }\n        prev = h;\n    }\n'
        + '    if (c == 1) {\n        cout << maxim;\n    } else {\n        cout << cate;\n    }\n    return 0;\n}\n',
    },
  },
  {
    id: 90002, slug: 'oglinda', nume: 'Oglinda', sub: 3, dif: 1, olimp: true,
    cerinta: 'Oglinditul unui număr se obține scriindu-i cifrele în ordine inversă. De exemplu, oglinditul lui 2026 este 6202, iar oglinditul lui 1200 este 21 (zerourile din față nu se scriu). Un număr egal cu oglinditul lui se numește palindrom (de exemplu 7, 44, 12321).\n\n'
      + 'Se dau n numere naturale. Scrieți un program care:\n\n'
      + '- dacă C = 1, afișează câte dintre cele n numere sunt palindromuri;\n'
      + '- dacă C = 2, adună fiecare număr cu oglinditul lui și afișează suma tuturor acestor rezultate.',
    intrare: 'Se citesc numărul C (1 sau 2), numărul n, apoi cele n numere.',
    iesire: 'Programul afișează un singur număr: răspunsul la cerința C.',
    restrictii: '- 1 ≤ n ≤ 100.000\n- numerele citite sunt între 1 și 1.000.000.000\n- Pentru 40% din punctaj, C = 1.',
    ex: [
      { in: '1\n5\n121 45 7 1200 3443', out: '3', ex: 'Palindromurile sunt 121, 7 și 3443.' },
      { in: '2\n3\n12 1200 999999999', out: '2000001252', ex: '(12 + 21) + (1200 + 21) + (999999999 + 999999999) = 33 + 1221 + 1999999998 = 2000001252. Suma nu mai încape într-un int.' },
    ],
    teste: ['1\n1\n5', '1\n6\n10 11 100 101 1000000000 999999999', '2\n1\n1000000000', '2\n4\n1 2 3 4',
      '2\n6\n123456789 987654321 1000000000 999999999 999999999 999999999', '1\n8\n12 21 33 1221 12321 123321 10 9'],
    sol: {
      text: 'Ideea: oglinditul se construiește cifră cu cifră. Luăm ultima cifră a numărului (x % 10), o lipim la sfârșitul oglinditului (ogl = ogl * 10 + cifra) și o tăiem din număr (x = x / 10), până nu mai rămâne nimic.\n\n'
        + 'Punem asta într-o funcție, oglindit(x), ca să o putem folosi pentru fiecare număr citit.\n\n'
        + 'Cerința 1: numărăm numerele pentru care oglindit(x) == x.\n\n'
        + 'Cerința 2: capcana este mărimea rezultatului. Un număr poate fi 999.999.999, deci număr + oglindit poate ajunge aproape la 2.000.000.000, iar suma pentru 100.000 de numere ajunge la sute de mii de miliarde. Un int ține doar până la 2.147.483.647, așa că suma trebuie ținută într-un long long. Oglinditul încape în int: are cel mult 9 cifre (oglinditul lui 1.000.000.000 este 1).',
      code: H + 'int oglindit(int x) {\n    int ogl = 0;\n    while (x > 0) {\n        ogl = ogl * 10 + x % 10;\n        x = x / 10;\n    }\n    return ogl;\n}\n\n'
        + 'int main() {\n    int c, n, x, cate = 0;\n    long long suma = 0;\n    cin >> c >> n;\n    for (int i = 1; i <= n; i++) {\n        cin >> x;\n'
        + '        if (oglindit(x) == x) {\n            cate++;\n        }\n        suma = suma + x;\n        suma = suma + oglindit(x);\n    }\n'
        + '    if (c == 1) {\n        cout << cate;\n    } else {\n        cout << suma;\n    }\n    return 0;\n}\n',
    },
  },
  {
    id: 90003, slug: 'bogate', nume: 'Numere bogate', sub: 3, dif: 1, olimp: true,
    cerinta: 'Divizorii proprii ai unui număr x sunt divizorii lui mai mici decât x. De exemplu, divizorii proprii ai lui 12 sunt 1, 2, 3, 4 și 6, cu suma 16.\n\n'
      + 'Un număr este „bogat” dacă suma divizorilor lui proprii este mai mare decât el (12 este bogat, pentru că 16 > 12). Un număr este „perfect” dacă suma divizorilor lui proprii este egală cu el (6 = 1 + 2 + 3 este perfect).\n\n'
      + 'Se dau două numere a și b. Scrieți un program care:\n\n'
      + '- dacă C = 1, afișează câte numere bogate sunt între a și b (inclusiv a și b);\n'
      + '- dacă C = 2, afișează, în ordine crescătoare, numerele perfecte dintre a și b, separate prin câte un spațiu; dacă nu există niciunul, afișează 0.',
    intrare: 'Se citesc numerele C, a și b.',
    iesire: 'Programul afișează răspunsul la cerința C.',
    restrictii: '- 1 ≤ a ≤ b ≤ 10.000\n- Pentru 50% din punctaj, C = 1.',
    ex: [
      { in: '1 10 20', out: '3', ex: 'Numerele bogate dintre 10 și 20 sunt 12, 18 și 20.' },
      { in: '2 1 100', out: '6 28', ex: '28 = 1 + 2 + 4 + 7 + 14.' },
    ],
    teste: ['1 1 1', '2 1 5', '1 1 10000', '2 1 10000', '1 945 945', '2 29 495', '1 5000 6000', '2 496 496'],
    sol: {
      text: 'Ideea: pentru fiecare număr x de la a la b calculăm suma divizorilor lui proprii și o comparăm cu x.\n\n'
        + 'Putem căuta divizorii încercând toate numerele de la 1 la x − 1, dar pentru b = 10.000 asta înseamnă aproape 50 de milioane de încercări: prea mult. Truc: divizorii vin în perechi. Dacă d îl împarte pe x, atunci și x / d îl împarte. Din fiecare pereche, cel mic este cel mult cât rădăcina pătrată a lui x. Așa că încercăm doar d cu d * d <= x și adunăm deodată d și x / d (o singură dată dacă sunt egali, ca la 36 = 6 * 6).\n\n'
        + 'Începem suma de la 1 (1 e divizor propriu al oricărui x > 1) și nu adunăm x însuși. Pentru x = 1 suma este 0.\n\n'
        + 'Funcția sumaDiv(x) face asta; în main doar numărăm numerele bogate sau le afișăm pe cele perfecte. Pentru cerința 2 ținem minte dacă am afișat ceva, ca să scriem 0 la sfârșit dacă nu.',
      code: H + 'int sumaDiv(int x) {\n    if (x == 1) {\n        return 0;\n    }\n    int s = 1;\n    for (int d = 2; d * d <= x; d++) {\n        if (x % d == 0) {\n'
        + '            s = s + d;\n            if (d != x / d) {\n                s = s + x / d;\n            }\n        }\n    }\n    return s;\n}\n\n'
        + 'int main() {\n    int c, a, b, cate = 0;\n    cin >> c >> a >> b;\n    for (int x = a; x <= b; x++) {\n        int s = sumaDiv(x);\n'
        + '        if (c == 1 && s > x) {\n            cate++;\n        }\n        if (c == 2 && s == x) {\n            cout << x << " ";\n            cate++;\n        }\n    }\n'
        + '    if (c == 1) {\n        cout << cate;\n    } else if (cate == 0) {\n        cout << 0;\n    }\n    return 0;\n}\n',
    },
  },
  {
    id: 90004, slug: 'ciocolata', nume: 'Ciocolata', sub: 3, dif: 2, olimp: true,
    cerinta: 'Mihai are n tablete de ciocolată dreptunghiulare. Tableta i are a pătrățele pe lungime și b pătrățele pe lățime. El vrea să taie fiecare tabletă, doar de-a lungul liniilor dintre pătrățele, în bucăți pătrate, toate de aceeași mărime și cât mai mari. De exemplu, o tabletă de 6 × 4 se taie în 6 pătrate de 2 × 2.\n\n'
      + 'Scrieți un program care:\n\n'
      + '- dacă C = 1, afișează câte bucăți pătrate se obțin în total, dacă fiecare tabletă e tăiată separat, în pătrate cât mai mari pentru ea;\n'
      + '- dacă C = 2, afișează latura cea mai mare L astfel încât toate tabletele să poată fi tăiate în pătrate de L × L.',
    intrare: 'Se citesc numărul C, numărul n, apoi n perechi de numere a b, dimensiunile tabletelor.',
    iesire: 'Programul afișează un singur număr: răspunsul la cerința C.',
    restrictii: '- 1 ≤ n ≤ 1.000\n- 1 ≤ a, b ≤ 1.000.000\n- Pentru 50% din punctaj, C = 1.',
    ex: [
      { in: '1\n3\n6 4\n5 5\n7 3', out: '28', ex: '6 × 4 dă 6 pătrate de 2 × 2, 5 × 5 dă un pătrat, 7 × 3 dă 21 de pătrate de 1 × 1. În total 6 + 1 + 21 = 28.' },
      { in: '2\n3\n12 18\n30 24\n6 42', out: '6', ex: 'Toate cele șase numere se împart la 6 și nu există o latură mai mare care să le împartă pe toate.' },
    ],
    teste: ['1\n1\n1 1', '2\n1\n1000000 999999', '1\n1\n1000000 1', '1\n2\n1000000 999999\n999983 999979',
      '2\n4\n360 840\n1260 600\n120 960\n180 2400', '1\n5\n8 12\n9 15\n16 16\n17 34\n100 75', '2\n2\n7 13\n21 39'],
    sol: {
      text: 'Ideea: latura cea mai mare a unui pătrat cu care putem tăia o tabletă a × b trebuie să-i împartă și pe a, și pe b. Cea mai mare astfel de latură este cel mai mare divizor comun, cmmdc(a, b). Atunci tableta se taie în (a / g) × (b / g) pătrate, unde g = cmmdc(a, b).\n\n'
        + 'Cmmdc-ul îl calculăm cu algoritmul lui Euclid: cât timp b nu e 0, înlocuim perechea (a, b) cu (b, a % b). Când b ajunge 0, a este cmmdc-ul. E foarte rapid, chiar pentru numere mari.\n\n'
        + 'Cerința 1: adunăm (a / g) * (b / g) pentru fiecare tabletă. Atenție la mărime: 1.000.000 × 999.999 pătrățele de 1 × 1 nu mai încap într-un int, iar suma pentru 1.000 de tablete și mai puțin. Facem înmulțirea și suma în long long.\n\n'
        + 'Cerința 2: L trebuie să împartă toate cele 2n numere, deci L este cmmdc-ul tuturor. Îl calculăm din aproape în aproape: L = cmmdc(L, a), apoi L = cmmdc(L, b), pentru fiecare tabletă, pornind de la L = 0 (cmmdc(0, x) = x).',
      code: H + 'int cmmdc(int a, int b) {\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n\n'
        + 'int main() {\n    int c, n, a, b, L = 0;\n    long long total = 0;\n    cin >> c >> n;\n    for (int i = 1; i <= n; i++) {\n        cin >> a >> b;\n        int g = cmmdc(a, b);\n'
        + '        total = total + (long long)(a / g) * (b / g);\n        L = cmmdc(L, a);\n        L = cmmdc(L, b);\n    }\n'
        + '    if (c == 1) {\n        cout << total;\n    } else {\n        cout << L;\n    }\n    return 0;\n}\n',
    },
  },
  {
    id: 90005, slug: 'ceas', nume: 'Ceasul', sub: 3, dif: 2, olimp: true,
    cerinta: 'Un ceas electronic arată ora și minutul, de la 00:00 la 23:59; după 23:59 urmează 00:00. Ceasul arată acum ora h și minutul m. Spunem că ceasul arată o „oră palindrom” dacă cele patru cifre de pe ecran, citite de la dreapta la stânga, sunt aceleași ca citite de la stânga la dreapta (de exemplu 12:21, 05:50 sau 00:00).\n\n'
      + 'Scrieți un program care:\n\n'
      + '- dacă C = 1, afișează ce va arăta ceasul peste k minute, în forma hh:mm (cu câte două cifre);\n'
      + '- dacă C = 2, afișează de câte ori va arăta ceasul o oră palindrom în următoarele k minute (adică la minutele 1, 2, …, k de acum încolo).',
    intrare: 'Se citesc numerele C, h, m și k.',
    iesire: 'Programul afișează răspunsul la cerința C.',
    restrictii: '- 0 ≤ h ≤ 23 și 0 ≤ m ≤ 59\n- 1 ≤ k ≤ 1.000.000.000\n- Pentru 30% din punctaj, k ≤ 10.000.\n- Pentru 50% din punctaj, C = 1.',
    ex: [
      { in: '1 23 50 75', out: '01:05', ex: 'Peste 10 minute este 00:00, iar peste încă 65 de minute este 01:05.' },
      { in: '2 12 0 100', out: '2', ex: 'În următoarele 100 de minute (12:01 … 13:40) ceasul arată 12:21 și 13:31.' },
    ],
    teste: ['1 0 0 1', '1 23 59 1', '1 7 5 1000000000', '2 0 0 1440', '2 23 59 1', '2 5 49 1', '2 13 32 1000000000', '1 12 34 1439', '2 22 21 3000'],
    sol: {
      text: 'Ideea pentru cerința 1: transformăm ora în minute de la miezul nopții: t = h * 60 + m. O zi are 24 * 60 = 1440 de minute, iar după o zi ceasul arată la fel. Deci peste k minute ceasul arată (t + k) % 1440 minute de la miezul nopții. Ora este acest număr împărțit la 60, minutul este restul. Pentru două cifre, scriem un 0 în față când numărul e mai mic decât 10.\n\n'
        + 'Ideea pentru cerința 2: o oră hh:mm cu cifrele a b : c d este palindrom când a = d și b = c, adică prima cifră a orei e ultima cifră a minutului și a doua cifră a orei e prima cifră a minutului.\n\n'
        + 'Am putea muta ceasul minut cu minut de k ori, dar k poate fi un miliard: prea mult. Truc: în fiecare zi întreagă ceasul trece prin toate cele 1440 de minute, deci arată de același număr de ori o oră palindrom. Numărăm o dată câte ore palindrom are o zi (sunt 16), le înmulțim cu numărul de zile întregi, k / 1440, și mutăm minut cu minut doar restul, k % 1440 minute (cel mult 1439).',
      code: H + 'int palindrom(int t) {\n    int h = t / 60, m = t % 60;\n    if (h / 10 == m % 10 && h % 10 == m / 10) {\n        return 1;\n    }\n    return 0;\n}\n\n'
        + 'int main() {\n    int c, h, m, k;\n    cin >> c >> h >> m >> k;\n    int t = h * 60 + m;\n    if (c == 1) {\n        int u = (t + k) % 1440;\n'
        + '        if (u / 60 < 10) {\n            cout << 0;\n        }\n        cout << u / 60 << ":";\n        if (u % 60 < 10) {\n            cout << 0;\n        }\n        cout << u % 60;\n        return 0;\n    }\n'
        + '    int peZi = 0;\n    for (int x = 0; x < 1440; x++) {\n        peZi = peZi + palindrom(x);\n    }\n    int cate = k / 1440 * peZi;\n'
        + '    for (int i = 1; i <= k % 1440; i++) {\n        t = (t + 1) % 1440;\n        cate = cate + palindrom(t);\n    }\n    cout << cate;\n    return 0;\n}\n',
    },
  },
  {
    id: 90006, slug: 'goldbach', nume: 'Prime', sub: 3, dif: 2, olimp: true,
    cerinta: 'Un număr natural este prim dacă are exact doi divizori: 1 și el însuși (2, 3, 5, 7, 11, …).\n\n'
      + 'Se dă un număr natural n. Scrieți un program care:\n\n'
      + '- dacă C = 1, afișează cel mai mic număr prim care este mai mare sau egal cu n;\n'
      + '- dacă C = 2, scrie n ca sumă de două numere prime p + q, cu p ≤ q, și afișează p și q, separate printr-un spațiu. Dacă se poate în mai multe feluri, se alege perechea cu p cel mai mic. Dacă nu se poate, afișează -1.',
    intrare: 'Se citesc numerele C și n.',
    iesire: 'Programul afișează răspunsul la cerința C.',
    restrictii: '- 1 ≤ n ≤ 1.000.000.000\n- Pentru 40% din punctaj, n ≤ 10.000.\n- Pentru 50% din punctaj, C = 1.',
    ex: [
      { in: '1 90', out: '97', ex: '90, 91 = 7 · 13, 92, 93, 94, 95 și 96 nu sunt prime, 97 este.' },
      { in: '2 28', out: '5 23', ex: '28 = 5 + 23 = 11 + 17. Perechea cu primul număr mai mic este 5 23.' },
      { in: '2 27', out: '-1', ex: '27 este impar, deci unul dintre cele două numere prime ar trebui să fie par, adică 2. Dar 27 − 2 = 25 nu este prim.' },
    ],
    teste: ['1 1', '1 2', '1 1000000000', '1 999999938', '2 4', '2 3', '2 1', '2 9', '2 1000000000', '2 999999937', '2 999999929', '2 100'],
    sol: {
      text: 'Ideea: o funcție prim(x) care spune dacă x este prim. Căutăm un divizor d de la 2 în sus, dar doar cât timp d * d <= x: dacă x are un divizor mai mare decât rădăcina lui, atunci are și unul mai mic (perechea lui). Pentru x cam de un miliard asta înseamnă cel mult vreo 31.600 de încercări, nu un miliard.\n\n'
        + 'Cerința 1: pornim de la n și creștem cu 1 până dăm de un număr prim. Numerele prime sunt destul de dese, așa că nu facem mulți pași.\n\n'
        + 'Cerința 2: încercăm p = 2, 3, 4, … cât timp p <= n − p și ne oprim la primul p pentru care și p, și n − p sunt prime. Pentru numerele pare apare repede o pereche (nimeni nu a găsit încă un număr par mai mare decât 2 care să nu se poată scrie așa — este „conjectura lui Goldbach”).\n\n'
        + 'Capcana: dacă n este impar, unul dintre cele două numere este par, deci trebuie să fie 2. Programul care ar încerca toate valorile lui p ar face sute de milioane de pași pentru un n impar mare. Așa că pentru n impar verificăm doar perechea 2 și n − 2.',
      code: H + 'int prim(int x) {\n    if (x < 2) {\n        return 0;\n    }\n    for (int d = 2; d * d <= x; d++) {\n        if (x % d == 0) {\n            return 0;\n        }\n    }\n    return 1;\n}\n\n'
        + 'int main() {\n    int c, n;\n    cin >> c >> n;\n    if (c == 1) {\n        while (!prim(n)) {\n            n++;\n        }\n        cout << n;\n        return 0;\n    }\n'
        + '    if (n % 2 == 1) {\n        if (prim(n - 2)) {\n            cout << 2 << " " << n - 2;\n        } else {\n            cout << -1;\n        }\n        return 0;\n    }\n'
        + '    for (int p = 2; p <= n - p; p++) {\n        if (prim(p) && prim(n - p)) {\n            cout << p << " " << n - p;\n            return 0;\n        }\n    }\n    cout << -1;\n    return 0;\n}\n',
    },
  },
  {
    id: 90007, slug: 'semnale', nume: 'Semnale', sub: 3, dif: 2, olimp: true,
    cerinta: 'Un far trimite semnale luminoase. Fiecare semnal este un număr natural scris în baza 2: o cifră 1 înseamnă lumină aprinsă, o cifră 0 lumină stinsă. De exemplu, 13 se scrie în baza 2 ca 1101 (13 = 8 + 4 + 1), deci farul face: aprins, aprins, stins, aprins.\n\n'
      + 'Se dau n numere. Scrieți un program care:\n\n'
      + '- dacă C = 1, afișează numărul care are cele mai multe cifre 1 în scrierea în baza 2; dacă sunt mai multe, îl afișează pe cel mai mic dintre ele;\n'
      + '- dacă C = 2, afișează câte dintre numere arată la fel citite în baza 2 de la stânga la dreapta și de la dreapta la stânga (de exemplu 9 = 1001 sau 21 = 10101).',
    intrare: 'Se citesc numărul C, numărul n, apoi cele n numere.',
    iesire: 'Programul afișează un singur număr: răspunsul la cerința C.',
    restrictii: '- 1 ≤ n ≤ 100.000\n- numerele citite sunt între 1 și 1.000.000.000\n- Pentru 50% din punctaj, C = 1.',
    ex: [
      { in: '1\n5\n13 8 7 11 6', out: '7', ex: '13 = 1101, 8 = 1000, 7 = 111, 11 = 1011, 6 = 110. Numerele 13, 7 și 11 au câte trei cifre 1; cel mai mic este 7.' },
      { in: '2\n5\n9 10 21 6 15', out: '3', ex: '9 = 1001, 21 = 10101 și 15 = 1111 se citesc la fel din ambele părți; 10 = 1010 și 6 = 110 nu.' },
    ],
    teste: ['1\n1\n1', '2\n1\n1', '1\n4\n1000000000 536870911 1073741 3', '2\n6\n1 2 3 4 5 6', '1\n6\n6 5 3 12 10 9',
      '2\n5\n1000000000 536870911 645922341 999999999 7', '1\n3\n1023 2047 1024'],
    sol: {
      text: 'Ideea: cifrele unui număr în baza 2 se obțin la fel ca cifrele în baza 10, doar că împărțim la 2 în loc de 10. Ultima cifră este x % 2, apoi x = x / 2 o taie. Repetăm cât timp x > 0.\n\n'
        + 'Cerința 1: funcția unu(x) numără cifrele 1 (adună x % 2 la fiecare pas). Păstrăm cel mai bun număr de până acum și îl înlocuim doar dacă numărul nou are mai multe cifre 1, sau la fel de multe dar este mai mic.\n\n'
        + 'Cerința 2: construim oglinditul în baza 2 exact ca oglinditul în baza 10: ogl = ogl * 2 + x % 2. Dacă oglinditul este egal cu numărul, scrierea lui în baza 2 se citește la fel din ambele părți. Numerele pare se termină cu 0 în baza 2, dar încep cu 1, deci nu se citesc la fel din ambele părți; oglinditul lor pierde zerourile de la sfârșit și iese mai mic, așa că testul ogl == x le respinge corect.',
      code: H + 'int unu(int x) {\n    int k = 0;\n    while (x > 0) {\n        k = k + x % 2;\n        x = x / 2;\n    }\n    return k;\n}\n\n'
        + 'int oglindit2(int x) {\n    int ogl = 0;\n    while (x > 0) {\n        ogl = ogl * 2 + x % 2;\n        x = x / 2;\n    }\n    return ogl;\n}\n\n'
        + 'int main() {\n    int c, n, x, cel, cate = 0;\n    cin >> c >> n >> x;\n    cel = x;\n    if (oglindit2(x) == x) {\n        cate++;\n    }\n'
        + '    for (int i = 2; i <= n; i++) {\n        cin >> x;\n        if (unu(x) > unu(cel) || (unu(x) == unu(cel) && x < cel)) {\n            cel = x;\n        }\n'
        + '        if (oglindit2(x) == x) {\n            cate++;\n        }\n    }\n    if (c == 1) {\n        cout << cel;\n    } else {\n        cout << cate;\n    }\n    return 0;\n}\n',
    },
  },
  {
    id: 90010, slug: 'ultima', nume: 'Ultima cifră', sub: 3, dif: 2, olimp: true,
    cerinta: 'Puterea aᵇ înseamnă a înmulțit cu el însuși de b ori. De exemplu 2⁵ = 2 · 2 · 2 · 2 · 2 = 32. Puterile cresc foarte repede: 7¹⁰⁰⁰ are 846 de cifre! Dar uneori ne interesează doar ultima cifră.\n\n'
      + 'Scrieți un program care:\n\n'
      + '- dacă C = 1, citește a și b și afișează ultima cifră a lui aᵇ;\n'
      + '- dacă C = 2, citește un număr n și apoi n perechi a b, și afișează ultima cifră a sumei a₁^b₁ + a₂^b₂ + … + aₙ^bₙ.',
    intrare: 'Se citesc C, apoi a și b (dacă C = 1), sau n urmat de n perechi a b (dacă C = 2).',
    iesire: 'Programul afișează o singură cifră.',
    restrictii: '- 1 ≤ a, b ≤ 1.000.000.000\n- 1 ≤ n ≤ 100.000\n- Pentru 30% din punctaj, b ≤ 1.000.\n- Pentru 50% din punctaj, C = 1.',
    ex: [
      { in: '1\n7 6', out: '9', ex: '7⁶ = 117649, cu ultima cifră 9.' },
      { in: '2\n3\n2 5\n3 2\n12 3', out: '9', ex: '2⁵ + 3² + 12³ = 32 + 9 + 1728 = 1769, cu ultima cifră 9.' },
    ],
    teste: ['1\n1 1', '1\n10 1000000000', '1\n2 1000000000', '1\n3 999999999', '1\n999999999 999999998', '1\n5 1', '2\n1\n4 1',
      '2\n4\n2 1\n2 2\n2 3\n2 4', '2\n5\n9 9\n8 8\n7 7\n6 6\n5 5', '1\n1000000000 1'],
    sol: {
      text: 'Ideea: ultima cifră a unui produs depinde doar de ultimele cifre ale numerelor înmulțite. Deci ultima cifră a lui aᵇ este ultima cifră a lui uᵇ, unde u = a % 10.\n\n'
        + 'Mai departe, ultimele cifre ale puterilor se repetă. De exemplu, pentru 7: 7, 49, 343, 2401, 16807 au ultimele cifre 7, 9, 3, 1, 7, 9, 3, 1, … Se repetă din 4 în 4, iar la toate cifrele 0–9 repetiția are lungimea 1, 2 sau 4, deci se repetă și din 4 în 4. Așa că în loc de b înmulțiri facem doar e înmulțiri, unde e este restul lui b la 4, iar dacă restul e 0 luăm e = 4 (nu 0, ca să rămânem în repetiție; b ≥ 1).\n\n'
        + 'După fiecare înmulțire păstrăm doar ultima cifră (% 10), ca numerele să rămână mici.\n\n'
        + 'Cerința 2: ultima cifră a unei sume depinde doar de ultimele cifre ale termenilor. Adunăm ultimele cifre ale puterilor și păstrăm și aici doar ultima cifră a sumei.',
      code: H + 'int ultima(int a, int b) {\n    int u = a % 10, e = b % 4, r = 1;\n    if (e == 0) {\n        e = 4;\n    }\n    for (int i = 1; i <= e; i++) {\n        r = r * u % 10;\n    }\n    return r;\n}\n\n'
        + 'int main() {\n    int c, a, b, n, s = 0;\n    cin >> c;\n    if (c == 1) {\n        cin >> a >> b;\n        cout << ultima(a, b);\n        return 0;\n    }\n'
        + '    cin >> n;\n    for (int i = 1; i <= n; i++) {\n        cin >> a >> b;\n        s = (s + ultima(a, b)) % 10;\n    }\n    cout << s;\n    return 0;\n}\n',
    },
  },
  {
    id: 90008, slug: 'iepuri', nume: 'Iepurii', sub: 3, dif: 3, olimp: true,
    cerinta: 'Șirul 1, 2, 3, 5, 8, 13, 21, 34, … începe cu 1 și 2, iar fiecare termen următor este suma celor doi termeni dinaintea lui. (Este șirul lui Fibonacci, care a pornit de la o problemă despre iepuri.)\n\n'
      + 'Se dă un număr natural n. Scrieți un program care:\n\n'
      + '- dacă C = 1, afișează cel mai mare termen al șirului care este mai mic sau egal cu n;\n'
      + '- dacă C = 2, scrie n ca sumă de termeni ai șirului, diferiți și fără doi termeni vecini în șir, și afișează acești termeni în ordine descrescătoare, separați prin spații. Se poate arăta că există un singur fel de a face asta.',
    intrare: 'Se citesc numerele C și n.',
    iesire: 'Programul afișează răspunsul la cerința C.',
    restrictii: '- 1 ≤ n ≤ 1.000.000.000.000.000.000 (10¹⁸)\n- Pentru 40% din punctaj, n ≤ 1.000.000.\n- Pentru 50% din punctaj, C = 1.',
    ex: [
      { in: '1 100', out: '89', ex: 'Termenii sunt 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, … Cel mai mare care nu trece de 100 este 89.' },
      { in: '2 100', out: '89 8 3', ex: '100 = 89 + 8 + 3. Și 100 = 55 + 34 + 8 + 3, dar 55 și 34 sunt vecini în șir, deci nu e voie.' },
    ],
    teste: ['1 1', '2 1', '1 2', '2 4', '1 1000000000000000000', '2 1000000000000000000', '2 12', '1 999999999', '2 999999999', '2 1134903170'],
    sol: {
      text: 'Ideea pentru cerința 1: generăm termenii șirului cu două variabile, a și b (doi termeni la rând). Pasul următor: t = a + b, a = b, b = t. Ne oprim când b trece de n; atunci a este cel mai mare termen ≤ n.\n\n'
        + 'Numerele ajung până la 10¹⁸, deci a, b și n trebuie să fie long long. Șirul crește repede: are mai puțin de 90 de termeni până la 10¹⁸.\n\n'
        + 'Ideea pentru cerința 2: metoda „lacomă”. Luăm cel mai mare termen ≤ n (exact cerința 1), îl afișăm și îl scădem din n. Repetăm cu ce a rămas, până când n ajunge 0.\n\n'
        + 'De ce nu iese niciodată un termen de două ori sau doi vecini? Dacă a este cel mai mare termen ≤ n și b termenul următor, atunci n < b, deci ce rămâne, n − a, este mai mic decât b − a, adică decât termenul dinaintea lui a. Așa că pasul următor alege un termen care sare cel puțin peste unul.',
      code: H + 'long long celMaiMare(long long n) {\n    long long a = 1, b = 2;\n    while (b <= n) {\n        long long t = a + b;\n        a = b;\n        b = t;\n    }\n    return a;\n}\n\n'
        + 'int main() {\n    int c;\n    long long n;\n    cin >> c >> n;\n    if (c == 1) {\n        cout << celMaiMare(n);\n        return 0;\n    }\n'
        + '    while (n > 0) {\n        long long a = celMaiMare(n);\n        cout << a << " ";\n        n = n - a;\n    }\n    return 0;\n}\n',
    },
  },
  {
    id: 90009, slug: 'holul', nume: 'Holul', sub: 3, dif: 3, olimp: true,
    cerinta: 'Pe un hol foarte lung sunt multe becuri, numerotate 1, 2, 3, …, toate stinse. Pe hol trec, pe rând, foarte mulți elevi, numerotați și ei 1, 2, 3, … Elevul k apasă întrerupătorul fiecărui bec al cărui număr este multiplu de k: becul k, becul 2k, becul 3k și așa mai departe. O apăsare aprinde un bec stins și stinge un bec aprins. Considerăm că au trecut atâția elevi încât niciun bec nu-și mai schimbă starea.\n\n'
      + 'Scrieți un program care:\n\n'
      + '- dacă C = 1, citește numărul x al unui bec și afișează două numere: 1 dacă becul x rămâne aprins sau 0 dacă rămâne stins, apoi de câte ori a fost apăsat întrerupătorul lui;\n'
      + '- dacă C = 2, citește două numere a și b și afișează câte becuri dintre becurile a, a + 1, …, b rămân aprinse.',
    intrare: 'Se citesc C, apoi x (dacă C = 1), sau a și b (dacă C = 2).',
    iesire: 'Programul afișează răspunsul la cerința C.',
    restrictii: '- 1 ≤ x ≤ 1.000.000.000.000 (10¹²)\n- 1 ≤ a ≤ b ≤ 1.000.000.000.000\n- Pentru 30% din punctaj, x ≤ 10.000 și b ≤ 10.000.\n- Pentru 50% din punctaj, C = 1.',
    ex: [
      { in: '1 12', out: '0 6', ex: 'Becul 12 este apăsat de elevii 1, 2, 3, 4, 6 și 12: de 6 ori. Pornește stins, deci după un număr par de apăsări rămâne stins.' },
      { in: '2 1 10', out: '3', ex: 'Rămân aprinse becurile 1, 4 și 9.' },
    ],
    teste: ['1 1', '1 36', '1 97', '1 1000000000000', '1 999999999999', '1 999966000289', '2 1 1', '2 2 3', '2 4 4', '2 1 1000000000000', '2 999999999999 1000000000000', '2 12345678 87654321'],
    sol: {
      text: 'Ideea: becul x este apăsat de elevul k exact când k îl împarte pe x. Deci numărul de apăsări este numărul de divizori ai lui x. Becul rămâne aprins dacă acest număr este impar.\n\n'
        + 'Cerința 1: numărăm divizorii cu trucul perechilor: pentru fiecare d cu d * d <= x care îl împarte pe x numărăm doi divizori, d și x / d, sau unul singur dacă d * d == x. Pentru x = 10¹² facem cel mult un milion de încercări. Cum x nu încape în int, folosim long long.\n\n'
        + 'Cerința 2: aici e „aha”-ul. Divizorii vin în perechi, d și x / d, deci numărul lor e par, în afară de cazul când o pereche e de fapt un singur număr: d = x / d, adică x = d * d. Așadar un bec rămâne aprins exact când numărul lui este pătrat perfect: 1, 4, 9, 16, …\n\n'
        + 'Între 1 și b sunt atâtea pătrate perfecte câte numere r au r * r <= b. Numărul de pătrate dintre a și b este numărul celor până la b minus numărul celor până la a − 1. Funcția radical(x) găsește cel mai mare r cu r * r <= x, crescând r cât timp se poate (cel mult un milion de pași).',
      code: H + 'long long radical(long long x) {\n    long long r = 0;\n    while ((r + 1) * (r + 1) <= x) {\n        r++;\n    }\n    return r;\n}\n\n'
        + 'int main() {\n    int c;\n    cin >> c;\n    if (c == 1) {\n        long long x;\n        int div = 0;\n        cin >> x;\n'
        + '        for (long long d = 1; d * d <= x; d++) {\n            if (x % d == 0) {\n                if (d * d == x) {\n                    div = div + 1;\n                } else {\n                    div = div + 2;\n                }\n            }\n        }\n'
        + '        cout << div % 2 << " " << div;\n    } else {\n        long long a, b;\n        cin >> a >> b;\n        cout << radical(b) - radical(a - 1);\n    }\n    return 0;\n}\n',
    },
  },
  {
    id: 90011, slug: 'drumetie', nume: 'Drumeția', sub: 3, dif: 3, olimp: true,
    cerinta: 'Clasa a VII-a pleacă în drumeție, de la cabana aflată la altitudinea 0. Traseul are n porțiuni. Pe porțiunea i altitudinea se schimbă cu dᵢ metri: dacă dᵢ > 0 urcă, dacă dᵢ < 0 coboară. Altitudinea după fiecare porțiune este altitudinea de dinainte plus dᵢ.\n\n'
      + 'Scrieți un program care:\n\n'
      + '- dacă C = 1, afișează cea mai mare altitudine la care ajunge grupul (inclusiv cabana, la altitudinea 0);\n'
      + '- dacă C = 2, afișează cea mai mare diferență de altitudine dintre un punct al traseului și un punct de mai târziu, mai sus decât el, adică cea mai mare „urcare totală” pe o bucată de traseu, chiar dacă pe drum se mai și coboară. Dacă grupul doar coboară, afișează 0.',
    intrare: 'Se citesc numărul C, numărul n, apoi cele n numere d₁, d₂, …, dₙ.',
    iesire: 'Programul afișează un singur număr: răspunsul la cerința C.',
    restrictii: '- 1 ≤ n ≤ 100.000\n- −1.000 ≤ dᵢ ≤ 1.000\n- Pentru 40% din punctaj, n ≤ 1.000.\n- Pentru 50% din punctaj, C = 1.',
    ex: [
      { in: '1\n6\n100 -300 200 150 -50 80', out: '180', ex: 'Altitudinile sunt 0, 100, −200, 0, 150, 100, 180. Cea mai mare este 180.' },
      { in: '2\n6\n100 -300 200 150 -50 80', out: '380', ex: 'De la −200 (după a doua porțiune) până la 180 (la sfârșit) grupul urcă în total 380 de metri.' },
    ],
    teste: ['1\n1\n-5', '2\n1\n-5', '2\n1\n7', '1\n5\n-1 -2 -3 -4 -5', '2\n5\n-1 -2 -3 -4 -5', '2\n8\n10 -20 5 5 -1 30 -100 50',
      '1\n8\n10 -20 5 5 -1 30 -100 50', '2\n10\n-1000 -1000 -1000 1000 1000 1000 1000 -1000 1000 1000', '2\n6\n5 -10 3 -10 4 -1'],
    sol: {
      text: 'Ideea pentru cerința 1: citim pe rând schimbările și ținem altitudinea de acum, alt (pornește de la 0, apoi alt = alt + d). După fiecare porțiune comparăm alt cu cea mai mare altitudine de până atunci.\n\n'
        + 'Ideea pentru cerința 2: o urcare totală se termină într-un punct și începe într-un punct de mai înainte. Pentru un punct de sfârșit fixat, cea mai mare urcare se obține pornind din punctul cel mai jos de dinaintea lui. Deci ținem minte, pe drum, altitudinea cea mai mică văzută până acum, minim. La fiecare punct calculăm alt − minim și păstrăm cea mai mare valoare.\n\n'
        + 'Comparând fiecare punct cu fiecare punct de după el am face aproape 5 miliarde de comparații pentru n = 100.000. Cu minimul ținut pe drum facem doar n pași, fără să păstrăm altitudinile.\n\n'
        + 'Ordinea contează: întâi calculăm alt − minim, abia apoi actualizăm minimul. Așa punctul de început este mereu înaintea celui de sfârșit (sau chiar el, ceea ce dă 0 — de aceea răspunsul nu e niciodată negativ).',
      code: H + 'int main() {\n    int c, n, d, alt = 0, maxim = 0, minim = 0, urcare = 0;\n    cin >> c >> n;\n    for (int i = 1; i <= n; i++) {\n        cin >> d;\n        alt = alt + d;\n'
        + '        if (alt > maxim) {\n            maxim = alt;\n        }\n        if (alt - minim > urcare) {\n            urcare = alt - minim;\n        }\n        if (alt < minim) {\n            minim = alt;\n        }\n    }\n'
        + '    if (c == 1) {\n        cout << maxim;\n    } else {\n        cout << urcare;\n    }\n    return 0;\n}\n',
    },
  },
];
