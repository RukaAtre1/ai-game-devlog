# 城市数据来源与处理说明

出典：国土交通省 Project PLATEAU 配信サービス公開の東京都渋谷区・港区・目黒区 2025 年度建築物モデル、および渋谷区 2025 年度交通（道路）モデルを加工して作成。

- 官方服务：https://docs.plateauview.mlit.go.jp/
- 建筑数据：渋谷区 13113、港区 13103、目黒区 13110，2025 年度 LOD1。
- 道路数据：渋谷区 13113，2025 年度 LOD3。
- 许可与署名要求：https://www.mlit.go.jp/plateau/site-policy/
- 使用依据：Public Data License 1.0 (PDL1.0)，与 CC BY 4.0 兼容；原始数据著作权依官方政策归相关地方公共团体。本次保留来源并明确标注加工。

本项目进行局部裁切、坐标转换、按要素去重、保形顶点合并、12.5 cm 顶点量化、法线推导、中性展示配色与 GLB 打包。这些加工及游戏中的美术处理由 Shibuya Night 完成，并非国土交通省制作或背书的成品。

GLB 中建筑/道路轮廓来自真实公开数据；中性颜色、夜间灯光、屋顶近景、天空等属于展示设计，不代表实际采集的夜间材质。LOD1 建筑为简化体块，不代表精细的屋顶、室内或立面。数据年代、LOD 与范围限制见对应 manifest。

原始 tileset URL 和下载摘要见各 manifest / source-tiles.json，转换脚本在项目 tools/sky-demo/ 中。

屋顶第二版的空间研究参考 SHIBUYA SKY 官方实拍（https://www.shibuya-scramble-square.com/sky/about/?page=1）及 JNTO 介绍页（https://www.japan.travel/de/de/japanbucketlist/shibuya-sky-aussichtsplattform/）。这些照片仅供内部研究，没有作为游戏贴图或公开资产再分发；屋顶几何为本项目按照片比例重建，设施尺寸未经测绘。详细核对记录在源码 docs/sky-reference-review.md。

## Shibuya scramble crossing (hand-built, 2026-11-16)

- Kerb lines, the five crosswalk centre lines, the Hachiko statue position, subway entrance positions and the QFRONT / MAGNET footprints in `src/sky-demo/crossing.ts` were measured from OpenStreetMap data (© OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright), converted to this project's local metres. No OSM file is shipped; the coordinates are embedded in source.
- Appearance was checked against photographs on Wikimedia Commons (categories "Shibuya Crossing", "QFRONT"). The photographs are reference only and are not distributed or used as textures.
- All signage, screen content and lettering are original to this project. No real brand names or logos are reproduced.
- The tower footprint at the Dogenzaka fork, the Dogenzaka / Bunkamura-dori / Center-gai centre lines, the Nonbei Yokocho alley lines and building footprints, and the Yamanote track positions in `src/sky-demo/districts.ts` and `crossing.ts` were likewise measured from OpenStreetMap data (© OpenStreetMap contributors, ODbL 1.0); ground heights there were sampled from the PLATEAU road and building data already credited above. Street and alley names (渋谷センター街, のんべい横丁) are real place names; every shop name and the tower's "520" are invented, and no real brand names or logos are reproduced. Their appearance was then checked against these Wikimedia Commons photographs (reference only; not distributed and not used as textures): "Shibuya 109 Building 20150915.jpg", "Dogenzaka-shita Crossing 2020-04-19.jpg", "Shibuya Center-Gai entrance 2020-04-19.jpg", "Shibuya Center-gai at night 201704.jpg", "Shibuya-Nonbe-Yokocho-01.jpg", "Shibuya Nonbei Yokocho (53085175407).jpg".
