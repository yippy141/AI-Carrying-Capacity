# China Semiconductor Invisible Workforce Hiring Review

## Executive Summary

As of July 20, 2026, all five target firms maintained an official careers or human-resources presence online, but the public archival depth of posting-level evidence varied sharply. NAURA, ACM Research Shanghai, and Kingsemi produced the richest retrievable mix once current platform listings were combined with 51Job campus or monthly archive pages; Piotech was close behind; AMEC’s official careers site clearly signals product and field-support functions, but older structured posting records were thinner in public indexes. Official-career evidence was found for NAURA, AMEC, ACM Research Shanghai, Piotech, and Kingsemi, while the most useful archival traces came from 51Job campus pages, 51Job’s monthly “职场文库” archive, and current platform pages on Liepin and Zhaopin. citeturn8search1turn4search1turn7search0turn6search1turn3search3turn26search0turn11search6turn29search0turn10search5

In the coded, duplicate-adjusted sample, the “invisible workforce” is led by **on-site process** roles, followed by **customer-support**, **field-service**, and **applications-engineering**. Geographically, **Shanghai** is the clear centre of gravity, with **Beijing** and **Wuhan** as the next most important nodes. Seniority clusters around **bachelor’s degree plus 1–5 or 3–5 years of experience**, while master’s requirements appear more often in process-heavy campus or advanced process roles. Explicit English requirements were uncommon in the publicly indexed postings I could retrieve; explicit travel language appeared mainly where client-site installation, troubleshooting, or service work was central. citeturn22search3turn29search0turn13search11turn15search3turn3search2turn21search3turn15search0

## Scope and Method

I searched the official careers or HR pages of **NAURA, AMEC, ACM Research Shanghai, Piotech, and Kingsemi**, and the requested Chinese job platforms **Liepin, Zhaopin, 51Job, and Maimai**, for postings dated or archived from **2020 through July 2026**. I only coded postings whose title or visible duties matched one of the four requested families: **field-service, customer-support, applications-engineering,** or **on-site process**. I prioritised official company pages and original platform postings where available, then normalised archive dates when exact posting dates were absent. For 51Job monthly archive pages, I used the first day of the archive month; for year-labelled campus pages, I used the first day of that archive year; for current indexed pages without an explicit publish date, I used **2026-07-20** as the archive date seen. citeturn8search1turn4search1turn7search0turn6search1turn3search3

Archival quality was uneven. In practice, **51Job’s campus microsites and monthly archive pages preserved older rows better than official ATS pages**, while **Maimai** mostly surfaced commentary or article pages rather than stable job-detail pages attributable to the five target companies. I therefore excluded Maimai from the structured CSV, not because those firms were absent from the platform, but because the indexed results were not reliable job-detail objects. A **2020** AMEC campus-recruitment brief did appear in search, but the visible fragment did not expose a clean enough title-city pair for structured inclusion, so the structured dataset begins in **2021** even though the search window began in **2020**. citeturn26search0turn11search6turn29search0turn5search1turn5search4turn10search1

## Findings

In this retrievable sample, **NAURA, ACM Research Shanghai, and Kingsemi each contributed the highest duplicate-adjusted observed count at 9**, followed by **Piotech at 8** and **AMEC at 5**. The result should be read as a **publicly retrievable sample of observed postings**, not as a full ATS export. The role mix still tells a consistent story: these firms are repeatedly hiring people who sit at the customer interface, on the fab floor, or in process-enablement loops rather than in only pure R&D or pure sales. citeturn13search11turn26search0turn28search2turn30search1turn21search0turn21search3turn10search7turn7search0turn22search1turn22search3turn29search0turn15search0turn15search1turn15search3turn3search2turn11search6

### Counts by firm and city

The table below sums the `count` field across the attached CSV. A `count` above 1 means an identical posting or requisition pattern appeared across more than one indexed source or monthly archive and was collapsed into one retained row.

| firm                  | city      | count |
|:----------------------|:----------|------:|
| ACM Research Shanghai | Shanghai  | 6 |
| ACM Research Shanghai | Chengdu   | 1 |
| ACM Research Shanghai | Quanzhou  | 1 |
| ACM Research Shanghai | Wuxi      | 1 |
| AMEC                  | Shanghai  | 4 |
| AMEC                  | Guangzhou | 1 |
| Kingsemi              | Shanghai  | 5 |
| Kingsemi              | Beijing   | 2 |
| Kingsemi              | Shenyang  | 2 |
| NAURA                 | Beijing   | 7 |
| NAURA                 | Hefei     | 1 |
| NAURA                 | Wuhan     | 1 |
| Piotech               | Shanghai  | 3 |
| Piotech               | Wuhan     | 3 |
| Piotech               | Beijing   | 1 |
| Piotech               | Haining   | 1 |

This city pattern is source-grounded and firm-specific: **Shanghai** dominates because **AMEC, ACM Research Shanghai, Piotech, and Kingsemi** all surface support or process roles there, while **Beijing** is heavily driven by **NAURA** and **Kingsemi**, and **Wuhan** by **Piotech** and **NAURA**. Secondary nodes such as **Haining, Hefei, Guangzhou, Wuxi, Chengdu, Quanzhou,** and **Shenyang** look like fab-, field-office-, or customer-deployment satellites rather than standalone hiring centres. citeturn21search0turn21search3turn7search0turn22search1turn22search3turn15search1turn15search3turn3search2turn11search6turn13search11turn28search2turn30search1turn22search8turn22search11turn22search16

### Timeline of observed posting volume

The chart below shows **observed, duplicate-adjusted public posting volume by archive year** in this sample. It is a visibility chart, not a claim about the firms’ total real hiring in each year.

```mermaid
xychart-beta
    title "Observed posting volume by year"
    x-axis [2020, 2021, 2022, 2023, 2024, 2025, 2026]
    y-axis "count" 0 --> 30
    bar [0, 5, 0, 2, 3, 1, 29]
```

The sharp jump in **2026** should not be read as a simple demand shock alone. It partly reflects the fact that **current** Liepin and Zhaopin postings are far more index-visible than older official ATS records, while older evidence survives mainly through 51Job archive or campus pages. The absence of a structured **2020** row in the chart reflects evidence quality, not proof of no hiring. citeturn13search11turn21search0turn22search1turn15search1turn3search2turn26search0turn11search6turn10search1

## Analytical Pattern Read

The strongest current hiring signal is that this workforce is **not accidental backfill**. **NAURA** is visibly hiring in Beijing for application and process-support roles and still shows service demand in Wuhan and Hefei; **Piotech** is hiring across Shanghai, Wuhan, and Beijing for process and equipment-support roles; **ACM Research Shanghai** is hiring a Shanghai-centred field and process cohort with visible deployment outposts in Wuxi, Chengdu, and Quanzhou; **Kingsemi** splits between Beijing application support and Shanghai or Shenyang customer/process roles; **AMEC** looks more concentrated, with Shanghai as the anchor and Guangzhou as a secondary support node. This is exactly the operating layer needed to install, ramp, troubleshoot, tune, and sustain tools inside customer fabs. citeturn13search11turn28search2turn30search1turn15search0turn15search1turn15search3turn7search0turn22search1turn22search8turn22search11turn22search16turn3search2turn23search12turn21search0turn21search3

The workforce profile is also **operationally mid-career**, not purely junior. Current postings often ask for **1–3 years, 2–5 years, or 3–5 years**, especially in service, support, and customer-facing process roles. Bachelor’s degree requirements dominate across NAURA, Piotech, Kingsemi, and many ACM Research Shanghai listings, while master’s requirements show up more clearly in process-heavy roles such as Piotech’s 2026 campus **技术支持工程师（工艺）**, ACM Research Shanghai’s campus and current process roles, and AMEC’s **Product & Process Development** campus stream. That mix suggests firms want engineers who can enter customer environments quickly but still absorb process complexity, experiment design, and tool-performance feedback loops. citeturn13search11turn15search3turn3search2turn22search3turn22search5turn15search0turn10search7

The cleanest labour signal is from duties, not titles. Piotech’s campus and current support postings explicitly describe **customer-site process support, tool installation, data analysis, and report generation**; Kingsemi’s **Track-应用支持工程师** spells out **installation, commissioning, maintenance, client-side problem feedback, and acceptance of nationwide travel**; AMEC’s field-service-oriented posting explicitly references **Field Service** and adaptability to **travel / client-site support**; ACM Research Shanghai’s official careers page and current platform pages keep pairing **售后服务/设备** with **工艺**. Together, those signals point to a persistent hiring need for the labour layer that translates tool capability into fab uptime, yield stability, and customer retention. citeturn15search0turn15search3turn3search2turn21search3turn7search0turn22search1turn22search3

## CSV Output

Attached CSV file: [semiconductor_invisible_workforce_postings_2020_2026.csv](sandbox:/mnt/data/semiconductor_invisible_workforce_postings_2020_2026.csv)

The inline CSV below contains all retained rows and all source URLs you requested.

```csv
firm,role_family,city,count,source_url,date_seen
NAURA,applications-engineering,Beijing,1,https://www.zhaopin.com/jobdetail/CC135196350J40894752212.htm,2026-07-03
NAURA,applications-engineering,Beijing,1,https://m.liepin.com/job/1983311837.shtml,2026-07-20
NAURA,on-site process,Beijing,2,https://www.zhaopin.com/jobdetail/CC135196350J40915501912.htm,2026-06-24
NAURA,on-site process,Beijing,1,https://jobs.51job.com/beijing-dxq/170936751.html?s=gsxq_zwlb_gsxqlb&t=0_0,2026-07-20
NAURA,customer-support,Wuhan,1,https://jobs.51job.com/wuhan-jxq/172672658.html?s=gsxq_zwlb_gsxqlb&t=0_0,2026-07-20
NAURA,applications-engineering,Beijing,2,https://mwenku.51job.com/beijing_jobs/202601/bandaotishebei/,2026-01-01
NAURA,field-service,Hefei,1,https://mwenku.51job.com/hefei_jobs/202409/bandaotishebei/,2024-09-01
AMEC,on-site process,Shanghai,1,https://m.liepin.com/company/8353297/,2026-07-20
AMEC,field-service,Shanghai,1,https://m.liepin.com/job/1981125157.shtml?pgRef=c_h5_city_search_page%3Ac_h5_city_search_job_listcard%402_81125157%3A1%3Agw.26fb3627-52060622,2026-07-20
AMEC,customer-support,Shanghai,1,https://m.liepin.com/company/8353297/,2026-07-20
AMEC,customer-support,Guangzhou,1,https://m.liepin.com/company/8353297/,2026-07-20
AMEC,on-site process,Shanghai,1,https://career.shanghaitech.edu.cn/single/2021/11/17/2111171104502731024518120709215323110022.html,2021-11-17
ACM Research Shanghai,field-service,Shanghai,1,https://www.acmrcsh.com.cn/join-us.html,2026-07-20
ACM Research Shanghai,on-site process,Shanghai,1,https://www.acmrcsh.com.cn/join-us.html,2026-07-20
ACM Research Shanghai,field-service,Shanghai,1,https://m.liepin.com/company/12182817/,2026-07-04
ACM Research Shanghai,on-site process,Shanghai,1,https://m.liepin.com/job/1979780997.shtml?pgRef=c_h5_company_page%3Ac_h5_company_job_listcard%402_79780997%3A1%3A5f1b428b-53a5-4116-b2a1-2d269dd8e592,2026-04-15
ACM Research Shanghai,on-site process,Shanghai,1,https://m.liepin.com/job/1981755853.shtml,2026-07-15
ACM Research Shanghai,on-site process,Wuxi,1,https://www.liepin.com/job/1982568865.shtml,2026-07-20
ACM Research Shanghai,on-site process,Chengdu,1,https://m.liepin.com/job/1979544659.shtml,2026-07-20
ACM Research Shanghai,on-site process,Quanzhou,1,https://m.liepin.com/job/1981617507.shtml,2026-05-28
ACM Research Shanghai,field-service,Shanghai,1,https://campus.51job.com/ACM2024/about2.html,2024-01-01
Piotech,on-site process,Wuhan,1,https://campus.51job.com/piotech2026/job.html,2026-07-20
Piotech,field-service,Haining,1,https://campus.51job.com/piotech2024/job.html,2024-01-01
Piotech,applications-engineering,Shanghai,1,https://m.liepin.com/job/1983661229.shtml?pgRef=c_h5_company_page%3Ac_h5_company_job_listcard%402_83661229%3A1%3Agw.2196bdaa-598051380,2026-06-24
Piotech,customer-support,Shanghai,1,https://m.liepin.com/job/1982937855.shtml,2026-05-28
Piotech,on-site process,Beijing,1,https://m.liepin.com/company/8656214/,2026-07-03
Piotech,on-site process,Wuhan,1,https://m.liepin.com/company/8656214/,2026-07-03
Piotech,on-site process,Shanghai,1,https://m.liepin.com/company/8656214/,2026-07-02
Piotech,field-service,Wuhan,1,https://m.liepin.com/job/1983867737.shtml?pgRef=c_h5_city_search_page%3Ac_h5_city_search_job_listcard%402_83867737%3A1%3Agw.cfae15ee-499290869,2026-07-02
Kingsemi,applications-engineering,Beijing,1,https://www.zhaopin.com/jobdetail/CC121057590J40831559001.htm,2026-07-20
Kingsemi,customer-support,Shanghai,2,https://mwenku.51job.com/shanghai_jobs/202312/bandaotishebei/,2023-12-01
Kingsemi,customer-support,Beijing,1,https://mwenku.51job.com/beijing_jobs/202512/fae-xianchangyingyong/,2025-12-01
Kingsemi,customer-support,Shenyang,1,https://campus.51job.com/kingsemi2021/job.html,2021-01-01
Kingsemi,customer-support,Shanghai,1,https://campus.51job.com/kingsemi2021/job.html,2021-01-01
Kingsemi,on-site process,Shenyang,1,https://campus.51job.com/kingsemi2021/job.html,2021-01-01
Kingsemi,on-site process,Shanghai,1,https://campus.51job.com/kingsemi2021/job.html,2021-01-01
Kingsemi,on-site process,Shanghai,1,https://jobs.zhaopin.com/CC121057590J40360249701.htm,2026-07-20
```