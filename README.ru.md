<div align="center">

| 🇺🇸 English (Original) | 🇷🇺 Русский (Перевод) |
| :---: | :---: |
| [![English](https://img.shields.io/badge/README-English-2563eb?style=for-the-badge)](README.md)<br>Оригинал документации | [![Русский](https://img.shields.io/badge/README-Русский-16a34a?style=for-the-badge)](README.ru.md)<br>Текущая версия (перевод на русский) |

</div>

# TrueDraft CAD

**Браузерный 2D/3D CAD-редактор планов этажей с открытым исходным кодом (`AGPL-3.0`), импортером AutoCAD `.DXF`, трассировкой эскизов в CAD (Sketch-to-CAD), 3D-прогулкой в реальном времени, экспортом герметичных `.STL` для 3D-печати и студией экспорта в масштабные архитектурные чертежи PDF + AutoCAD DXF R12 + 3D OBJ.**

**[Запустить онлайн-студию →](https://www.truedraftcad.com/studio)** · [14 шаблонов планов](https://www.truedraftcad.com/templates) · [Бесплатный редактор чертежей](https://www.truedraftcad.com/free-blueprint-maker) · [Эскиз / PDF в CAD](https://www.truedraftcad.com/sketch-to-cad) · [Редактор AutoCAD .DXF](https://www.truedraftcad.com/free-dxf-floor-plan-editor) · [План этажа в .STL для 3D-печати](https://www.truedraftcad.com/floor-plan-to-stl) · [Конструктор планов двухэтажных домов](https://www.truedraftcad.com/two-story-house-plan-maker) · [Калькулятор расхода материалов](https://www.truedraftcad.com/material-takeoff-calculator)

![TrueDraft CAD — Разделённый 2D-план этажа CAD и многоэтажный 3D-разрез WebGL](docs/screenshots/split-2d-3d-2story.png)

| Выравнивание этажей `Ghost Below` и расчёт материалов | Векторный чертёж в точном масштабе (`1/4"=1'`) |
| :---: | :---: |
| ![Второй этаж с привязкой к контуру нижнего этажа и расчётом материалов](docs/screenshots/level2-ghost-takeoff.png) | ![Архитектурный чертёж A1.0 в точном масштабе на листе Tabloid 11x17](docs/screenshots/blueprint-sheet-a1.png) |

## Ключевые инженерные особенности

- **Параметрический движок 2D CAD-черчения и редактирования помещений (`src/lib/cad/geometry.ts`, `roomMove.ts`, `dimensionEdit.ts`, `constraints.ts`, `wallTypes.ts`, `selectionOps.ts`, `src/lib/studio/Canvas2D.svelte`):** Последовательное построение стен с привязкой к ортогонали, конечным точкам и сетке в реальном времени, точный ввод размеров с клавиатуры (`14'6"` + Enter), редактирование размеров стен и пользовательских размеров по клику, перетаскивание комнат целиком (растягивание смежных стен, привязка углов, слияние стен, отвязка через `Alt`-перетаскивание), ограничения горизонтальности/вертикальности и фиксация длины стен с закреплённой исходной точкой, переиспользуемые типы стен (массовое редактирование всех стен одного типа на всех этажах), рамка выделения в стиле AutoCAD (окно/секущая) + групповое перемещение + умное удаление комнат, Т-образные стыки, угловые соединения со скосом (mitered), 76 масштабных архитектурных и инженерных (Electrical/MEP) символов стандарта США, **14 стартовых шаблонов планов этажей** (двухэтажный современный дом, барндоминиум 60×40, переоборудование гаража на 2 машины в ADU, 2-спальный ADU 960 кв. футов, мини-студия ADU на заднем дворе, одноэтажный дом 3BR Ranch, коттедж 2BR Craftsman, дуплекс на 2 секции, жилой цокольный этаж, отдельный гараж на 2 машины и мастерская, Г-образная кухня, ванная комната, офисный блок, лофт-студия), а также калибровка подложек изображений/PDF по 2 точкам.
- **Многоэтажное CAD-проектирование и калька-привязка `Onion-Skin Ghost` (`src/lib/cad/levels.ts`):** Поддержка многоуровневых зданий (до 6 этажей + цокольный этаж ниже уровня земли) с копированием наружных стен, 2D-пунктирной проекцией нижнего этажа (выравнивание стен и лестниц), многоэтажным 3D-разрезом с межэтажными перекрытиями и общими расчётами площадей и материалов по всему зданию.
- **Импортер планов этажей AutoCAD `.DXF` (`src/lib/cad/dxfImport.ts`):** Чистый клиентский парсер ASCII DXF (R12–R2018) на TypeScript, поддерживающий до 1 200 стен с автоматическим определением единиц измерения по `$INSUNITS` / габаритам, живой фильтрацией по слоям AIA, схлопыванием параллельных двойных линий стен, привязкой конечных точек, объединением коллинеарных стен и извлечением названий комнат из `TEXT` / `MTEXT`.
- **Планарный солвер помещений на полурёбрах (`src/lib/cad/geometry.ts`):** Разбивает стены в местах Т-образных стыков и пересечений, автоматически выделяет минимальные замкнутые внутренние контуры, вычисляет точные площади (в кв. футах / м²) и периметры по формуле шнурования (shoelace), а также рассчитывает ведомости строительных материалов в реальном времени (листы гипсокартона 4×8, галлоны краски в 2 слоя, погонные футы плинтуса, напольное покрытие с запасом +10%, спецификации дверей и окон).
- **Многоэтажный 3D-разрез и прогулка в реальном времени (`src/lib/studio/Viewport3D.svelte`):** WebGL-рендерер на Three.js с реальными проёмами под двери и окна в стенах, многоэтажным видом здания с межэтажными перекрытиями (режимы `All Floors` / `Current Floor`), процедурными покрытиями полов, 3D-мебелью и сантехникой, режимом «кукольного домика» (cutaway) и прогулкой от первого лица на клавишах WASD.
- **Детерминированные архитектурные компиляторы (`src/lib/exporters/`):**
  - `pdf.ts` — Чистый векторный компилятор на `jsPDF` с реальным физическим архитектурным масштабом (`1/4"=1'`, `3/16"=1'`, `1/8"=1'`, `1:50`, `1:100`) на листах Letter, Tabloid 11×17 и Arch D 24×36, многостраничными пакетами чертежей для многоэтажных зданий (`A1.1`, `A1.2`, … + лист A2.0 со сводными спецификациями дверей/окон и расчётом материалов) и настраиваемым штампом (основной надписью).
  - `dxf.ts` — Запись AutoCAD DXF R12 (`AC1009`) со стандартными слоями AIA (`A-WALL`, `A-WALL-INTR`, `A-DOOR`, `A-GLAZ`, `A-ELEC`, `A-PLMB`, `A-FURN`, `A-AREA`, `A-ANNO-DIMS`).
  - `stl.ts` — Экспортер герметичных (watertight) бинарных `.STL` масштабных макетов (`1:50`, `1:100`, `1:150`, `1:200`) с автоматическим соблюдением минимальной толщины стен 1,2 мм для FDM-печати, опциональной подложкой (`1.6 mm`), высотой среза и режимом **Split-by-Floor** (раздельные пластины печати для каждого этажа) с проверкой внешних нормалей.
  - `obj.ts` — Экспортер герметичных триангулированных 3D-мешей Wavefront `.OBJ` с реальными проёмами в стенах, триангуляцией перекрытий (ear-clipping) и группировкой по этажам (`Level_1_*`, `Level_2_*`).
  - `svg.ts` и `csv.ts` — Чистые векторные архитектурные SVG-листы и готовые для Excel CSV-ведомости материалов по одному этажу или всему зданию.
- **ИИ-трассировка эскизов в CAD (`src/lib/server/trace.ts`):** Распознавание стен плана этажа с помощью компьютерного зрения в сочетании с детерминированной CAD-ортогонализацией и кластеризацией конечных точек (поддерживает фотографии, наброски от руки и многостраничные PDF-файлы).

## Бесплатный стартовый набор из 10 архитектурных планов (40 файлов)

Скачайте 10 готовых к редактированию планов этажей в форматах **AutoCAD `.DXF` + 3D `.OBJ` + герметичный `.STL` 1:100 + `.truedraft.json`** (AGPL-3.0) в наших релизах или каталогах для мейкеров:

- **Единый архив из 10 планов (40 CAD/3D-файлов):** [GitHub Releases](https://github.com/truedraftcad/truedraft-cad/releases) · [SourceForge Files](https://sourceforge.net/projects/truedraft-cad/files/) · [itch.io](https://truedraftcad.itch.io/truedraft-cad)
- **Библиотеки CAD-моделей и моделей для 3D-печати (90 бесплатных моделей/наборов на 9 площадках — `10/10` на каждой платформе):** [Thingiverse (`10/10`)](https://www.thingiverse.com/truedraftcad/designs) · [Printables (`10/10`)](https://www.printables.com/@TrueDraftCAD_5781704) · [Thangs (`10/10`)](https://thangs.com/designer/truedraftcad) · [Cults3D (`10/10`)](https://cults3d.com/en/users/TrueDraftCAD) · [Sketchfab (`10/10` CC-BY 3D)](https://sketchfab.com/truedraftcad) · [GrabCAD (`10/10`)](https://grabcad.com/truedraft.cad-1) · [MyMiniFactory (`10/10`)](https://www.myminifactory.com/users/TrueDraftCAD) · [CADblocksfree (`10/10` `.DXF`)](https://www.cadblocksfree.com/en/marketplace/seller/profile/shop/truedraftcad) · [Pinshape (`10/10`)](https://pinshape.com/users/9135924-truedraftcad)
- **Видеообзоры, руководства для мейкеров и инженерные статьи (18 публичных видео и Shorts на YouTube [`@truedraftcad`](https://www.youtube.com/@truedraftcad)):** [Эскиз/PDF в .DXF и 3D](https://youtu.be/N8re7-DuOVw) · [План этажа в .STL для 3D-печати и .DXF](https://youtu.be/OVR4Bs4YrZY) · [Барндоминиум 60×40 и ADU в 3D](https://youtu.be/XpJcYWnkOZw) · [Обзор браузерной студии](https://youtu.be/UL8NWvUv5Fg) · [Руководство по 3D-печати на Instructables](https://www.instructables.com/Turn-Any-2D-Floor-Plan-Into-a-3D-Printable-House-S/) · [Гайд проекта на Hackster.io](https://www.hackster.io/truedraftcad/turn-any-2d-floor-plan-into-a-3d-printable-scale-model-kit-d87d9d) · [Hackaday.io](https://hackaday.io/project/207667-truedraft-cad-open-source-browser-floor-plan-cad-3d-print-stl-generator) · [OSArch](https://community.osarch.org/discussion/3910/truedraft-cad-agpl-3-0-browser-2d-3d-floor-plan-cad-dxf-r12-ac1009-scale-pdf-manifold-stl) · [Three.js Discourse](https://discourse.threejs.org/t/truedraft-cad-agpl-3-0-browser-2d-to-3d-floor-plan-cad-multi-story-cutaway-watertight-stl-export-three-js-0-187-svelte-5/98893)
- **Каталоги ПО и инженерные публикации (82 проверенных официальных профиля · 54 технические статьи на Dev.to (19), Hashnode (19), Medium (15) и OSSDrop (1)):** [TryLaunch](https://trylaunch.ai/launch/truedraft-cad) · [SourceForge Software](https://sourceforge.net/software/product/TrueDraft-CAD/) · [Slashdot Software](https://slashdot.org/software/p/TrueDraft-CAD/) · [OpenSourceProjects](https://opensourceprojects.cc/products/truedraft-cad) · [LaunchFree](https://launchfree.io/listings/truedraft-cad.html) · [Trustpilot](https://www.trustpilot.com/review/truedraftcad.com) · [GoodFirms](https://www.goodfirms.co/software/truedraft-cad) · [Crozdesk](https://crozdesk.com/software/truedraft-cad) · [StackShare](https://stackshare.io/truedraft-cad) · [F6S](https://www.f6s.com/truedraft-cad) · [LibHunt](https://www.libhunt.com/r/truedraft-cad) · [DevHunt](https://devhunt.org/tool/truedraft-cad) · [SaaSearch](https://saasearch.io/product/truedraftcad) · [SaaSHub](https://www.saashub.com/truedraft-cad-alternatives) · [OpenHub](https://openhub.net/p/truedraft-cad) · [Dev.to](https://dev.to/truedraftcad) · [Hashnode](https://truedraftcad.hashnode.dev) · [Medium](https://medium.com/@truedraftcad)

## Локальная разработка

```bash
pnpm install
pnpm run db:migrate
pnpm test
pnpm run check
pnpm run dev
```

## Облачная студия и разовые лицензии

Попробуйте полноценную многоэтажную 2D/3D CAD-студию бесплатно прямо в браузере без регистрации на **[www.truedraftcad.com/studio](https://www.truedraftcad.com/studio)** (включая клиентский импорт AutoCAD `.DXF`, многоэтажный 3D-разрез и прогулку WASD, скачивание ознакомительных PDF с водяным знаком и `.truedraft.json`, расчёт материалов в реальном времени и **2 бесплатные ИИ-трассировки эскизов каждые 24 часа**), либо разверните проект самостоятельно из этого репозитория.

Если вы предпочитаете работу без локальной настройки, управляемую ИИ-трассировку эскизов, облачную синхронизацию проектов и мгновенный экспорт готовых файлов без водяных знаков (поддерживая развитие open-source проекта), облачные лицензии приобретаются **единоразово без подписок** и с **гарантией возврата средств в течение 14 дней**:

- **Single Project Pack (`$9` разово):** Чистый масштабный PDF, AutoCAD `.DXF`, 3D `.OBJ`, герметичный `.STL` для 3D-печати, 4K PNG, SVG и CSV + 5 ИИ-трассировок
- **Pro Lifetime (`$29` разово):** Неограниченное количество проектов навсегда, многоэтажные пакеты PDF, многоэтажный 3D `.OBJ` и `.STL` с разделением по этажам + 25 ИИ-трассировок + коммерческое использование
- **Studio & Contractor (`$79` разово):** 5 рабочих мест, 500 ИИ-трассировок, индивидуальный брендинг компании

**[Сравнить облачные лицензии →](https://www.truedraftcad.com/pricing)**

## Лицензия

GNU Affero General Public License v3.0 (`AGPL-3.0`). См. [`LICENSE`](LICENSE).
