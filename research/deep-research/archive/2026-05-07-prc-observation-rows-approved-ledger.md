# Mainland PRC Observation Rows from an Approved Source Ledger

## Executive Summary

I could not produce a fully conformant final row set because the required approved ledger, `sources.csv`, was not accessible in the current workspace context. As a result, exact `source_id` reconciliation could not be completed. I therefore report **zero final compliant rows** and provide a **provisional staging table** that follows the rest of your mapping rules as closely as possible. The provisional rows rely only on primary official sources from the National Bureau of Statistics, the Ministry of Industry and Information Technology, the Ministry of Education, and the State Council. For Mainland-PRC scoping, I limited national rows to sources that explicitly exclude Hong Kong SAR, Macao SAR, and Taiwan Province where available, or to province-level tables that enumerate mainland provincial units directly. citeturn14view0turn8view0turn11view0turn9view0turn6search2

The provisional staging table contains eleven rows. Every row avoids individual-level personal data, preserves source-native units rather than converting them unless the source already presents the unit directly, uses qualitative values where the source is qualitative, and marks internal taxonomy fields such as `segment` and `capability_id` as `unspecified` when they are not present in the source text. I also explain the chosen `evidence_type` and `confidence` for each row below. No low-confidence rows are emitted.

## Methods

I prioritized **primary official sources** and, when multiple official versions existed for the same topic, I used the more finalized publication. For example, for 2024 national R&D metrics I selected the later joint communiqué issued by the National Bureau of Statistics, the Ministry of Science and Technology, and the Ministry of Finance in September 2025, which reports 2024 R&D expenditure of 36,326.8亿元 and intensity of 2.69%, rather than the earlier January 2025 preliminary NBS release that reported 36,130亿元 and 2.68%. I chose the later source because it is the more complete official update and also includes the provincial table needed for Mainland-only geographic mapping. citeturn9view0turn1search0

For geography, I applied a strict Mainland-PRC filter. The NBS 2024 national economic communiqué explicitly states that its statistics exclude Hong Kong SAR, Macao SAR, and Taiwan Province; the MIIT 2024 communications communiqué and the MOE 2024 education bulletin do the same. For provincial R&D rows, I accepted the mainland-only scope because the communiqué’s province table enumerates mainland provinces and municipalities directly. citeturn14view0turn8view0turn11view0turn9view0

For field mapping, I used these rules. I kept the indicator value exactly as reported in the source whenever possible and retained the source unit, including Chinese official reporting units such as “亿元”, “万个”, and “亿户”, translated into English unit labels. I used `official_statistic` when the source directly reported a measured count, ratio, or stock in an official statistical communiqué or bulletin. I used `official_policy_document` when the source was a formal State Council policy document and the relevant observation was qualitative rather than a measured outcome. If `entity_id`, `segment`, `capability_id`, or another internal schema field was not present in the source, I marked it `unspecified` and noted the assumption. Because `sources.csv` was unavailable, every provisional row has `source_id=PENDING_sources_csv`, which is the remaining blocker to a fully compliant output.

```mermaid
flowchart TD
    A[Approved ledger sources.csv] --> B[Select only approved primary or official sources]
    B --> C{Mainland PRC scope clear?}
    C -- No --> D[Exclude row]
    C -- Yes --> E{Source gives numeric or qualitative evidence?}
    E -- Numeric --> F[Copy source-reported value and original unit]
    E -- Qualitative --> G[Keep qualitative indicator_value]
    F --> H[Map geography to entity_type city province]
    G --> H
    H --> I{Field absent in source?}
    I -- Yes --> J[Set entity_id segment capability_id year to unspecified where needed and note assumption]
    I -- No --> K[Keep source field]
    J --> L[Assign evidence_type and confidence]
    K --> L
    L --> M[Validate no personal data]
    M --> N[Reconcile exact source_id from sources.csv]
    N --> O[Export final dashboard row]
```

## Observation Rows

Strictly conformant output against the approved ledger contains **zero rows**, because exact `source_id` values cannot be matched without `sources.csv`. The table below is therefore a **provisional staging table** for later reconciliation.

| observation_id | entity_type | entity_id | city | province | segment | capability_id | indicator_name | indicator_value | indicator_unit | evidence_type | confidence | source_id | year | notes |
|---|---|---|---|---|---|---|---|---:|---|---|---|---|---:|---|
| prc_obs_p001 | country | unspecified | unspecified | unspecified | unspecified | unspecified | R&D expenditure | 36326.8 | RMB 100 million | official_statistic | medium | PENDING_sources_csv | 2024 | National Mainland aggregate inferred from the communiqué’s province table; `entity_id`, `segment`, and `capability_id` are not stated in source. |
| prc_obs_p002 | country | unspecified | unspecified | unspecified | unspecified | unspecified | R&D intensity | 2.69 | % | official_statistic | medium | PENDING_sources_csv | 2024 | National Mainland aggregate inferred from the communiqué’s province table; `entity_id`, `segment`, and `capability_id` are not stated in source. |
| prc_obs_p003 | province | unspecified | unspecified | Beijing | unspecified | unspecified | R&D intensity | 6.58 | % | official_statistic | high | PENDING_sources_csv | 2024 | Province is explicit in source table; `entity_id`, `segment`, and `capability_id` are not stated in source. |
| prc_obs_p004 | province | unspecified | unspecified | Shanghai | unspecified | unspecified | R&D intensity | 4.35 | % | official_statistic | high | PENDING_sources_csv | 2024 | Province is explicit in source table; `entity_id`, `segment`, and `capability_id` are not stated in source. |
| prc_obs_p005 | province | unspecified | unspecified | Guangdong | unspecified | unspecified | R&D intensity | 3.60 | % | official_statistic | high | PENDING_sources_csv | 2024 | Province is explicit in source table; `entity_id`, `segment`, and `capability_id` are not stated in source. |
| prc_obs_p006 | country | unspecified | unspecified | unspecified | unspecified | unspecified | High-value invention patents per 10,000 people | 14 | patents per 10,000 people | official_statistic | high | PENDING_sources_csv | 2024 | National row uses NBS communiqué that explicitly excludes Hong Kong SAR, Macao SAR, and Taiwan Province; `entity_id`, `segment`, and `capability_id` are not stated in source. |
| prc_obs_p007 | country | unspecified | unspecified | unspecified | unspecified | unspecified | 5G base stations | 425.1 | 10,000 stations | official_statistic | high | PENDING_sources_csv | 2024 | National row uses MIIT communiqué that explicitly excludes Hong Kong SAR, Macao SAR, and Taiwan Province; `entity_id`, `segment`, and `capability_id` are not stated in source. |
| prc_obs_p008 | country | unspecified | unspecified | unspecified | unspecified | unspecified | 5G mobile phone users | 10.14 | 100 million subscribers | official_statistic | high | PENDING_sources_csv | 2024 | National row uses MIIT communiqué that explicitly excludes Hong Kong SAR, Macao SAR, and Taiwan Province; `entity_id`, `segment`, and `capability_id` are not stated in source. |
| prc_obs_p009 | country | unspecified | unspecified | unspecified | unspecified | unspecified | Public-service internet data center racks | 83 | 10,000 racks | official_statistic | high | PENDING_sources_csv | 2024 | National row uses MIIT communiqué that explicitly excludes Hong Kong SAR, Macao SAR, and Taiwan Province; `entity_id`, `segment`, and `capability_id` are not stated in source. |
| prc_obs_p010 | country | unspecified | unspecified | unspecified | unspecified | unspecified | Higher education gross enrollment rate | 60.80 | % | official_statistic | high | PENDING_sources_csv | 2024 | National row uses MOE bulletin that explicitly excludes Hong Kong SAR, Macao SAR, and Taiwan; `entity_id`, `segment`, and `capability_id` are not stated in source. |
| prc_obs_p011 | country | unspecified | unspecified | unspecified | unspecified | unspecified | AI+ action framework | Issued; 6 priority actions and 8 enabling supports specified | qualitative | official_policy_document | medium | PENDING_sources_csv | 2025 | Qualitative row because source is a State Council policy document rather than a realized performance statistic; publication year used as row year. |

## Row-Level Justifications

**prc_obs_p001.** I chose `official_statistic` because this is a directly reported aggregate from the joint 2024 science expenditure communiqué issued by NBS, MOST, and MOF. I set confidence to **medium** rather than high because the row uses the communiqué’s national total as a Mainland PRC aggregate by inference from the same document’s mainland province table, not from an explicit Hong Kong/Macao/Taiwan exclusion note inside that specific communiqué. citeturn9view0

**prc_obs_p002.** This is also `official_statistic` because the source directly reports the 2024 R&D expenditure intensity as 2.69%. Confidence is **medium** for the same reason as the prior row: the value itself is explicit and authoritative, but Mainland-only national scope is inferred from the province table structure rather than stated in a separate exclusion note in that communiqué. citeturn9view0

**prc_obs_p003.** I chose `official_statistic` because the communiqué’s regional table explicitly reports Beijing’s 2024 R&D intensity as 6.58%. Confidence is **high** because the province, year, and unit are all directly stated in the source without additional interpretation. citeturn9view0

**prc_obs_p004.** This row is `official_statistic` because Shanghai’s 2024 R&D intensity of 4.35% is reported directly in the same official regional table. Confidence is **high** because the observation is an explicit province-level figure from a primary government statistical communiqué. citeturn9view0

**prc_obs_p005.** I assigned `official_statistic` here because Guangdong’s 2024 R&D intensity of 3.60% appears directly in the official province table. Confidence is **high** because the source explicitly identifies Guangdong and gives the value and unit without inference. citeturn9view0

**prc_obs_p006.** I chose `official_statistic` because the NBS 2024 national economic and social development communiqué directly reports the number of high-value invention patents per 10,000 people as 14. Confidence is **high** because the same communiqué explicitly states that its statistics exclude Hong Kong SAR, Macao SAR, and Taiwan Province, which fits your Mainland-only requirement. citeturn10view2turn14view0

**prc_obs_p007.** This is `official_statistic` because MIIT’s 2024 communications communiqué directly reports 425.1万个 5G base stations by the end of 2024. Confidence is **high** because the source is primary, the year-end stock is explicit, and the communiqué states that the statistics exclude Hong Kong SAR, Macao SAR, and Taiwan Province. citeturn8view0

**prc_obs_p008.** I classified this as `official_statistic` because MIIT directly reports 10.14亿 5G mobile phone users at the end of 2024. Confidence is **high** because the figure is a direct official count with explicit year and national scope, and the same communiqué gives the Mainland-only exclusion note. citeturn8view0

**prc_obs_p009.** I chose `official_statistic` because the MIIT communiqué directly reports 83万个 public-service internet data center racks as of the end of 2024. Confidence is **high** because this is a primary administrative infrastructure count from the ministry’s own communiqué, with explicit timing and geography. citeturn8view0

**prc_obs_p010.** This row is `official_statistic` because the Ministry of Education’s 2024 education development statistical bulletin directly reports a higher-education gross enrollment rate of 60.80%. Confidence is **high** because the bulletin is a primary official statistical release and its footnote explicitly excludes Hong Kong SAR, Macao SAR, and Taiwan. citeturn11view0

**prc_obs_p011.** I chose `official_policy_document` because the evidence comes from a State Council policy issuance, not from a statistical bulletin or administrative count. I kept the indicator value **qualitative** because the source describes policy structure and status — that the opinion was issued and that it sets out six priority AI+ actions and eight enabling supports — rather than a realized performance metric. Confidence is **medium** because the document is unquestionably official and explicit, but the row captures policy intent and framework rather than an observed outcome. citeturn6search1turn6search2

## Sources Referenced and Missing Data

No `source_id` values could be resolved, because `sources.csv` was not available. The five official source documents that should be matched against the approved ledger are the joint **2024 National Science Expenditure Statistical Communiqué** for rows `prc_obs_p001` to `prc_obs_p005`, the NBS **2024 National Economic and Social Development Communiqué** for `prc_obs_p006`, the MIIT **2024 Communications Industry Statistical Communiqué** for `prc_obs_p007` to `prc_obs_p009`, the MOE **2024 National Education Development Statistical Bulletin** for `prc_obs_p010`, and the State Council **Opinion on Deeply Implementing the “AI+” Action** for `prc_obs_p011`. citeturn9view0turn10view2turn14view0turn8view0turn11view0turn6search1turn6search2

The missing data are concentrated in schema reconciliation rather than fact-finding. Every provisional row has `source_id=PENDING_sources_csv`. Every row also has `segment=unspecified` and `capability_id=unspecified` because those dashboard taxonomy fields do not appear in the official source texts. I set `entity_id=unspecified` throughout because none of the sources provides a canonical dashboard identifier. National rows also have `city=unspecified` and `province=unspecified`, because the source geography is national rather than subnational. No provisional row uses personal data; all retained rows are aggregate national or provincial observations or a formal policy-status statement.